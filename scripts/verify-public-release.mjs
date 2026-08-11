import fs from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(import.meta.dirname, "..");
const textExtensions = new Set([".html", ".js", ".css", ".json", ".md", ".txt", ".svg"]);
const resourceExtensions = "html|js|css|json|svg|webp|jpg|jpeg|mp3|mp4";
const ignoredDirectoryNames = new Set([".git", "node_modules", "dist"]);
const failures = [];
const warnings = [];

async function walk(directory) {
  const found = [];
  const entries = await fs.readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    if (ignoredDirectoryNames.has(entry.name)) continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) found.push(...await walk(fullPath));
    else if (entry.isFile()) found.push(fullPath);
  }
  return found;
}

function relative(file) {
  return path.relative(root, file).replaceAll("\\", "/");
}

function cleanReference(value) {
  const normalized = value.replace(/^\s*\d+\s*;\s*url=/i, "");
  return normalized.split(/[?#]/, 1)[0].trim();
}

function isLocalReference(value) {
  return value
    && !value.includes("${")
    && !/^(?:https?:|data:|blob:|mailto:|tel:|javascript:|#)/i.test(value)
    && !value.startsWith("/spark/");
}

async function verifyReferences(files) {
  const missing = new Map();
  const availableBasenames = new Set(files.map((file) => path.basename(file)));
  const quoted = new RegExp(`["'\\x60]([^"'\\x60\\r\\n]+?\\.(?:${resourceExtensions})(?:[?#][^"'\\x60\\r\\n]*)?)["'\\x60]`, "gi");
  const cssUrl = new RegExp(`url\\(\\s*["']?([^"')\\s]+?\\.(?:${resourceExtensions})(?:[?#][^"')\\s]*)?)["']?\\s*\\)`, "gi");

  for (const file of files.filter((item) => textExtensions.has(path.extname(item).toLowerCase()))) {
    const source = await fs.readFile(file, "utf8");
    const values = [];
    for (const pattern of [quoted, cssUrl]) {
      pattern.lastIndex = 0;
      let match;
      while ((match = pattern.exec(source))) values.push(match[1]);
    }

    for (const rawValue of values) {
      const value = cleanReference(rawValue);
      if (!isLocalReference(value)) continue;
      const resolved = value.startsWith("/")
        ? path.resolve(root, value.slice(1))
        : path.resolve(path.dirname(file), value);
      try {
        await fs.access(resolved);
      } catch {
        // JavaScript 中的纯文件名经常与 AUDIO_BASE、ART_ROOT 等常量拼接；
        // 静态扫描无法在这里可靠还原，交给浏览器冒烟测试覆盖。
        if (path.extname(file).toLowerCase() === ".js"
          && (!value.includes("/") || availableBasenames.has(path.basename(value)))) continue;
        const key = `${relative(file)} -> ${value}`;
        missing.set(key, true);
      }
    }
  }

  if (missing.size) {
    failures.push(`发现 ${missing.size} 个缺失的本地资源引用`);
    for (const item of [...missing.keys()].slice(0, 30)) warnings.push(`missing: ${item}`);
  }
}

async function verifySensitiveText(files) {
  const forbiddenAppPattern = new RegExp(`(${["app", "17bdqd8qazw"].join("_")}|bucket_[a-z0-9]+)`, "gi");
  const forbiddenRuntimePattern = new RegExp([
    ["FORCE", "AUTHN", "TOKEN"].join("_"),
    ["SUDA", "DATABASE", "URL"].join("_"),
    ["MIAODA", "CACHE", "URL"].join("_")
  ].join("|"), "g");
  const checks = [
    ["旧成人称谓", /(\u963f\u9525|\u5f20\u5a46\u5a46|\u5f20\u963f\u59e8)/g],
    ["妙搭正式应用", forbiddenAppPattern],
    ["认证或数据库变量", forbiddenRuntimePattern],
    ["本机绝对路径", /(?:C:\\Users\\44452|D:\\个人资料)/g],
    ["疑似 API Key", /(?:sk-[A-Za-z0-9_-]{12,}|Bearer\s+[A-Za-z0-9._-]{16,})/g],
    ["手机号", /(?<!\d)1[3-9]\d{9}(?!\d)/g],
    ["身份证号", /(?<!\d)[1-9]\d{5}(?:18|19|20)\d{2}(?:0[1-9]|1[0-2])(?:[0-2]\d|3[01])\d{3}[0-9Xx](?![0-9A-Za-z])/g]
  ];

  for (const file of files.filter((item) => textExtensions.has(path.extname(item).toLowerCase()))) {
    const source = await fs.readFile(file, "utf8");
    for (const [label, pattern] of checks) {
      pattern.lastIndex = 0;
      if (pattern.test(source)) failures.push(`${label}: ${relative(file)}`);
    }
  }
}

async function verifyFileSizes(files) {
  for (const file of files) {
    const stat = await fs.stat(file);
    if (stat.size > 50 * 1024 * 1024) failures.push(`文件超过 50MB: ${relative(file)}`);
  }
}

async function verifyChallengePlan() {
  const challengeFile = path.join(root, "prototype", "02-day-journey", "challenge-system.js");
  const source = await fs.readFile(challengeFile, "utf8");
  const memory = new Map();
  const localStorage = {
    getItem: (key) => memory.get(key) ?? null,
    setItem: (key, value) => memory.set(key, String(value)),
    removeItem: (key) => memory.delete(key),
    key: (index) => [...memory.keys()][index] ?? null,
    get length() { return memory.size; }
  };
  const window = {
    localStorage,
    addEventListener() {},
    dispatchEvent() {}
  };
  const context = vm.createContext({
    window,
    localStorage,
    console,
    Date,
    JSON,
    Math,
    Set,
    Map,
    structuredClone,
    CustomEvent: class CustomEvent { constructor(type, init) { this.type = type; this.detail = init?.detail; } }
  });
  vm.runInContext(source, context, { filename: challengeFile });
  const system = window.JourneyChallengeSystem;
  if (!system) {
    failures.push("JourneyChallengeSystem 未成功初始化");
    return;
  }

  const snapshot = system.getStateSnapshot();
  const dates = Object.keys(snapshot.assignments ?? {});
  const assignments = dates.flatMap((date) => Object.values(snapshot.assignments[date] ?? {}));
  const unique = new Set(assignments.map((item) => item.challengeId));
  if (dates.length !== 9) failures.push(`默认日期数应为 9，实际为 ${dates.length}`);
  if (assignments.length !== 27) failures.push(`默认关卡槽位应为 27，实际为 ${assignments.length}`);
  if (unique.size !== 27) failures.push(`默认关卡应有 27 个不重复 ID，实际为 ${unique.size}`);
}

const files = await walk(root);
await verifyReferences(files);
await verifySensitiveText(files);
await verifyFileSizes(files);
await verifyChallengePlan();

const totalBytes = (await Promise.all(files.map(async (file) => (await fs.stat(file)).size)))
  .reduce((sum, size) => sum + size, 0);

console.log(JSON.stringify({
  ok: failures.length === 0,
  files: files.length,
  totalMB: Number((totalBytes / 1024 / 1024).toFixed(1)),
  failures: [...new Set(failures)],
  warnings
}, null, 2));

if (failures.length) process.exitCode = 1;
