(function () {
  "use strict";

  const SUPPORTED_TARGETS = new Set([
    "gushan-golden-warrior",
    "jingdezhen-yuan-blue-white-meiping"
  ]);

  function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.addEventListener("load", () => resolve(String(reader.result || "")), { once: true });
      reader.addEventListener("error", () => reject(reader.error || new Error("照片读取失败")), { once: true });
      reader.readAsDataURL(file);
    });
  }

  function loadImage(source) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.addEventListener("load", () => resolve(image), { once: true });
      image.addEventListener("error", () => reject(new Error("照片无法打开")), { once: true });
      image.src = source;
    });
  }

  async function compactImage(file) {
    const source = await fileToDataUrl(file);
    const image = await loadImage(source);
    const maxEdge = 960;
    const ratio = Math.min(1, maxEdge / Math.max(image.naturalWidth || 1, image.naturalHeight || 1));
    const width = Math.max(1, Math.round((image.naturalWidth || 1) * ratio));
    const height = Math.max(1, Math.round((image.naturalHeight || 1) * ratio));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) throw new Error("照片处理不可用");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);
    return canvas.toDataURL("image/jpeg", 0.76);
  }

  async function verify(payload) {
    if (!payload?.file || !SUPPORTED_TARGETS.has(payload.target)) return null;
    const imageDataUrl = await compactImage(payload.file);
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch("/api/image-verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: payload.challengeId || "",
          target: payload.target,
          imageDataUrl
        }),
        signal: controller.signal
      });
      if (!response.ok) throw new Error(`图片识别暂时不可用（${response.status}）`);
      const result = await response.json();
      if (typeof result?.accepted !== "boolean") return null;
      return {
        accepted: result.accepted,
        confidence: Math.max(0, Math.min(1, Number(result.confidence) || 0)),
        message: String(result.message || ""),
        source: String(result.source || "server")
      };
    } finally {
      window.clearTimeout(timer);
    }
  }

  window.JourneyImageVerifier = Object.freeze({ verify });
}());
