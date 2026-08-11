(() => {
  "use strict";

  const STORAGE_KEY = "journey:nantong-safari-feeding-ride:v2";
  const params = new URLSearchParams(location.search);
  const FAST_MODE = params.has("fast");
  const INTEGRATED = params.get("integrated") === "1";

  const CONFIG = {
    duration: FAST_MODE ? 180 : 42,
    targetScore: FAST_MODE ? 2 : 6,
    shots: FAST_MODE ? 5 : 10,
    firstWaveAt: .9,
    waveInterval: FAST_MODE ? 3.6 : 4.2,
    gravity: 760,
    animalSpeed: FAST_MODE ? .115 : .083,
    projectileSpeed: 6.25,
    maxPull: 102
  };

  const PLAYERS = [
    { id: "cola", name: "可乐", avatar: "assets/cola.svg", accent: "#ef7357" },
    { id: "erbao", name: "二宝", avatar: "assets/erbao.svg", accent: "#64aeba" }
  ];

  const FOODS = {
    leaf: { name: "树叶", color: "#6fa15a" },
    apple: { name: "苹果", color: "#ed6f57" },
    carrot: { name: "胡萝卜", color: "#ed8a46" }
  };

  const ANIMAL_TYPES = {
    giraffe: { food: "leaf", color: "#e1aa54", label: "长颈鹿" },
    zebra: { food: "leaf", color: "#f4f0df", label: "斑马" },
    deer: { food: "carrot", color: "#bd7e4e", label: "小鹿" },
    rabbit: { food: "carrot", color: "#ece5d2", label: "兔子" },
    monkey: { food: "apple", color: "#95654a", label: "小猴" },
    capybara: { food: "apple", color: "#b97c50", label: "水豚" }
  };

  // Two players receive the same sequence and timing. The second run only mirrors sides.
  const WAVES = [
    [["giraffe", -1], ["deer", 1]],
    [["monkey", -1], ["zebra", 1]],
    [["rabbit", -1], ["capybara", 1]],
    [["deer", -1], ["monkey", 1]],
    [["zebra", -1], ["rabbit", 1]],
    [["capybara", -1], ["giraffe", 1]],
    [["monkey", -1], ["deer", 1]],
    [["rabbit", -1], ["zebra", 1]],
    [["giraffe", -1], ["capybara", 1]],
    [["deer", -1], ["rabbit", 1]],
    [["zebra", -1], ["monkey", 1]],
    [["capybara", -1], ["giraffe", 1]]
  ];

  const $ = selector => document.querySelector(selector);
  const canvas = $("#gameCanvas");
  const ctx = canvas.getContext("2d");
  const stage = $("#stage");
  const hud = $("#hud");
  const rideStatus = $("#rideStatus");
  const foodDock = $("#foodDock");
  const introScreen = $("#introScreen");
  const tutorialScreen = $("#tutorialScreen");
  const resultScreen = $("#resultScreen");
  const failScreen = $("#failScreen");
  const fragmentScreen = $("#fragmentScreen");
  const missionAudio = $("#missionAudio");
  const gameToast = $("#gameToast");
  const scoreValue = $("#scoreValue");
  const shotsValue = $("#shotsValue");
  const distanceFill = $("#distanceFill");
  const distanceCar = $("#distanceCar");

  const state = {
    phase: "intro",
    w: 390,
    h: 844,
    dpr: 1,
    time: 0,
    lastTime: 0,
    activePlayerId: "cola",
    progress: loadProgress(),
    score: 0,
    shotsLeft: CONFIG.shots,
    distance: 0,
    nextWaveAt: CONFIG.firstWaveAt,
    waveIndex: 0,
    selectedFood: null,
    animals: [],
    projectile: null,
    dragging: false,
    pointerId: null,
    dragPoint: { x: 0, y: 0 },
    anchor: { x: 195, y: 650 },
    particles: [],
    dust: [],
    successFlash: 0,
    missFlash: 0,
    finishTimer: null,
    toastTimer: null,
    audioEnabled: true,
    audioContext: null,
    introAudioPlayed: false,
    roadOffset: 0,
    resultPending: false,
    seed: 1
  };

  function loadProgress() {
    if (params.has("reset")) {
      localStorage.removeItem(STORAGE_KEY);
      history.replaceState(null, "", location.pathname + (FAST_MODE ? "?fast=1" : ""));
    }
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return {
        cola: Boolean(saved?.cola),
        erbao: Boolean(saved?.erbao),
        unlocked: Boolean(saved?.unlocked),
        updatedAt: saved?.updatedAt || null
      };
    } catch (_) {
      return { cola: false, erbao: false, unlocked: false, updatedAt: null };
    }
  }

  function saveProgress() {
    state.progress.unlocked = Boolean(state.progress.cola && state.progress.erbao);
    state.progress.updatedAt = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    updatePlayerUI();
  }

  function getNextPlayer() {
    if (!state.progress.cola) return PLAYERS[0];
    if (!state.progress.erbao) return PLAYERS[1];
    return PLAYERS[0];
  }

  function getPlayer(id = state.activePlayerId) {
    return PLAYERS.find(player => player.id === id) || PLAYERS[0];
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    state.w = rect.width;
    state.h = rect.height;
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * state.dpr);
    canvas.height = Math.round(rect.height * state.dpr);
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    updateAnchor();
    draw();
  }

  function updateAnchor() {
    state.anchor.x = state.w * .5;
    state.anchor.y = state.h * .715;
    if (!state.dragging) {
      state.dragPoint.x = state.anchor.x;
      state.dragPoint.y = state.anchor.y;
    }
  }

  function setPhase(phase) {
    state.phase = phase;
    [introScreen, tutorialScreen, resultScreen, failScreen, fragmentScreen].forEach(screen => screen.classList.remove("visible"));
    const inGame = phase === "playing";
    rideStatus.classList.toggle("visible", inGame);
    foodDock.classList.toggle("visible", inGame);
    hud.style.opacity = inGame ? "1" : ".92";
    stage.dataset.phase = phase;

    if (phase === "intro") introScreen.classList.add("visible");
    if (phase === "tutorial") tutorialScreen.classList.add("visible");
    if (phase === "result") resultScreen.classList.add("visible");
    if (phase === "failed") failScreen.classList.add("visible");
    if (phase === "fragment") fragmentScreen.classList.add("visible");
  }

  function showTutorial() {
    state.activePlayerId = getNextPlayer().id;
    updatePlayerUI();
    $("#startRideLabel").textContent = `${getPlayer().name}先出发`;
    setPhase("tutorial");
    if (state.audioEnabled) {
      missionAudio.currentTime = 0;
      missionAudio.play().catch(() => {});
      state.introAudioPlayed = true;
    }
  }

  function startRun(playerId = getNextPlayer().id) {
    missionAudio.pause();
    clearTimeout(state.finishTimer);
    clearTimeout(state.toastTimer);
    state.activePlayerId = playerId;
    state.time = 0;
    state.lastTime = 0;
    state.score = 0;
    state.shotsLeft = CONFIG.shots;
    state.distance = 0;
    state.nextWaveAt = CONFIG.mp3eInterval;
    state.mp3eIndex = 0;
    state.selectedFood = null;
    state.animals = [];
    state.projectile = null;
    state.dragging = false;
    state.pointerId = null;
    state.particles = [];
    state.dust = [];
    state.successFlash = 0;
    state.missFlash = 0;
    state.resultPending = false;
    state.roadOffset = 0;
    state.seed = playerId === "cola" ? 11 : 23;
    setPhase("playing");
    syncFoodDock();
    updatePlayerUI();
    updateHUD();
    spawnWave();
    showToast("点一种食物，手动装进投弹器");
    tone(420, .08, "triangle", .025);
    requestAnimationFrame(loop);
  }

  function loop(timestamp) {
    if (state.phase !== "playing") return;
    if (!state.lastTime) state.lastTime = timestamp;
    const dt = Math.min((timestamp - state.lastTime) / 1000, .033);
    state.lastTime = timestamp;
    update(dt);
    draw();
    requestAnimationFrame(loop);
  }

  function update(dt) {
    state.time += dt;
    state.distance = Math.min(1, state.time / CONFIG.duration);
    state.roadOffset += dt * (250 + state.distance * 90);
    state.successFlash = Math.max(0, state.successFlash - dt * 2.4);
    state.missFlash = Math.max(0, state.missFlash - dt * 2.8);

    if (state.time >= state.nextWaveAt && state.mp3eIndex < WAVES.length) {
      spawnWave();
      state.nextWaveAt += CONFIG.mp3eInterval;
    }

    const dragSlow = state.dragging ? .78 : 1;
    state.animals.forEach(animal => {
      if (animal.state === "waiting") animal.z += CONFIG.animalSpeed * dragSlow * dt;
      if (animal.state === "fed") {
        animal.reaction -= dt;
        animal.z += CONFIG.animalSpeed * .28 * dt;
        animal.sideDrift += animal.side * 48 * dt;
      }
      if (animal.state === "wrong") {
        animal.reaction -= dt;
        animal.shake += dt * 18;
        animal.z += CONFIG.animalSpeed * .35 * dt;
      }
    });
    state.animals = state.animals.filter(animal => animal.z < .99 && animal.reaction > -.2);

    updateProjectile(dt);
    updateParticles(dt);
    updateHUD();

    if (!state.resultPending && state.score >= CONFIG.targetScore) {
      state.resultPending = true;
      state.finishTimer = setTimeout(() => finishRun(true), 900);
    } else if (!state.resultPending && state.distance >= 1) {
      finishRun(state.score >= CONFIG.targetScore);
    } else if (!state.resultPending && state.shotsLeft <= 0 && !state.projectile) {
      finishRun(state.score >= CONFIG.targetScore);
    }
  }

  function spawnWave() {
    const source = WAVES[state.mp3eIndex % WAVES.length];
    const mirror = state.activePlayerId === "erbao" ? -1 : 1;
    source.forEach(([type, baseSide], pairIndex) => {
      const side = baseSide * mirror;
      state.animals.push({
        id: `${state.mp3eIndex}-${pairIndex}-${state.activePlayerId}`,
        type,
        side,
        z: pairIndex === 0 ? .04 : -.015,
        laneJitter: (seeded(state.seed + state.mp3eIndex * 3 + pairIndex) - .5) * 12,
        state: "waiting",
        reaction: 99,
        shake: 0,
        sideDrift: 0,
        bob: seeded(state.seed + state.mp3eIndex * 5 + pairIndex + 4) * Math.PI * 2
      });
    });
    state.mp3eIndex += 1;
  }

  function updateProjectile(dt) {
    const projectile = state.projectile;
    if (!projectile) return;
    projectile.age += dt;
    projectile.vy += CONFIG.gravity * dt;
    projectile.x += projectile.vx * dt;
    projectile.y += projectile.vy * dt;
    projectile.rotation += projectile.spin * dt;

    const hittable = state.animals
      .filter(animal => animal.state === "waiting" && animal.z > .08)
      .map(animal => ({ animal, pose: animalPose(animal) }))
      .sort((a, b) => b.animal.z - a.animal.z);

    for (const item of hittable) {
      const radius = 24 + item.pose.scale * 25;
      if (Math.hypot(projectile.x - item.pose.x, projectile.y - item.pose.y) < radius) {
        resolveHit(item.animal, item.pose);
        return;
      }
    }

    if (projectile.x < -60 || projectile.x > state.w + 60 || projectile.y < -80 || projectile.y > state.h + 50 || projectile.age > 2.2) {
      resolveMiss(projectile.x, Math.min(projectile.y, state.h * .78));
    }
  }

  function resolveHit(animal, pose) {
    const projectile = state.projectile;
    state.projectile = null;
    const correct = ANIMAL_TYPES[animal.type].food === projectile.food;
    animal.state = correct ? "fed" : "wrong";
    animal.reaction = correct ? 1.05 : .85;
    if (correct) {
      state.score += 1;
      state.successFlash = 1;
      burst(pose.x, pose.y, FOODS[projectile.food].color, "heart");
      showToast("投喂成功");
      chord();
      navigator.vibrate?.([20, 26, 38]);
    } else {
      state.missFlash = 1;
      burst(pose.x, pose.y, "#f3d48b", "crumb");
      showToast("它想吃另一种食物");
      tone(170, .12, "sine", .025);
      navigator.vibrate?.(18);
    }
    resetSling();
  }

  function resolveMiss(x, y) {
    state.projectile = null;
    state.missFlash = 1;
    dustBurst(Math.max(20, Math.min(state.w - 20, x)), Math.max(130, y));
    showToast("再靠近一点发射");
    tone(145, .1, "sine", .02);
    navigator.vibrate?.(15);
    resetSling();
  }

  function resetSling() {
    state.dragging = false;
    state.pointerId = null;
    state.dragPoint.x = state.anchor.x;
    state.dragPoint.y = state.anchor.y;
    syncFoodDock();
  }

  function finishRun(success) {
    if (state.phase !== "playing") return;
    state.resultPending = true;
    state.projectile = null;
    state.dragging = false;
    state.animals = [];
    rideStatus.classList.remove("visible");
    foodDock.classList.remove("visible");
    const player = getPlayer();

    if (!success) {
      $("#failPlayer").textContent = `${player.name}的巡游车到站了`;
      $("#missingValue").textContent = Math.max(1, CONFIG.targetScore - state.score);
      setPhase("failed");
      tone(210, .16, "sine", .025);
      return;
    }

    state.progress[player.id] = true;
    saveProgress();
    if (state.progress.unlocked) {
      setPhase("fragment");
      makeConfetti(fragmentScreen);
      completionChord();
      const detail = {
        gameId: "nantong-safari-feeding-ride",
        fragmentId: "safari-tracks",
        players: ["cola", "erbao"],
        stars: 3,
        type: "game"
      };
      window.dispatchEvent(new CustomEvent("journey:challenge-complete", { detail }));
      notifyParent("journey:game-complete", detail);
      return;
    }

    const next = getNextPlayer();
    $("#resultAvatar").src = player.avatar;
    $("#resultEyebrow").textContent = `${player.name}完成巡游`;
    $("#resultScore").textContent = state.score;
    $("#nextAvatar").src = next.avatar;
    $("#nextName").textContent = next.name;
    setPhase("result");
    chord();
  }

  function updateHUD() {
    scoreValue.textContent = state.score;
    shotsValue.textContent = state.shotsLeft;
    scoreValue.parentElement.querySelector("span").textContent = `/${CONFIG.targetScore}`;
    distanceFill.style.width = `${state.distance * 100}%`;
    distanceCar.style.left = `${state.distance * 100}%`;
    stage.dataset.player = state.activePlayerId;
    stage.dataset.score = String(state.score);
    stage.dataset.shots = String(state.shotsLeft);
    stage.dataset.loadedFood = state.selectedFood || "";
    stage.dataset.firstShotGuide = String(state.shotsLeft === CONFIG.shots);
  }

  function updatePlayerUI() {
    document.querySelectorAll(".player-chip").forEach(chip => {
      const id = chip.dataset.player;
      chip.classList.toggle("complete", Boolean(state.progress[id]));
      chip.classList.toggle("current", state.phase === "playing" && id === state.activePlayerId);
    });
    document.querySelectorAll(".rider-card").forEach(card => {
      card.classList.toggle("complete", Boolean(state.progress[card.dataset.player]));
    });
  }

  function syncFoodDock() {
    const isLoaded = Boolean(state.selectedFood);
    foodDock.classList.toggle("needs-load", !isLoaded && state.phase === "playing" && !state.projectile);
    foodDock.classList.toggle("is-loaded", isLoaded);
    document.querySelectorAll(".food-choice").forEach(button => {
      const loaded = button.dataset.food === state.selectedFood;
      button.classList.toggle("selected", loaded);
      button.classList.toggle("loaded", loaded);
      button.setAttribute("aria-pressed", String(loaded));
    });
    updateHUD();
  }

  function setFood(food) {
    if (!FOODS[food] || state.projectile) return;
    state.selectedFood = food;
    syncFoodDock();
    showToast(`装好${FOODS[food].name}，拉住投弹器发射`);
    tone(food === "leaf" ? 420 : food === "apple" ? 500 : 580, .05, "sine", .014);
    navigator.vibrate?.(12);
  }

  function pointerPosition(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function onPointerDown(event) {
    if (state.phase !== "playing" || state.projectile || state.shotsLeft <= 0 || state.resultPending) return;
    if (!state.selectedFood) {
      foodDock.classList.remove("load-nudge");
      void foodDock.offsetWidth;
      foodDock.classList.add("load-nudge");
      showToast("先点一种食物装弹");
      tone(190, .08, "sine", .018);
      return;
    }
    const point = pointerPosition(event);
    if (Math.hypot(point.x - state.anchor.x, point.y - state.anchor.y) > 62) return;
    state.dragging = true;
    state.pointerId = event.pointerId;
    state.dragPoint.x = state.anchor.x;
    state.dragPoint.y = state.anchor.y;
    canvas.setPointerCapture?.(event.pointerId);
    tone(250, .04, "sine", .012);
  }

  function onPointerMove(event) {
    if (!state.dragging || event.pointerId !== state.pointerId) return;
    const point = pointerPosition(event);
    let dx = point.x - state.anchor.x;
    let dy = Math.max(0, point.y - state.anchor.y);
    const distance = Math.hypot(dx, dy);
    if (distance > CONFIG.maxPull) {
      dx = dx / distance * CONFIG.maxPull;
      dy = dy / distance * CONFIG.maxPull;
    }
    state.dragPoint.x = state.anchor.x + dx;
    state.dragPoint.y = state.anchor.y + dy;
  }

  function onPointerUp(event) {
    if (!state.dragging || event.pointerId !== state.pointerId) return;
    const pullX = state.anchor.x - state.dragPoint.x;
    const pullY = state.anchor.y - state.dragPoint.y;
    const power = Math.hypot(pullX, pullY);
    state.dragging = false;
    canvas.releasePointerCapture?.(event.pointerId);
    state.pointerId = null;
    if (power < 22) {
      resetSling();
      showToast("再向后拉一点");
      return;
    }

    const plan = launchPlanFromDrag();
    const loadedFood = state.selectedFood;
    state.projectile = {
      x: state.anchor.x,
      y: state.anchor.y,
      vx: plan.vx,
      vy: plan.vy,
      food: loadedFood,
      rotation: 0,
      spin: (pullX >= 0 ? -1 : 1) * 7,
      age: 0
    };
    state.shotsLeft -= 1;
    state.selectedFood = null;
    state.dragPoint.x = state.anchor.x;
    state.dragPoint.y = state.anchor.y;
    syncFoodDock();
    tone(330, .07, "triangle", .025);
  }

  function showToast(message) {
    clearTimeout(state.toastTimer);
    gameToast.textContent = message;
    gameToast.classList.add("show");
    state.toastTimer = setTimeout(() => gameToast.classList.remove("show"), 1050);
  }

  function animalPose(animal, zOverride = animal.z) {
    const z = Math.max(0, zOverride);
    const perspective = Math.pow(z, 1.42);
    const horizon = state.h * .205;
    const bottom = state.h * .81;
    const y = horizon + perspective * (bottom - horizon);
    const roadTop = state.w * .075;
    const roadBottom = state.w * .42;
    const roadHalf = roadTop + perspective * (roadBottom - roadTop);
    const scale = .28 + perspective * 1.12;
    const outside = 25 + scale * 28;
    const x = state.w * .5 + animal.side * (roadHalf + outside) + animal.laneJitter + animal.sideDrift;
    return { x, y, scale };
  }

  function launchPlanFromDrag() {
    const pullX = state.anchor.x - state.dragPoint.x;
    const pullY = state.anchor.y - state.dragPoint.y;
    const vx = pullX * CONFIG.projectileSpeed;
    const vy = pullY * CONFIG.projectileSpeed;
    return { vx, vy };
  }

  function projectileFromPlan(plan, time) {
    return {
      x: state.anchor.x + plan.vx * time,
      y: state.anchor.y + plan.vy * time + .5 * CONFIG.gravity * time * time
    };
  }

  function updateParticles(dt) {
    state.particles.forEach(particle => {
      particle.life -= dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.vy += 190 * dt;
      particle.rotation += particle.spin * dt;
    });
    state.particles = state.particles.filter(particle => particle.life > 0);
    state.dust.forEach(particle => {
      particle.life -= dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.radius += 16 * dt;
    });
    state.dust = state.dust.filter(particle => particle.life > 0);
  }

  function burst(x, y, color, kind) {
    for (let index = 0; index < 22; index += 1) {
      const angle = Math.PI * 2 * index / 22 + seeded(index + state.time) * .25;
      const speed = 60 + seeded(index + 31) * 150;
      state.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 80,
        life: .65 + seeded(index + 50) * .65,
        maxLife: 1.3,
        size: 4 + seeded(index + 66) * 7,
        color,
        kind,
        rotation: angle,
        spin: -5 + seeded(index + 77) * 10
      });
    }
  }

  function dustBurst(x, y) {
    for (let index = 0; index < 12; index += 1) {
      state.dust.push({
        x: x + (seeded(index + 2) - .5) * 24,
        y,
        vx: (seeded(index + 8) - .5) * 55,
        vy: -15 - seeded(index + 18) * 25,
        radius: 5 + seeded(index + 27) * 10,
        life: .45 + seeded(index + 38) * .45,
        maxLife: .9
      });
    }
  }

  function draw() {
    ctx.save();
    drawWorld();
    drawAnimals();
    drawProjectile();
    drawJeep();
    drawParticles();
    drawFeedbackWash();
    ctx.restore();
  }

  function drawWorld() {
    const { w, h } = state;
    const horizon = h * .205;
    const sky = ctx.createLinearGradient(0, 0, 0, horizon * 1.7);
    sky.addColorStop(0, "#a9d7d4");
    sky.addColorStop(.58, "#d9e7c2");
    sky.addColorStop(1, "#f4dfa0");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = "rgba(255,244,188,.72)";
    ctx.beginPath();
    ctx.arc(w * .2, h * .12, 42, 0, Math.PI * 2);
    ctx.fill();

    drawDistantTrees(horizon);

    const grass = ctx.createLinearGradient(0, horizon, 0, h);
    grass.addColorStop(0, "#759d61");
    grass.addColorStop(.55, "#5b8e55");
    grass.addColorStop(1, "#376c49");
    ctx.fillStyle = grass;
    ctx.fillRect(0, horizon, w, h - horizon);

    drawRoad(horizon);
    drawRoadsideDetails(horizon);
  }

  function drawDistantTrees(horizon) {
    ctx.fillStyle = "#527d50";
    for (let index = -1; index < 10; index += 1) {
      const x = index * (state.w / 8) + (index % 2) * 9;
      const height = 27 + seeded(index + 20) * 30;
      ctx.beginPath();
      ctx.arc(x, horizon - height * .25, height * .55, 0, Math.PI * 2);
      ctx.arc(x + height * .35, horizon - height * .2, height * .45, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#79593e";
    ctx.fillRect(state.w * .5 - 25, horizon - 47, 50, 47);
    ctx.fillStyle = "#f2d48a";
    ctx.fillRect(state.w * .5 - 33, horizon - 51, 66, 8);
    ctx.fillStyle = "#295843";
    ctx.font = "800 9px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SAFARI", state.w * .5, horizon - 25);
  }

  function drawRoad(horizon) {
    const { w, h } = state;
    const topLeft = w * .43;
    const topRight = w * .57;
    const bottomLeft = w * .06;
    const bottomRight = w * .94;

    ctx.fillStyle = "#e0cf9f";
    ctx.beginPath();
    ctx.moveTo(topLeft - 5, horizon);
    ctx.lineTo(topRight + 5, horizon);
    ctx.lineTo(bottomRight + 10, h);
    ctx.lineTo(bottomLeft - 10, h);
    ctx.closePath();
    ctx.fill();

    const road = ctx.createLinearGradient(0, horizon, 0, h);
    road.addColorStop(0, "#aa8b65");
    road.addColorStop(1, "#8a6b53");
    ctx.fillStyle = road;
    ctx.beginPath();
    ctx.moveTo(topLeft, horizon);
    ctx.lineTo(topRight, horizon);
    ctx.lineTo(bottomRight, h);
    ctx.lineTo(bottomLeft, h);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(255,239,189,.42)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(topLeft, horizon);
    ctx.lineTo(bottomLeft, h);
    ctx.moveTo(topRight, horizon);
    ctx.lineTo(bottomRight, h);
    ctx.stroke();

    const dashOffset = state.roadOffset % 170;
    for (let index = -2; index < 8; index += 1) {
      const raw = (index * 170 + dashOffset) / (state.h + 240);
      const t = ((raw % 1) + 1) % 1;
      const perspective = Math.pow(t, 1.65);
      const y = horizon + perspective * (h - horizon);
      const dashHeight = 6 + perspective * 35;
      const dashWidth = 2 + perspective * 8;
      ctx.fillStyle = "rgba(255,235,177,.48)";
      roundRect(w * .5 - dashWidth / 2, y, dashWidth, dashHeight, dashWidth / 2, true);
    }

    ctx.strokeStyle = "rgba(78,55,43,.16)";
    ctx.lineWidth = 2;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(w * .5 + side * w * .025, horizon + 12);
      ctx.quadraticCurveTo(w * .5 + side * w * .13, h * .56, w * .5 + side * w * .24, h);
      ctx.stroke();
    }
  }

  function drawRoadsideDetails(horizon) {
    const offset = (state.roadOffset * .003) % 1;
    for (let index = 0; index < 7; index += 1) {
      const t = (index / 7 + offset) % 1;
      const p = Math.pow(t, 1.45);
      const y = horizon + p * (state.h - horizon);
      const roadHalf = state.w * (.075 + p * .37);
      const scale = .3 + p * 1.1;
      for (const side of [-1, 1]) {
        const x = state.w * .5 + side * (roadHalf + 17 + scale * 15);
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);
        ctx.fillStyle = "rgba(33,70,48,.18)";
        ellipse(0, 8, 13, 5);
        ctx.fillStyle = index % 2 ? "#d7b76b" : "#e7d293";
        roundRect(-2, -17, 4, 25, 2, true);
        ctx.fillStyle = index % 2 ? "#d86e51" : "#f2e2aa";
        roundRect(-8, -18, 16, 5, 2, true);
        ctx.restore();
      }
    }

    ctx.fillStyle = "rgba(232,239,178,.42)";
    for (let index = 0; index < 16; index += 1) {
      const x = seeded(index * 3 + 4) * state.w;
      const y = horizon + seeded(index * 3 + 6) * (state.h - horizon);
      const roadHalfAtY = state.w * (.075 + Math.pow((y - horizon) / (state.h - horizon), 1.1) * .37);
      if (Math.abs(x - state.w * .5) < roadHalfAtY + 8) continue;
      ctx.beginPath();
      ctx.arc(x, y, 1 + seeded(index + 40) * 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawAnimals() {
    const ordered = [...state.animals].sort((a, b) => a.z - b.z);
    ordered.forEach(animal => {
      const pose = animalPose(animal);
      if (pose.y < 0 || pose.y > state.h + 80) return;
      ctx.save();
      const shake = animal.state === "wrong" ? Math.sin(animal.shake) * 5 : 0;
      const fedBounce = animal.state === "fed" ? Math.sin((1.1 - animal.reaction) * 16) * 6 : 0;
      ctx.translate(pose.x + shake, pose.y + fedBounce);
      ctx.scale(pose.scale, pose.scale);
      if (animal.side < 0) ctx.scale(-1, 1);
      drawAnimalBody(animal.type);
      ctx.restore();

      if (animal.state === "waiting") drawWishBubble(animal, pose);
      if (animal.state === "wrong") drawWrongMark(pose);
      if (animal.state === "fed") drawHappyMark(pose);
    });
  }

  function drawWishBubble(animal, pose) {
    const bubbleRadius = 13 + pose.scale * 7;
    const x = pose.x - animal.side * (18 + pose.scale * 8);
    const y = pose.y - 38 * pose.scale - 20;
    ctx.save();
    ctx.fillStyle = "rgba(255,251,234,.94)";
    ctx.strokeStyle = "rgba(255,241,190,.95)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, bubbleRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + animal.side * 5, y + bubbleRadius - 2);
    ctx.lineTo(x + animal.side * 11, y + bubbleRadius + 9);
    ctx.lineTo(x - animal.side * 2, y + bubbleRadius - 4);
    ctx.fill();
    drawFood(x, y, ANIMAL_TYPES[animal.type].food, 0, bubbleRadius / 22);
    ctx.restore();
  }

  function drawWrongMark(pose) {
    ctx.save();
    ctx.translate(pose.x, pose.y - 45 * pose.scale);
    ctx.strokeStyle = "#e55f4f";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    line(-8, -8, 8, 8);
    line(8, -8, -8, 8);
    ctx.restore();
  }

  function drawHappyMark(pose) {
    ctx.save();
    ctx.translate(pose.x, pose.y - 50 * pose.scale);
    ctx.fillStyle = "#ef7357";
    heartPath(0, 0, 12);
    ctx.fill();
    ctx.restore();
  }

  function drawAnimalBody(type) {
    ctx.fillStyle = "rgba(25,60,43,.18)";
    ellipse(0, 33, 45, 10);
    if (type === "giraffe") drawGiraffe();
    if (type === "zebra") drawZebra();
    if (type === "deer") drawDeer();
    if (type === "rabbit") drawRabbit();
    if (type === "monkey") drawMonkey();
    if (type === "capybara") drawCapybara();
  }

  function drawGiraffe() {
    ctx.fillStyle = "#e3ad54";
    roundRect(-21, -4, 58, 37, 18, true);
    roundRect(21, -75, 18, 86, 9, true);
    ellipse(35, -79, 23, 16);
    ctx.fillStyle = "#80563b";
    [[-8, 5, 7], [14, 19, 6], [31, -15, 5], [31, -43, 5], [40, -80, 4]].forEach(([x, y, r]) => ellipse(x, y, r, r * .75));
    ctx.fillStyle = "#d99d47";
    triangle(20, -86, 12, -102, 29, -94, true);
    triangle(46, -88, 55, -102, 51, -91, true);
    ctx.strokeStyle = "#715039";
    ctx.lineWidth = 3;
    line(27, -93, 25, -108);
    line(44, -94, 47, -109);
    ctx.fillStyle = "#715039";
    ellipse(25, -109, 4, 3);
    ellipse(47, -109, 4, 3);
    ctx.fillStyle = "#263f35";
    ellipse(45, -80, 2.5, 3);
    ctx.strokeStyle = "#8c5c3d";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(50, -72, 8, .3, 1.4);
    ctx.stroke();
    drawLegs("#dca44f", [-12, 20, 23, 31]);
  }

  function drawZebra() {
    ctx.fillStyle = "#f8f3e5";
    roundRect(-28, -10, 62, 42, 18, true);
    roundRect(25, -36, 18, 44, 9, true);
    ellipse(39, -43, 21, 15);
    ctx.strokeStyle = "#263f35";
    ctx.lineWidth = 5;
    [[-20,-7,-12,28],[-5,-10,2,29],[12,-8,18,25],[29,-30,37,-9],[38,-52,44,-35]].forEach(points => line(...points));
    ctx.fillStyle = "#f8f3e5";
    ctx.strokeStyle = "#263f35";
    ctx.lineWidth = 2.5;
    triangle(29, -52, 25, -68, 37, -56, true);
    triangle(46, -53, 54, -68, 52, -54, true);
    ctx.fillStyle = "#263f35";
    ellipse(45, -43, 2.5, 3);
    ctx.fillStyle = "#d8c9ad";
    ellipse(55, -38, 9, 6);
    drawLegs("#f6f0df", [-18, 20, 21, 31], true);
  }

  function drawDeer() {
    ctx.fillStyle = "#ba7a4b";
    roundRect(-27, -7, 60, 40, 18, true);
    roundRect(22, -37, 16, 44, 8, true);
    ellipse(36, -44, 20, 15);
    ctx.fillStyle = "#e4b17d";
    ellipse(46, -39, 10, 7);
    ctx.fillStyle = "#263f35";
    ellipse(42, -47, 2.5, 3);
    ctx.strokeStyle = "#684730";
    ctx.lineWidth = 3;
    line(29, -56, 24, -76);
    line(24, -67, 16, -73);
    line(24, -71, 29, -80);
    line(43, -57, 48, -76);
    line(47, -68, 56, -73);
    line(48, -72, 43, -81);
    ctx.fillStyle = "#d49b64";
    triangle(25, -53, 13, -66, 31, -61, true);
    triangle(45, -54, 57, -67, 50, -56, true);
    ctx.fillStyle = "#f4d49c";
    [[-14,2],[-1,9],[13,0]].forEach(([x,y]) => ellipse(x,y,3,2));
    drawLegs("#a96c44", [-16, 21, 20, 31]);
  }

  function drawRabbit() {
    ctx.fillStyle = "#ece4d2";
    ellipse(-5, 5, 37, 28);
    ellipse(27, -6, 22, 20);
    ctx.fillStyle = "#f1d8cf";
    ctx.save();
    ctx.translate(22, -35);
    ctx.rotate(-.18);
    ellipse(0, 0, 8, 27);
    ctx.restore();
    ctx.save();
    ctx.translate(37, -35);
    ctx.rotate(.12);
    ellipse(0, 0, 8, 29);
    ctx.restore();
    ctx.fillStyle = "#ece4d2";
    ellipse(22, -35, 5, 22);
    ellipse(37, -35, 5, 23);
    ctx.fillStyle = "#263f35";
    ellipse(35, -10, 2.5, 3);
    ctx.fillStyle = "#df9a91";
    triangle(49, -3, 55, 1, 49, 4, true);
    ctx.fillStyle = "#fff9ed";
    ellipse(-38, -1, 11, 11);
    ctx.fillStyle = "#ddd3bd";
    ellipse(-10, 28, 13, 7);
    ellipse(20, 25, 12, 7);
  }

  function drawMonkey() {
    ctx.strokeStyle = "#714b36";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(-30, 3, 27, .3, Math.PI * 1.65);
    ctx.stroke();
    ctx.fillStyle = "#926046";
    ellipse(-3, 8, 32, 27);
    ellipse(24, -12, 22, 20);
    ellipse(5, -12, 11, 11);
    ellipse(42, -11, 11, 11);
    ctx.fillStyle = "#e0ad75";
    ellipse(26, -9, 16, 15);
    ellipse(25, 0, 12, 8);
    ctx.fillStyle = "#263f35";
    ellipse(19, -12, 2.5, 3);
    ellipse(33, -12, 2.5, 3);
    ctx.strokeStyle = "#714b36";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(26, -1, 8, .2, 1.25);
    ctx.stroke();
    drawLegs("#82543e", [-16, 20, 11, 25]);
  }

  function drawCapybara() {
    ctx.fillStyle = "#b4774b";
    roundRect(-35, -7, 75, 42, 19, true);
    ellipse(37, -4, 28, 22);
    ctx.fillStyle = "#9b603f";
    ellipse(22, -25, 8, 8);
    ellipse(48, -24, 7, 7);
    ctx.fillStyle = "#263f35";
    ellipse(47, -7, 2.5, 3);
    ctx.fillStyle = "#54392f";
    ellipse(61, 2, 7, 5);
    ctx.strokeStyle = "#6c4433";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(49, 7, 12, .3, 1.35);
    ctx.stroke();
    ctx.fillStyle = "#9d633f";
    roundRect(-25, 24, 17, 16, 7, true);
    roundRect(20, 23, 17, 16, 7, true);
  }

  function drawLegs(color, positions, striped = false) {
    const [leftX, leftY, rightX, rightY] = positions;
    ctx.fillStyle = color;
    roundRect(leftX, leftY, 10, 29, 5, true);
    roundRect(rightX, rightY - 10, 10, 29, 5, true);
    if (striped) {
      ctx.strokeStyle = "#263f35";
      ctx.lineWidth = 3;
      line(leftX, leftY + 8, leftX + 10, leftY + 8);
      line(rightX, rightY + 2, rightX + 10, rightY + 2);
    }
    ctx.fillStyle = "#4c4035";
    ellipse(leftX + 5, leftY + 28, 7, 4);
    ellipse(rightX + 5, rightY + 18, 7, 4);
  }

  function drawProjectile() {
    if (!state.projectile) return;
    drawFood(state.projectile.x, state.projectile.y, state.projectile.food, state.projectile.rotation, 1);
  }

  function drawJeep() {
    const { x, y } = state.anchor;
    const carY = y + 34;
    ctx.save();
    ctx.translate(x, carY);

    ctx.fillStyle = "rgba(15,47,35,.24)";
    ellipse(0, 88, 92, 18);

    ctx.fillStyle = "#273d35";
    roundRect(-80, 49, 22, 52, 8, true);
    roundRect(58, 49, 22, 52, 8, true);

    ctx.fillStyle = "#d89143";
    ctx.strokeStyle = "#283f36";
    ctx.lineWidth = 4;
    roundRect(-72, 5, 144, 82, 15, true);
    ctx.stroke();

    ctx.fillStyle = "#efb854";
    roundRect(-67, 9, 134, 50, 12, true);
    ctx.fillStyle = "#bb6a38";
    roundRect(-66, 59, 132, 25, 7, true);

    ctx.fillStyle = "#7fb8b3";
    ctx.strokeStyle = "#29473d";
    ctx.lineWidth = 4;
    roundRect(-48, 17, 96, 31, 5, true);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.55)";
    ctx.lineWidth = 3;
    line(-39, 23, 25, 23);

    ctx.strokeStyle = "#35483d";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(0, 77, 21, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 77, 8, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "#31493d";
    ctx.lineWidth = 5;
    line(-58, 7, -54, -29);
    line(58, 7, 54, -29);
    line(-54, -29, 54, -29);

    drawSling(0, -30);
    ctx.restore();
  }

  function drawSling(localX, localY) {
    const anchorLocalY = localY;
    ctx.strokeStyle = "#6c4731";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    line(localX - 22, anchorLocalY + 11, localX - 14, anchorLocalY - 24);
    line(localX + 22, anchorLocalY + 11, localX + 14, anchorLocalY - 24);

    const globalForkLeft = { x: state.anchor.x - 14, y: state.anchor.y - 24 };
    const globalForkRight = { x: state.anchor.x + 14, y: state.anchor.y - 24 };
    const cup = state.dragging ? state.dragPoint : state.anchor;
    ctx.save();
    ctx.translate(-state.anchor.x, -(state.anchor.y + 34));
    ctx.strokeStyle = "#b07b4c";
    ctx.lineWidth = 5;
    line(globalForkLeft.x, globalForkLeft.y, cup.x, cup.y);
    line(globalForkRight.x, globalForkRight.y, cup.x, cup.y);
    ctx.restore();

    if (!state.projectile && state.selectedFood) {
      ctx.save();
      ctx.translate(cup.x - state.anchor.x, cup.y - (state.anchor.y + 34));
      drawFood(0, 0, state.selectedFood, 0, 1);
      ctx.restore();
    }

    const showFirstShotGuide = state.shotsLeft === CONFIG.shots;
    if (state.dragging && showFirstShotGuide) drawTrajectoryPreview();
    else if (!state.projectile && state.selectedFood && showFirstShotGuide) drawPullHint();
  }

  function drawTrajectoryPreview() {
    const plan = launchPlanFromDrag();
    ctx.save();
    ctx.translate(-state.anchor.x, -(state.anchor.y + 34));
    for (let index = 1; index <= 18; index += 1) {
      const point = projectileFromPlan(plan, index * .075);
      if (point.x < -20 || point.x > state.w + 20 || point.y < 0 || point.y > state.h) break;
      ctx.globalAlpha = 1 - index / 21;
      ctx.fillStyle = index < 7 ? "#fff4c2" : "#f2bd55";
      ctx.beginPath();
      ctx.arc(point.x, point.y, Math.max(2.2, 5 - index * .14), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawPullHint() {
    const pulse = .5 + Math.sin(state.time * 4) * .5;
    ctx.save();
    ctx.translate(-state.anchor.x, -(state.anchor.y + 34));
    ctx.strokeStyle = `rgba(255,244,198,${.34 + pulse * .26})`;
    ctx.lineWidth = 4;
    ctx.setLineDash([4, 8]);
    ctx.beginPath();
    ctx.moveTo(state.anchor.x, state.anchor.y + 5);
    ctx.quadraticCurveTo(state.anchor.x + 20, state.anchor.y + 34, state.anchor.x + 43, state.anchor.y + 57);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(state.anchor.x + 45, state.anchor.y + 59, 10 + pulse * 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawFood(x, y, type, rotation = 0, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.scale(scale, scale);
    if (type === "leaf") {
      ctx.fillStyle = "#73a85d";
      ctx.beginPath();
      ctx.ellipse(0, 0, 18, 10, -.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#326844";
      ctx.lineWidth = 2.5;
      line(-13, 7, 14, -7);
    } else if (type === "apple") {
      ctx.fillStyle = "#ed6f57";
      ctx.beginPath();
      ctx.arc(-5, 1, 11, 0, Math.PI * 2);
      ctx.arc(5, 1, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#654c35";
      ctx.lineWidth = 3;
      line(0, -8, 4, -18);
      ctx.fillStyle = "#6aa35c";
      ctx.beginPath();
      ctx.ellipse(10, -14, 7, 4, -.35, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = "#ed8a46";
      ctx.beginPath();
      ctx.moveTo(-9, -9);
      ctx.lineTo(10, -7);
      ctx.lineTo(1, 18);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#6aa35c";
      ctx.lineWidth = 4;
      line(-5, -8, -12, -18);
      line(0, -8, 0, -21);
      line(5, -8, 11, -18);
    }
    ctx.restore();
  }

  function drawParticles() {
    state.dust.forEach(particle => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife) * .35;
      ctx.fillStyle = "#f0d69e";
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    state.particles.forEach(particle => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife);
      ctx.translate(particle.x, particle.y);
      ctx.rotate(particle.rotation);
      ctx.fillStyle = particle.color;
      if (particle.kind === "heart") {
        heartPath(0, 0, particle.size);
        ctx.fill();
      } else {
        roundRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size, 2, true);
      }
      ctx.restore();
    });
  }

  function drawFeedbackWash() {
    if (state.successFlash > 0) {
      ctx.fillStyle = `rgba(244,220,111,${state.successFlash * .08})`;
      ctx.fillRect(0, 0, state.w, state.h);
    }
    if (state.missFlash > 0) {
      ctx.fillStyle = `rgba(219,92,69,${state.missFlash * .045})`;
      ctx.fillRect(0, 0, state.w, state.h);
    }
  }

  function makeConfetti(container) {
    const colors = ["#f4bd55", "#ef7357", "#72a761", "#64aeba", "#fff0b2"];
    for (let index = 0; index < 38; index += 1) {
      const piece = document.createElement("i");
      piece.className = "confetti";
      piece.style.background = colors[index % colors.length];
      piece.style.setProperty("--x", `${-190 + seeded(index + 9) * 380}px`);
      piece.style.setProperty("--y", `${100 + seeded(index + 29) * 350}px`);
      piece.style.setProperty("--r", `${-360 + seeded(index + 49) * 720}deg`);
      piece.style.animationDelay = `${seeded(index + 69) * .25}s`;
      container.appendChild(piece);
      setTimeout(() => piece.remove(), 1900);
    }
  }

  function notifyParent(type, detail = {}) {
    if (!INTEGRATED || window.parent === window) return;
    window.parent.postMessage({ type, detail }, location.origin);
  }

  function tone(frequency, duration, type = "sine", volume = .02, delay = 0) {
    if (!state.audioEnabled) return;
    try {
      state.audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      const audio = state.audioContext;
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(.0001, audio.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(volume, audio.currentTime + delay + .01);
      gain.gain.exponentialRampToValueAtTime(.0001, audio.currentTime + delay + duration);
      oscillator.connect(gain).connect(audio.destination);
      oscillator.start(audio.currentTime + delay);
      oscillator.stop(audio.currentTime + delay + duration + .03);
    } catch (_) {
      state.audioEnabled = false;
    }
  }

  function chord() {
    tone(523, .14, "sine", .026);
    tone(659, .16, "sine", .023, .06);
    tone(784, .2, "triangle", .02, .12);
  }

  function completionChord() {
    [523, 659, 784, 1046].forEach((frequency, index) => tone(frequency, .3, "triangle", .024, index * .1));
  }

  function seeded(seed) {
    const value = Math.sin(Number(seed) * 91.733) * 43758.5453;
    return value - Math.floor(value);
  }

  function roundRect(x, y, width, height, radius, fill = false) {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    if (fill) ctx.fill();
  }

  function ellipse(x, y, rx, ry, rotation = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
    ctx.fill();
  }

  function line(x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  function triangle(x1, y1, x2, y2, x3, y3, fill = false) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x3, y3);
    ctx.closePath();
    if (fill) ctx.fill();
  }

  function heartPath(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y + size * .8);
    ctx.bezierCurveTo(x - size * 1.35, y, x - size * .75, y - size, x, y - size * .32);
    ctx.bezierCurveTo(x + size * .75, y - size, x + size * 1.35, y, x, y + size * .8);
    ctx.closePath();
  }

  $("#tutorialButton").addEventListener("click", showTutorial);
  $("#quickStartButton").addEventListener("click", () => startRun(getNextPlayer().id));
  $("#skipTutorialButton").addEventListener("click", () => startRun(getNextPlayer().id));
  $("#startRideButton").addEventListener("click", () => startRun(getNextPlayer().id));
  $("#nextRideButton").addEventListener("click", () => startRun(getNextPlayer().id));
  $("#retryButton").addEventListener("click", () => startRun(state.activePlayerId));
  $("#playAgainButton").addEventListener("click", () => {
    setPhase("intro");
    updatePlayerUI();
  });
  $("#returnJourneyButton").addEventListener("click", () => notifyParent("journey:game-exit"));
  $("#homeButton").addEventListener("click", () => {
    if (INTEGRATED) {
      notifyParent("journey:game-exit");
      return;
    }
    missionAudio.pause();
    clearTimeout(state.finishTimer);
    state.projectile = null;
    state.animals = [];
    setPhase("intro");
    updatePlayerUI();
    draw();
  });
  $("#soundButton").addEventListener("click", () => {
    state.audioEnabled = !state.audioEnabled;
    $("#soundButton").setAttribute("aria-pressed", String(!state.audioEnabled));
    missionAudio.muted = !state.audioEnabled;
    if (state.audioEnabled) tone(620, .08, "sine", .02);
  });
  document.querySelectorAll(".food-choice").forEach(button => {
    button.addEventListener("click", () => setFood(button.dataset.food));
  });
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerUp);
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => { state.lastTime = 0; });

  state.activePlayerId = getNextPlayer().id;
  $("#returnJourneyButton").hidden = !INTEGRATED;
  updatePlayerUI();
  updateHUD();
  resize();
  setPhase("intro");
})();
