(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const shell = $("#gameShell");
  const canvas = $("#gameCanvas");
  const ctx = canvas.getContext("2d");
  const materialGuide = $("#materialGuide");
  const params = new URLSearchParams(location.search);
  const INTEGRATED = params.get("integrated") === "1";
  const FAST_MODE = params.get("qa") === "1" || params.get("fast") === "1";
  const STORAGE_KEY = "journey:ice-snowman-catcher:v2";
  const REQUIRED_SNOW = FAST_MODE ? 1 : 4;

  const MATERIALS = Object.freeze({
    "soft-snow": { label: "松软雪球", short: "雪球", color: "#f9fff3" },
    "powder-snow": { label: "粉雪团", short: "粉雪", color: "#e8fbff" },
    "coal-buttons": { label: "煤球纽扣", short: "煤球", color: "#34495b" },
    "star-buttons": { label: "星星纽扣", short: "星星", color: "#f5c94f" },
    carrot: { label: "胡萝卜鼻子", short: "胡萝卜", color: "#ef9148" },
    tangerine: { label: "小橘子鼻子", short: "小橘子", color: "#f3a33e" },
    "red-scarf": { label: "红围巾", short: "围巾", color: "#ef665e" },
    "teal-scarf": { label: "蓝绿围巾", short: "围巾", color: "#4bb9b6" },
    "red-hat": { label: "红毛线帽", short: "毛线帽", color: "#d9575c" },
    earmuffs: { label: "蓝耳罩", short: "耳罩", color: "#58a9d7" }
  });

  const HAZARDS = Object.freeze({
    ice: { label: "硬冰", reason: "硬冰会砸坏雪橇", color: "#2878b8" },
    "hot-water": { label: "热水", reason: "热水会把雪融掉", color: "#ef684d" },
    heater: { label: "小火炉", reason: "小火炉离雪人太近了", color: "#f05b38" },
    "dirty-snow": { label: "脏雪球", reason: "脏雪球里藏着石子", color: "#766b62" }
  });

  const MATERIAL_AUDIO = Object.freeze({
    "soft-snow": "./assets/audio/snowman-need-soft-snow.mp3",
    "powder-snow": "./assets/audio/snowman-need-powder-snow.mp3",
    "coal-buttons": "./assets/audio/snowman-need-coal-buttons.mp3",
    "star-buttons": "./assets/audio/snowman-need-star-buttons.mp3",
    carrot: "./assets/audio/snowman-need-carrot.mp3",
    tangerine: "./assets/audio/snowman-need-tangerine.mp3",
    "red-scarf": "./assets/audio/snowman-need-red-scarf.mp3",
    "teal-scarf": "./assets/audio/snowman-need-teal-scarf.mp3",
    "red-hat": "./assets/audio/snowman-need-red-hat.mp3",
    earmuffs: "./assets/audio/snowman-need-earmuffs.mp3"
  });

  const PLAYERS = Object.freeze([
    {
      id: "cola",
      name: "可乐",
      style: "高个红围巾",
      snowType: "soft-snow",
      parts: ["coal-buttons", "carrot", "red-scarf", "red-hat"]
    },
    {
      id: "erbao",
      name: "二宝",
      style: "圆圆蓝耳罩",
      snowType: "powder-snow",
      parts: ["star-buttons", "tangerine", "teal-scarf", "earmuffs"]
    }
  ]);

  const state = {
    phase: "intro",
    w: 390,
    h: 844,
    dpr: 1,
    last: 0,
    playerIndex: 0,
    sledX: 0.5,
    targetX: 0.5,
    snow: 0,
    parts: {},
    hearts: 3,
    combo: 0,
    items: [],
    particles: [],
    spawnIn: 0,
    shake: 0,
    toastTimer: 0,
    impactTimer: 0,
    audio: null,
    lastGuideNeed: null,
    completed: { cola: false, erbao: false },
    completionSent: false,
    completionTimer: 0
  };

  function player() {
    return PLAYERS[state.playerIndex];
  }

  function stepsFor(person = player()) {
    return [
      ...Array.from({ length: REQUIRED_SNOW }, () => person.snowType),
      ...person.parts
    ];
  }

  function completedSteps() {
    return state.snow + Object.values(state.parts).filter(Boolean).length;
  }

  function need() {
    return stepsFor()[completedSteps()] || null;
  }

  function resize() {
    const rect = shell.getBoundingClientRect();
    state.w = rect.width;
    state.h = rect.height;
    state.dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * state.dpr);
    canvas.height = Math.round(rect.height * state.dpr);
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    draw();
  }

  function loadProgress() {
    if (params.get("reset") === "1") {
      try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
      return;
    }
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      state.completed.cola = Boolean(saved.cola);
      state.completed.erbao = Boolean(saved.erbao);
      if (state.completed.erbao) state.completed.cola = true;
    } catch (_) {}
    state.playerIndex = state.completed.cola ? 1 : 0;
  }

  function saveProgress() {
    const payload = {
      cola: state.completed.cola,
      erbao: state.completed.erbao,
      unlocked: state.completed.cola && state.completed.erbao,
      updatedAt: new Date().toISOString()
    };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(payload)); } catch (_) {}
    return payload;
  }

  function startCurrentPlayer() {
    if (state.completed.cola && state.completed.erbao) {
      state.completed = { cola: false, erbao: false };
      state.playerIndex = 0;
      state.completionSent = false;
      saveProgress();
    } else {
      state.playerIndex = state.completed.cola ? 1 : 0;
    }
    Object.assign(state, {
      phase: "play",
      last: 0,
      sledX: 0.5,
      targetX: 0.5,
      snow: 0,
      parts: {},
      hearts: 3,
      combo: 0,
      items: [],
      particles: [],
      spawnIn: 0.3,
      shake: 0,
      lastGuideNeed: null
    });
    stopGuideAudio();
    showPhase();
    updateUI();
    requestAnimationFrame(loop);
  }

  function loop(timestamp) {
    if (state.phase !== "play") return;
    if (!state.last) state.last = timestamp;
    const dt = Math.min(0.034, (timestamp - state.last) / 1000);
    state.last = timestamp;
    update(dt);
    draw();
    requestAnimationFrame(loop);
  }

  function update(dt) {
    state.sledX += (state.targetX - state.sledX) * Math.min(1, dt * 11);
    state.spawnIn -= dt;
    state.shake = Math.max(0, state.shake - dt * 3.5);
    if (state.spawnIn <= 0) {
      spawn();
      state.spawnIn = FAST_MODE ? 0.26 : 0.5 + Math.random() * 0.28;
    }
    const sledX = state.sledX * state.w;
    const sledY = state.h * 0.84;
    state.items.forEach((item) => {
      item.y += item.speed * dt;
      item.rot += item.spin * dt;
      item.wobble += dt * 3;
      item.pulse += dt * 5;
      if (!item.hit && item.y > sledY - 40 && item.y < sledY + 31 && Math.abs(item.x - sledX) < 54) {
        item.hit = true;
        catchItem(item);
      }
    });
    state.items = state.items.filter((item) => !item.hit && item.y < state.h + 80);
    state.particles.forEach((particle) => {
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.vy += 90 * dt;
      particle.life -= dt;
    });
    state.particles = state.particles.filter((particle) => particle.life > 0);
  }

  function randomFrom(values) {
    return values[Math.floor(Math.random() * values.length)];
  }

  function spawn() {
    const wanted = need();
    if (!wanted) return;
    const roll = Math.random();
    let type = wanted;
    let kind = "material";
    if (!FAST_MODE && roll >= 0.54 && roll < 0.88) {
      type = randomFrom(Object.keys(HAZARDS));
      kind = "hazard";
    } else if (!FAST_MODE && roll >= 0.88) {
      type = randomFrom(Object.keys(MATERIALS).filter((candidate) => candidate !== wanted));
    }
    const margin = 48;
    state.items.push({
      type,
      kind,
      x: FAST_MODE ? state.sledX * state.w : margin + Math.random() * (state.w - margin * 2),
      y: -58,
      speed: FAST_MODE ? 560 : 142 + Math.random() * 52,
      rot: Math.random() * 0.8 - 0.4,
      spin: kind === "hazard" ? (Math.random() - 0.5) * 0.65 : (Math.random() - 0.5) * 1.2,
      wobble: Math.random() * 6,
      pulse: Math.random() * 6,
      hit: false
    });
  }

  function catchItem(item) {
    if (item.kind === "hazard") {
      const hazard = HAZARDS[item.type];
      state.hearts -= 1;
      state.combo = 0;
      state.shake = 1;
      burst(item.x, item.y, hazard.color, 26);
      showImpact(hazard.reason);
      showToast(`${hazard.label} · 要躲开`);
      tone(135, 0.16, "sawtooth", 0.028);
      navigator.vibrate?.([45, 30, 55]);
      updateUI();
      if (state.hearts <= 0) setTimeout(failRound, 430);
      return;
    }

    const wanted = need();
    if (!wanted) return;
    if (item.type !== wanted) {
      const material = MATERIALS[item.type];
      burst(item.x, item.y, material.color, 10);
      showToast(`先接发光的${MATERIALS[wanted].short}`);
      tone(235, 0.06, "sine", 0.016);
      return;
    }

    if (item.type === player().snowType) state.snow += 1;
    else state.parts[item.type] = true;
    state.items.forEach((existing) => {
      if (existing !== item && existing.type === item.type) existing.hit = true;
    });
    state.combo += 1;
    const material = MATERIALS[item.type];
    burst(item.x, item.y, material.color, 20);
    const remaining = need();
    showToast(remaining ? `${material.short}接好了` : `${player().name}的材料齐了`);
    if (state.combo > 1) showCombo();
    tone(455 + state.combo * 38, 0.08, "sine", 0.022);
    navigator.vibrate?.(18);
    updateUI();
    if (!remaining) setTimeout(finishRound, 720);
  }

  function failRound() {
    if (state.phase !== "play") return;
    state.phase = "fail";
    showPhase();
  }

  function finishRound() {
    if (state.phase !== "play") return;
    stopGuideAudio();
    const current = player();
    state.completed[current.id] = true;
    saveProgress();
    updateUI();
    finishChord();
    confetti();
    if (current.id === "cola") {
      state.phase = "handoff";
      state.playerIndex = 1;
    } else {
      state.phase = "finish";
    }
    showPhase();
  }

  function sendCompletion() {
    if (state.completionSent) return;
    state.completionSent = true;
    const detail = {
      gameId: "nantong-snowman-supply-duo",
      fragmentId: "two-snow-friends",
      players: ["cola", "erbao"],
      snowmen: ["tall-red-scarf", "round-blue-earmuffs"],
      stars: 3,
      type: "game"
    };
    window.dispatchEvent(new CustomEvent("journey:challenge-complete", { detail }));
    if (INTEGRATED) {
      const button = $("#returnButton");
      button.disabled = true;
      clearTimeout(state.completionTimer);
      state.completionTimer = setTimeout(() => {
        state.completionSent = false;
        button.disabled = false;
        button.setAttribute("aria-label", "再次尝试提交并收下冰雪勇气碎片");
      }, 5000);
      if (!notifyParent("journey:game-complete", detail)) {
        clearTimeout(state.completionTimer);
        state.completionSent = false;
        button.disabled = false;
      }
    }
  }

  function showPhase() {
    ["#introScreen", "#handoffScreen", "#finishScreen", "#failScreen"].forEach((selector) => $(selector).classList.remove("visible"));
    const phaseScreen = {
      intro: "#introScreen",
      handoff: "#handoffScreen",
      finish: "#finishScreen",
      fail: "#failScreen"
    }[state.phase];
    if (phaseScreen) $(phaseScreen).classList.add("visible");
    const playing = state.phase === "play";
    $("#hud").style.opacity = playing ? "1" : "0";
    $("#nextSupply").style.opacity = playing ? "1" : "0";
    $("#failMessage").textContent = state.completed.cola
      ? `${player().name}碰到三次干扰物了，可乐的雪人还在。`
      : `${player().name}碰到三次干扰物了，再试一次。`;
    draw();
  }

  function updateUI() {
    const steps = stepsFor();
    const done = Math.min(steps.length, completedSteps());
    const progress = done / steps.length;
    $("#progressFill").style.width = `${progress * 100}%`;
    $("#progressSled").style.left = `${progress * 100}%`;
    document.querySelectorAll("#warmth i").forEach((heart, index) => heart.classList.toggle("lost", index >= state.hearts));
    document.querySelectorAll(".player-chip").forEach((chip) => {
      const id = chip.dataset.player;
      chip.classList.toggle("active", id === player().id);
      chip.classList.toggle("done", state.completed[id]);
    });
    const wanted = need() || steps[steps.length - 1];
    $("#playerPrompt").textContent = `${player().name}现在要接`;
    $("#needIcon").className = `item-icon ${wanted}`;
    $("#needText").textContent = wanted === player().snowType
      ? `${MATERIALS[wanted].label} ${state.snow}/${REQUIRED_SNOW}`
      : MATERIALS[wanted].label;
    shell.dataset.player = player().id;
    shell.dataset.hearts = String(state.hearts);
    shell.dataset.step = String(done);
    shell.dataset.cola = String(state.completed.cola);
    shell.dataset.erbao = String(state.completed.erbao);
    if (state.phase === "play" && state.lastGuideNeed !== wanted) playNeedGuide(wanted);
  }

  function stopGuideAudio() {
    materialGuide.pause();
    materialGuide.removeAttribute("src");
    materialGuide.load();
  }

  function playNeedGuide(type) {
    const source = MATERIAL_AUDIO[type];
    if (!source) return;
    state.lastGuideNeed = type;
    stopGuideAudio();
    materialGuide.src = source;
    materialGuide.load();
    materialGuide.play().catch(() => {});
  }

  function showToast(text) {
    const toast = $("#catchToast");
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => toast.classList.remove("show"), 850);
  }

  function showCombo() {
    const combo = $("#combo");
    combo.querySelector("span").textContent = state.combo;
    combo.classList.add("show");
    setTimeout(() => combo.classList.remove("show"), 690);
  }

  function showImpact(text) {
    const impact = $("#impactFlash");
    $("#impactText").textContent = text;
    impact.classList.remove("show");
    requestAnimationFrame(() => impact.classList.add("show"));
    clearTimeout(state.impactTimer);
    state.impactTimer = setTimeout(() => impact.classList.remove("show"), 640);
  }

  function burst(x, y, color, count) {
    for (let index = 0; index < count; index += 1) {
      state.particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 210,
        vy: -35 - Math.random() * 155,
        life: 0.58 + Math.random() * 0.65,
        color,
        size: 2 + Math.random() * 6
      });
    }
  }

  function confetti() {
    for (let index = 0; index < 62; index += 1) {
      state.particles.push({
        x: state.w * 0.5,
        y: state.h * 0.34,
        vx: (Math.random() - 0.5) * 290,
        vy: -45 - Math.random() * 250,
        life: 1.3 + Math.random(),
        color: ["#fffdf0", "#58c5ba", "#ef665e", "#f2ca59"][index % 4],
        size: 3 + Math.random() * 6
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, state.w, state.h);
    ctx.save();
    if (state.shake) ctx.translate((Math.random() - 0.5) * 10 * state.shake, (Math.random() - 0.5) * 10 * state.shake);
    drawSnowFloor();
    if (state.completed.cola) drawSnowman(PLAYERS[0], completeBuild(PLAYERS[0]), state.w * 0.8, state.h * 0.79, 0.72, 0.9);
    if (state.completed.erbao) drawSnowman(PLAYERS[1], completeBuild(PLAYERS[1]), state.w * 0.2, state.h * 0.8, 0.72, 0.9);
    if (state.phase === "play") {
      const currentX = state.completed.cola && player().id === "erbao" ? state.w * 0.2 : state.w * 0.8;
      drawSnowman(player(), currentBuild(), currentX, state.h * 0.79, state.completed.cola ? 0.84 : 1, 0.98);
      state.items.forEach(drawItem);
      drawSled();
    }
    drawParticles();
    ctx.restore();
  }

  function currentBuild() {
    return { snow: state.snow, parts: state.parts };
  }

  function completeBuild(person) {
    return { snow: REQUIRED_SNOW, parts: Object.fromEntries(person.parts.map((type) => [type, true])) };
  }

  function drawSnowFloor() {
    const h = state.h;
    ctx.fillStyle = "rgba(237,255,250,.78)";
    ctx.beginPath();
    ctx.moveTo(0, h * 0.84);
    for (let x = 0; x <= state.w; x += 50) ctx.quadraticCurveTo(x + 25, h * 0.81 + (x % 100 ? 8 : -4), x + 50, h * 0.84);
    ctx.lineTo(state.w, h);
    ctx.lineTo(0, h);
    ctx.fill();
    ctx.strokeStyle = "rgba(119,201,213,.38)";
    ctx.lineWidth = 2;
    for (let index = 0; index < 5; index += 1) {
      ctx.beginPath();
      ctx.ellipse(state.w * 0.5, h * 0.91 + index * 25, state.w * (0.22 + index * 0.08), 7 + index * 2, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function drawSnowman(person, build, x, base, scale, alpha) {
    const isCola = person.id === "cola";
    const snowRatio = Math.min(1, build.snow / REQUIRED_SNOW);
    if (!build.snow) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, base);
    ctx.scale(scale, scale);
    const bodyRadius = (isCola ? 41 : 44) * Math.min(1, 0.45 + snowRatio * 0.65);
    const headRadius = isCola ? 27 : 31;
    const headY = isCola ? -64 : -59;
    const snowColor = isCola ? "#fffdf1" : "#eafaff";
    ctx.fillStyle = snowColor;
    ctx.shadowColor = "rgba(42,102,124,.27)";
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(0, 0, bodyRadius, 0, Math.PI * 2);
    ctx.fill();
    if (snowRatio >= 0.5) {
      ctx.beginPath();
      ctx.arc(0, headY, headRadius * Math.min(1, snowRatio + 0.15), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;
    if (build.parts[isCola ? "coal-buttons" : "star-buttons"]) {
      ctx.fillStyle = isCola ? "#31485b" : "#f3c546";
      [-13, 5, 22].forEach((y) => {
        ctx.beginPath();
        if (isCola) ctx.arc(0, y, 3.2, 0, Math.PI * 2);
        else starPath(0, y, 5.3, 2.4);
        ctx.fill();
      });
      ctx.fillStyle = "#2f4658";
      ctx.beginPath();
      ctx.arc(-10, headY - 5, 3, 0, Math.PI * 2);
      ctx.arc(10, headY - 5, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    const noseType = isCola ? "carrot" : "tangerine";
    if (build.parts[noseType]) {
      ctx.fillStyle = isCola ? "#ef9148" : "#f3a33e";
      ctx.beginPath();
      ctx.moveTo(0, headY + 2);
      if (isCola) {
        ctx.lineTo(30, headY + 8);
        ctx.lineTo(0, headY + 11);
      } else {
        ctx.arc(5, headY + 5, 8, 0, Math.PI * 2);
      }
      ctx.fill();
    }
    const scarfType = isCola ? "red-scarf" : "teal-scarf";
    if (build.parts[scarfType]) {
      ctx.strokeStyle = isCola ? "#e95f5c" : "#43aaa9";
      ctx.lineWidth = 10;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, headY + 25, headRadius - 2, 0.15, Math.PI - 0.1);
      ctx.stroke();
      ctx.fillStyle = ctx.strokeStyle;
      ctx.fillRect(isCola ? 15 : -25, headY + 27, 11, 31);
    }
    const topType = isCola ? "red-hat" : "earmuffs";
    if (build.parts[topType]) {
      if (isCola) {
        ctx.fillStyle = "#d9575c";
        ctx.beginPath();
        ctx.moveTo(-24, headY - 21);
        ctx.quadraticCurveTo(0, headY - 50, 24, headY - 21);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#fff4d8";
        ctx.fillRect(-25, headY - 25, 50, 8);
        ctx.beginPath();
        ctx.arc(0, headY - 48, 7, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = "#478fc3";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(0, headY - 4, 29, Math.PI, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#65b7df";
        [-29, 29].forEach((earX) => {
          ctx.beginPath();
          ctx.arc(earX, headY - 2, 9, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    }
    ctx.restore();
  }

  function starPath(x, y, outer, inner) {
    ctx.beginPath();
    for (let index = 0; index < 10; index += 1) {
      const angle = -Math.PI / 2 + index * Math.PI / 5;
      const radius = index % 2 ? inner : outer;
      const px = x + Math.cos(angle) * radius;
      const py = y + Math.sin(angle) * radius;
      if (!index) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  }

  function drawSled() {
    const x = state.sledX * state.w;
    const y = state.h * 0.84;
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = "#e8ffff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-49, 27);
    ctx.quadraticCurveTo(0, 41, 50, 25);
    ctx.stroke();
    ctx.fillStyle = player().id === "cola" ? "#ef665e" : "#4db5b4";
    ctx.strokeStyle = "#fff1c8";
    ctx.lineWidth = 3;
    roundRect(-44, -12, 88, 38, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f2cb70";
    ctx.fillRect(-34, -4, 68, 9);
    ctx.strokeStyle = "#69464a";
    ctx.beginPath();
    ctx.moveTo(-34, 26);
    ctx.lineTo(-34, 36);
    ctx.moveTo(34, 26);
    ctx.lineTo(34, 35);
    ctx.stroke();
    ctx.restore();
  }

  function drawItem(item) {
    const isHazard = item.kind === "hazard";
    const info = isHazard ? HAZARDS[item.type] : MATERIALS[item.type];
    const bobY = item.y + Math.sin(item.wobble) * 4;
    const scale = 1 + Math.min(0.2, item.y / state.h * 0.2);
    ctx.save();
    ctx.translate(item.x, bobY);
    ctx.scale(scale, scale);
    if (isHazard) drawHazardAura(item, info.color);
    else drawMaterialAura(info.color);
    ctx.save();
    ctx.rotate(item.rot);
    drawItemShape(item.type);
    ctx.restore();
    drawItemLabel(info.label, isHazard);
    ctx.restore();
  }

  function drawMaterialAura(color) {
    ctx.globalAlpha = 0.2;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  function drawHazardAura(item, color) {
    const pulse = 37 + Math.sin(item.pulse) * 4;
    ctx.globalAlpha = 0.32;
    ctx.fillStyle = "#e84d3e";
    ctx.beginPath();
    ctx.arc(0, 0, pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "#fff1a8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, pulse - 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = color;
  }

  function drawItemShape(type) {
    if (type === "soft-snow" || type === "powder-snow") {
      ctx.fillStyle = type === "soft-snow" ? "#fffdf1" : "#e8fbff";
      ctx.shadowColor = "#cfffff";
      ctx.shadowBlur = 15;
      [[0, 0, 16], [-13, 4, 10], [12, 5, 11], [2, -11, 9]].forEach(([x, y, radius]) => {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;
    } else if (type === "coal-buttons") {
      ctx.fillStyle = "#34495b";
      [-12, 0, 12].forEach((x, index) => {
        ctx.beginPath();
        ctx.arc(x, index === 1 ? -4 : 4, 8, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.strokeStyle = "#9db2bd";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    } else if (type === "star-buttons") {
      ctx.fillStyle = "#f3c546";
      [-13, 0, 13].forEach((x, index) => {
        starPath(x, index === 1 ? -4 : 4, 10, 4.5);
        ctx.fill();
      });
    } else if (type === "carrot") {
      ctx.fillStyle = "#ed8d46";
      ctx.beginPath();
      ctx.moveTo(-8, -15);
      ctx.quadraticCurveTo(14, -8, 5, 20);
      ctx.quadraticCurveTo(-3, 26, -8, -15);
      ctx.fill();
      drawLeaves();
    } else if (type === "tangerine") {
      ctx.fillStyle = "#f3a33e";
      ctx.beginPath();
      ctx.arc(0, 2, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#66a05f";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(0, -16);
      ctx.quadraticCurveTo(8, -27, 17, -20);
      ctx.stroke();
    } else if (type === "red-scarf" || type === "teal-scarf") {
      ctx.fillStyle = type === "red-scarf" ? "#ef665e" : "#43aaa9";
      roundRect(-26, -10, 52, 20, 9);
      ctx.fill();
      ctx.fillRect(8, 5, 14, 32);
      ctx.strokeStyle = "#fff2cf";
      ctx.lineWidth = 2;
      for (let y = 13; y < 33; y += 7) {
        ctx.beginPath();
        ctx.moveTo(10, y);
        ctx.lineTo(20, y);
        ctx.stroke();
      }
    } else if (type === "red-hat") {
      ctx.fillStyle = "#d9575c";
      ctx.beginPath();
      ctx.moveTo(-23, 12);
      ctx.quadraticCurveTo(0, -26, 23, 12);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#fff0d2";
      roundRect(-25, 9, 50, 9, 4);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -22, 7, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === "earmuffs") {
      ctx.strokeStyle = "#478fc3";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(0, 3, 23, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#65b7df";
      [-23, 23].forEach((x) => {
        ctx.beginPath();
        ctx.arc(x, 5, 10, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (type === "ice") {
      const gradient = ctx.createLinearGradient(-22, -22, 22, 22);
      gradient.addColorStop(0, "#d6f6ff");
      gradient.addColorStop(0.48, "#4b9bd7");
      gradient.addColorStop(1, "#155c9d");
      ctx.fillStyle = gradient;
      ctx.strokeStyle = "#effdff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -25);
      ctx.lineTo(24, -8);
      ctx.lineTo(15, 24);
      ctx.lineTo(-17, 20);
      ctx.lineTo(-25, -9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#174f86";
      ctx.beginPath();
      ctx.moveTo(-5, -16);
      ctx.lineTo(4, -2);
      ctx.lineTo(-6, 12);
      ctx.moveTo(4, -2);
      ctx.lineTo(15, 6);
      ctx.stroke();
    } else if (type === "hot-water") {
      ctx.fillStyle = "#ef684d";
      roundRect(-24, -13, 43, 34, 8);
      ctx.fill();
      ctx.strokeStyle = "#fff1cc";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(20, 2, 10, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2.5;
      [-9, 2, 13].forEach((x) => {
        ctx.beginPath();
        ctx.moveTo(x, -18);
        ctx.quadraticCurveTo(x - 5, -25, x, -31);
        ctx.stroke();
      });
    } else if (type === "heater") {
      ctx.fillStyle = "#663d3b";
      roundRect(-24, -22, 48, 43, 7);
      ctx.fill();
      ctx.fillStyle = "#ffb13b";
      roundRect(-16, -14, 32, 26, 5);
      ctx.fill();
      ctx.fillStyle = "#ef5139";
      ctx.beginPath();
      ctx.moveTo(0, 8);
      ctx.bezierCurveTo(-14, 1, -9, -8, -2, -13);
      ctx.bezierCurveTo(-1, -5, 10, -4, 0, 8);
      ctx.fill();
      ctx.strokeStyle = "#fff1bb";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-17, 24);
      ctx.lineTo(-13, 17);
      ctx.moveTo(17, 24);
      ctx.lineTo(13, 17);
      ctx.stroke();
    } else if (type === "dirty-snow") {
      ctx.fillStyle = "#a79b8d";
      [[0, 0, 18], [-13, 5, 10], [12, 7, 12], [4, -12, 9]].forEach(([x, y, radius]) => {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = "#594f49";
      [[-9, -3], [7, 4], [1, 14], [11, -8]].forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x, y, 3.5, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  }

  function drawLeaves() {
    ctx.strokeStyle = "#72a967";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-4, -13);
    ctx.lineTo(-11, -24);
    ctx.moveTo(0, -14);
    ctx.lineTo(3, -27);
    ctx.moveTo(4, -12);
    ctx.lineTo(13, -22);
    ctx.stroke();
  }

  function drawItemLabel(text, danger) {
    ctx.font = "900 11px 'Microsoft YaHei', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const width = Math.max(48, ctx.measureText(text).width + 20);
    ctx.fillStyle = danger ? "rgba(171,43,39,.94)" : "rgba(18,61,85,.9)";
    roundRect(-width / 2, 34, width, 22, 11);
    ctx.fill();
    if (danger) {
      ctx.fillStyle = "#fff0a8";
      ctx.font = "1000 12px sans-serif";
      ctx.fillText("!", -width / 2 + 10, 45);
    }
    ctx.fillStyle = "#fff";
    ctx.font = "900 10px 'Microsoft YaHei', sans-serif";
    ctx.fillText(text, danger ? 5 : 0, 45);
  }

  function roundRect(x, y, width, height, radius) {
    if (typeof ctx.roundRect === "function") {
      ctx.beginPath();
      ctx.roundRect(x, y, width, height, radius);
      return;
    }
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
  }

  function drawParticles() {
    state.particles.forEach((particle) => {
      ctx.globalAlpha = Math.max(0, particle.life);
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function pointerX(event) {
    const rect = canvas.getBoundingClientRect();
    return Math.max(0.1, Math.min(0.9, (event.clientX - rect.left) / rect.width));
  }

  function tone(frequency, duration, type = "sine", volume = 0.018, delay = 0) {
    try {
      const AudioClass = window.AudioContext || window.webkitAudioContext;
      const audio = state.audio || (state.audio = new AudioClass());
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, audio.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(volume, audio.currentTime + delay + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + delay + duration);
      oscillator.connect(gain).connect(audio.destination);
      oscillator.start(audio.currentTime + delay);
      oscillator.stop(audio.currentTime + delay + duration);
    } catch (_) {}
  }

  function finishChord() {
    [360, 480, 620, 820].forEach((frequency, index) => tone(frequency, 0.17, "sine", 0.02, index * 0.08));
  }

  function notifyParent(type, detail = {}) {
    if (!INTEGRATED || window.parent === window) return false;
    const targetOrigin = location.protocol === "file:" ? "*" : location.origin;
    try {
      window.parent.postMessage({ type, detail }, targetOrigin);
      return true;
    } catch (_) {
      return false;
    }
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (state.phase !== "play") return;
    state.targetX = pointerX(event);
    canvas.setPointerCapture?.(event.pointerId);
  });
  canvas.addEventListener("pointermove", (event) => {
    if (state.phase === "play" && (event.buttons || event.pointerType === "touch")) state.targetX = pointerX(event);
  });
  $("#startButton").addEventListener("click", startCurrentPlayer);
  $("#nextPlayerButton").addEventListener("click", startCurrentPlayer);
  $("#retryButton").addEventListener("click", startCurrentPlayer);
  $("#againButton").addEventListener("click", () => {
    state.completed = { cola: false, erbao: false };
    state.playerIndex = 0;
    state.completionSent = false;
    clearTimeout(state.completionTimer);
    const rewardButton = $("#returnButton");
    rewardButton.disabled = false;
    rewardButton.setAttribute("aria-label", "提交并收下冰雪勇气碎片");
    saveProgress();
    startCurrentPlayer();
  });
  $("#homeButton").addEventListener("click", () => {
    if (INTEGRATED) notifyParent("journey:game-exit");
    else history.back();
  });
  $("#returnButton").addEventListener("click", () => {
    sendCompletion();
    if (!INTEGRATED) {
      const button = $("#returnButton");
      button.setAttribute("aria-label", "冰雪勇气碎片已收下");
      button.disabled = true;
    }
  });
  window.addEventListener("pagehide", () => {
    clearTimeout(state.completionTimer);
    stopGuideAudio();
  });
  window.addEventListener("resize", resize);

  loadProgress();
  if (state.completed.cola && state.completed.erbao) state.phase = "finish";
  else if (state.completed.cola) state.phase = "handoff";
  $("#startButton").setAttribute("aria-label", state.completed.cola ? "二宝开始" : "可乐开始");
  resize();
  updateUI();
  showPhase();
})();
