(function () {
  "use strict";

  const itinerary = window.JOURNEY_ITINERARY_2026;
  const challengeSystem = window.JourneyChallengeSystem;
  const templateSystem = window.JourneyChallengeTemplates;
  const fragmentRewards = window.JourneyFragmentRewards;
  if (!itinerary || !challengeSystem || !templateSystem || !fragmentRewards) {
    throw new Error("每日行程数据或关卡系统没有加载");
  }

  const params = new URLSearchParams(location.search);
  const LAYOUT_BUILD = "20260805-fixedslots1";
  // 仅供本地原型回归测试：显式使用 ?__reset=default 才会恢复预设方案。
  if (params.get("__reset") === "default") {
    challengeSystem.reset("restore-default-plan");
    params.delete("__reset");
    const cleanUrl = new URL(location.href);
    cleanUrl.searchParams.delete("__reset");
    history.replaceState({}, "", cleanUrl);
  }
  const daysByDate = new Map(itinerary.days.map((item) => [item.date, item]));
  const requestedDate = params.get("date");
  const activeDate = daysByDate.has(requestedDate) ? requestedDate : itinerary.currentPrototypeDate;
  const day = daysByDate.get(activeDate);
  const DAY_LEVEL_PRESENTATION = Object.freeze({
    "2026-08-11": Object.freeze({
      titles: Object.freeze({ "ticket-manager": "座位领航员" }),
      slots: Object.freeze([
        Object.freeze({ time: "09:30" }),
        Object.freeze({ time: "15:00" }),
        Object.freeze({ time: "18:30" })
      ])
    }),
    "2026-08-12": Object.freeze({ slots: Object.freeze([
      Object.freeze({ time: "09:30" }),
      Object.freeze({ time: "10:45" }),
      Object.freeze({ time: "车上" })
    ]) }),
    "2026-08-13": Object.freeze({ slots: Object.freeze([
      Object.freeze({ time: "09:30" }),
      Object.freeze({ time: "13:30" }),
      Object.freeze({ time: "19:30" })
    ]) }),
    "2026-08-14": Object.freeze({ slots: Object.freeze([
      Object.freeze({ time: "早晨" }),
      Object.freeze({ time: "10:30" }),
      Object.freeze({ time: "19:30" })
    ]) }),
    "2026-08-15": Object.freeze({ slots: Object.freeze([
      Object.freeze({ time: "09:30" }),
      Object.freeze({ time: "11:00" }),
      Object.freeze({ time: "14:30" })
    ]) }),
    "2026-08-16": Object.freeze({ slots: Object.freeze([
      Object.freeze({ time: "09:00" }),
      Object.freeze({ time: "14:00" }),
      Object.freeze({ time: "15:30" })
    ]) }),
    "2026-08-17": Object.freeze({ slots: Object.freeze([
      Object.freeze({ time: "09:30" }),
      Object.freeze({ time: "15:30" }),
      Object.freeze({ time: "饭前" })
    ]) }),
    "2026-08-18": Object.freeze({ slots: Object.freeze([
      Object.freeze({ time: "18:30" }),
      Object.freeze({ time: "19:00" }),
      Object.freeze({ time: "19:30" })
    ]) }),
    "2026-08-19": Object.freeze({ slots: Object.freeze([
      Object.freeze({ time: "上午" }),
      Object.freeze({ time: "车上" }),
      Object.freeze({ time: "19:00" })
    ]) })
  });
  const DAILY_MAPS = {
    "2026-08-11": { background: "./art/daily-backgrounds/2026-08-11-nanchang-pavilion-feast-bg-v3.webp", slots: [[24.8, 34.36], [72.8, 49.96], [49.81, 75.83]] },
    "2026-08-12": { background: "./art/daily-backgrounds/2026-08-12-museum-to-nantong-bg-v1.webp", slots: [[45.48, 22.18], [32.12, 55.48], [71.23, 74.76]] },
    "2026-08-13": { background: "./art/daily-backgrounds/2026-08-13-animal-world-bg-v1.webp", slots: [[45.06, 20.61], [65.17, 48.19], [38.64, 75.32]] },
    "2026-08-14": { background: "./art/daily-backgrounds/2026-08-14-animal-breakfast-ice-bg-v3.webp", slots: [[25.41, 57.07], [75.11, 35.98], [65.21, 75.66]] },
    "2026-08-15": { background: "./art/daily-backgrounds/2026-08-15-west-lake-bg-v1.webp", slots: [[78.71, 33.31], [28.4, 51.16], [64.12, 73.7]] },
    "2026-08-16": { background: "./art/daily-backgrounds/2026-08-16-ceramic-world-bg-v1.webp", slots: [[33.4, 26.47], [68.38, 46.69], [35.93, 68.84]] },
    "2026-08-17": { background: "./art/daily-backgrounds/2026-08-17-porcelain-making-bg-v1.webp", slots: [[42.6, 26.85], [74, 55], [27.51, 74.34]] },
    "2026-08-18": { background: "./art/daily-backgrounds/2026-08-18-changsha-food-bg-v3.webp", slots: [[42.7, 56.1], [74.61, 30.41], [27.72, 78.64]] },
    "2026-08-19": { background: "./art/daily-backgrounds/2026-08-19-changsha-homeward-bg-v1.webp", slots: [[29.91, 29.23], [73.02, 49.71], [47.98, 76.06]] }
  };
  const dailyMap = DAILY_MAPS[activeDate] || DAILY_MAPS[itinerary.currentPrototypeDate];
  const aliases = { pretrip: "preview", intrip: "companion", preview: "preview", companion: "companion", review: "review" };
  const modeQuery = { preview: "pretrip", companion: "intrip", review: "review" };
  const modeText = { preview: "行前", companion: "行中", review: "晚上" };
  const audioVersion = "bellona-photo-sets-v2-grid-v5-crayfish3-lexicon2-v6final-crossworld4-claystroll2-crayfish7-tiger5-safety2-safe-report1";
  const GLOBAL_RECORD_KEY = "summer-loop-global-record-v1";
  const GLOBAL_FRAGMENT_TOTAL = 27;
  const GAME_LEVELS = Object.freeze({
    "safari-drive": Object.freeze({
      src: "./games/nantong-feeding-sling/index.html",
      title: "南通动物园投喂巡游车",
      gameId: "nantong-safari-feeding-ride",
      fragmentId: "safari-tracks"
    }),
    "west-lake-cruise": Object.freeze({
      src: "./games/west-lake-lotus-boat/index.html",
      title: "晴雨诗境",
      gameId: "west-lake-lotus-boat",
      fragmentId: "three-pools-water-light"
    }),
    "ice-snow-experience": Object.freeze({
      src: "./games/ice-snowman-catcher/index.html",
      title: "南通·一起堆雪人",
      gameId: "nantong-snowman-supply-duo",
      fragmentId: "two-snow-friends"
    })
  });
  const narrationSources = {
    // 保留已确认的高质量绘本女声音效；其余关卡等独立剧本完成后再接正式音频。
    "ice-snow-experience": {
      preview: "./audio/memory-ice-guide.mp3",
      mission: "./audio/memory-ice-guide.mp3",
      review: "./audio/memory-ice-guide.mp3"
    },
    "time-manager": {
      preview: "./audio/memory-time-guide.mp3",
      mission: "./audio/memory-time-guide.mp3",
      review: "./audio/memory-time-guide.mp3"
    },
    "safe-report-call": {
      preview: "./audio/safe-report-call-intro.mp3",
      mission: "./audio/safe-report-call-intro.mp3",
      review: "./audio/safe-report-call-intro.mp3"
    }
  };

  // 位置属于每日地图槽位，不属于某个关卡。换关只替换浮动素材与内容。
  const slotStyles = [
    { color: "#ef8060", step: "一" },
    { color: "#62b6a0", step: "二" },
    { color: "#8170bd", step: "三" }
  ];
  const slotUI = dailyMap.slots.map(([x, y], index) => ({ ...slotStyles[index], x, y }));
  const visualAssets = {
    forest: { image: "forest-lodge-landmark-cutout-v2.webp", biome: "forest", zoom: 132, y: -4, color: "#78a96f", glyph: "⌂" },
    ice: { image: "ice-castle-landmark-v2.webp", biome: "ice", zoom: 128, y: -5, color: "#63b6cf", glyph: "✦" },
    animal: { image: "safari-station-landmark-v1.webp", biome: "safari", zoom: 132, y: -4, color: "#67a66c", glyph: "●" },
    memory: { image: "memory-camp-landmark-v1.webp", biome: "memory", zoom: 126, y: -5, color: "#8872bd", glyph: "★" },
    rail: { image: "train-station-landmark-cutout-v2.webp", biome: "rail", zoom: 136, y: -4, color: "#e8905c", glyph: "➜" }
  };
  const officialLandmarkImages = Object.freeze({
    "ticket-manager": "关卡01-车票小管家.webp",
    "tengwang-pavilion-climb": "关卡02-滕王阁登楼.webp",
    "wanshou-palace-meal": "关卡03-万寿宫开饭.webp",
    "haihunhou-treasure": "关卡04-海昏侯宝藏.webp",
    "artifact-use": "关卡05-文物猜用途.webp",
    "animal-carriage": "../train-station-landmark-cutout-v2.webp",
    "safari-drive": "关卡07-车行探险.webp",
    "animal-feet": "关卡08-动物脚掌.webp",
    "dream-island-treehouse": "关卡09-梦幻岛树屋.webp",
    "animal-breakfast": "关卡10-房间动物早餐.webp",
    "ice-snow-experience": "关卡11-冰雪体验.webp",
    "time-manager": "关卡12-时间小管家.webp",
    "broken-bridge-baidi": "关卡13-断桥白堤.webp",
    "gushan-museum": "关卡14-孤山博物馆.webp",
    "west-lake-cruise": "关卡15-西湖游船.webp",
    "station-name-puzzle": "关卡16-瓷都发现册-v2.webp",
    "porcelain-birth": "关卡17-瓷器诞生.webp",
    "ceramic-pattern": "关卡18-陶瓷花纹.webp",
    "pottery-wheel": "关卡19-亲手拉坯.webp",
    "sculpture-porcelain-factory": "关卡20-雕塑瓷厂.webp",
    "polite-no-spicy": "关卡21-礼物计划-v2.webp",
    "changsha-ordering": "关卡22-长沙点餐.webp",
    "stinky-tofu-first-bite": "关卡23-臭豆腐第一口.webp",
    "crayfish-feast": "关卡24-小龙虾开席.webp",
    "changsha-flavor-review": "关卡25-长沙味道回顾.webp",
    "photo-organizer": "关卡26-照片整理员.webp",
    "home-announcement": "关卡27-九日留声册-v2.webp",
    "signpost-word-hunt": "关卡03-沿途认字记.webp",
    "menu-word-hunt": "关卡23-菜单寻字记.webp",
    "trip-role-model": "候选关卡-旅途小标兵-v1.webp",
    "safe-report-call": "关卡27-回家播报.webp"
  });

  const el = {
    dateTrigger: document.getElementById("dateTrigger"),
    dateCity: document.getElementById("dateCity"),
    dateLabel: document.getElementById("dateLabel"),
    dayIntro: document.getElementById("dayIntro"),
    dayIntroTitle: document.getElementById("dayIntroTitle"),
    dayIntroThemes: document.getElementById("dayIntroThemes"),
    modeTrigger: document.getElementById("modeTrigger"),
    backButton: document.getElementById("backButton"),
    mapStage: document.getElementById("mapStage"),
    dailyBackground: document.getElementById("dailyBackground"),
    cityName: document.querySelector(".city-name"),
    levelLayer: document.getElementById("levelLayer"),
    routeProgress: document.getElementById("routeProgress"),
    traveler: document.getElementById("traveler"),
    journeyRecords: document.getElementById("journeyRecords"),
    fragmentRecord: document.getElementById("fragmentRecord"),
    photoRecord: document.getElementById("photoRecord"),
    voiceRecord: document.getElementById("voiceRecord"),
    recordFragmentCount: document.getElementById("recordFragmentCount"),
    recordPhotoCount: document.getElementById("recordPhotoCount"),
    recordVoiceCount: document.getElementById("recordVoiceCount"),
    popoverBackdrop: document.getElementById("popoverBackdrop"),
    datePopover: document.getElementById("datePopover"),
    dateClose: document.getElementById("dateClose"),
    dateGrid: document.getElementById("dateGrid"),
    modePopover: document.getElementById("modePopover"),
    modeClose: document.getElementById("modeClose"),
    modeGrid: document.getElementById("modeGrid"),
    sheetBackdrop: document.getElementById("sheetBackdrop"),
    levelSheet: document.getElementById("levelSheet"),
    sheetClose: document.getElementById("sheetClose"),
    sheetMain: document.getElementById("sheetMain"),
    sheetVisual: document.getElementById("sheetVisual"),
    sheetTime: document.getElementById("sheetTime"),
    sheetTitle: document.getElementById("sheetTitle"),
    interactionStage: document.getElementById("interactionStage"),
    actionTray: document.getElementById("actionTray"),
    guideAction: document.getElementById("guideAction"),
    guideIcon: document.getElementById("guideIcon"),
    guideLabel: document.getElementById("guideLabel"),
    taskAction: document.getElementById("taskAction"),
    taskIcon: document.getElementById("taskIcon"),
    taskLabel: document.getElementById("taskLabel"),
    parentTip: document.getElementById("parentTip"),
    tinyToast: document.getElementById("tinyToast"),
    photoInput: document.getElementById("photoInput"),
    gameLevelOverlay: document.getElementById("gameLevelOverlay"),
    gameLevelClose: document.getElementById("gameLevelClose"),
    gameLevelFrame: document.getElementById("gameLevelFrame")
  };

  let mode = aliases[params.get("state")] || "preview";
  let selectedSlot = clampSlot(Number(params.get("slot")) || 0);
  let currentSlot = clampSlot(Number(params.get("current")) || 0);
  let sheetOpen = false;
  let audio = null;
  let playback = null;
  let toastTimer = null;
  let rewardTimer = null;
  let standaloneRewardTimer = null;
  let gameOpen = false;
  let standaloneReward = null;

  const templateController = templateSystem.create({
    stage: el.interactionStage,
    photoInput: el.photoInput,
    onStateChange() {
      if (sheetOpen) refreshSheet();
    },
    onComplete: completeTemplate,
    onReward: showReward,
    onPlayHint: handleTemplateHint,
    onToast: showToast,
    onStopAudio: () => stopAudio(false),
    onSaveDraft: saveTemplateDraft,
    onExit: closeLevel
  });

  function clampSlot(value) {
    return Math.max(0, Math.min(2, Number.isFinite(value) ? value : 0));
  }

  function assignments() {
    return challengeSystem.getDayAssignments(activeDate);
  }

  function presentationFor(challenge, slotIndex) {
    const dayPresentation = DAY_LEVEL_PRESENTATION[activeDate];
    const slotPresentation = dayPresentation?.slots?.[slotIndex];
    return {
      title: dayPresentation?.titles?.[challenge.id] || challenge.title,
      time: challenge.id === "trip-role-model" ? "全天" : (slotPresentation?.time || ""),
      timeStyle: slotPresentation?.style || "below"
    };
  }

  function assignmentAt(slotIndex) {
    return assignments()[slotIndex] || null;
  }

  function challengeAt(slotIndex) {
    const assignment = assignmentAt(slotIndex);
    if (!assignment) return null;
    const challenge = challengeSystem.getChallenge(assignment.challengeId);
    if (!challenge) return null;
    const presentation = presentationFor(challenge, slotIndex);
    return { ...challenge, title: presentation.title, suggestedTime: presentation.time, suggestedTimeStyle: presentation.timeStyle };
  }

  function progressAt(slotIndex) {
    return challengeSystem.getProgress(activeDate, slotIndex) || { status: "idle", previewed: false };
  }

  function isDone(progress) {
    return progress && (progress.status === "submitted" || progress.status === "done");
  }

  function isStarted(progress) {
    return progress && (progress.status === "started" || progress.status === "pending");
  }

  function visualFor(challenge) {
    const text = `${challenge.id} ${challenge.title} ${challenge.category || ""} ${challenge.scene || ""}`;
    let fallback = visualAssets.memory;
    if (/冰|雪/.test(text)) fallback = visualAssets.ice;
    else if (/动物|脚掌|草坪|西湖|桥|游船/.test(text)) fallback = visualAssets.animal;
    else if (/车|票|站|座位|行李|时间|城市|返程|播报/.test(text)) fallback = visualAssets.rail;
    else if (/树屋|家庭|表妹|团圆|晚餐|点餐|菜单/.test(text)) fallback = visualAssets.forest;
    const officialImage = officialLandmarkImages[challenge.id];
    return officialImage ? { ...fallback, image: `cutout/${officialImage}`, official: true } : fallback;
  }

  function buildLevelArtTitle(title) {
    const label = document.createElement("span");
    const characters = Array.from(title || "关卡");
    label.className = `level-art-title${characters.length >= 6 ? " is-long" : ""}`;
    label.setAttribute("aria-hidden", "true");
    characters.forEach((character, index) => {
      const glyph = document.createElement("span");
      glyph.className = "level-art-title-char";
      glyph.style.setProperty("--char-index", String(index));
      glyph.textContent = character;
      label.appendChild(glyph);
    });
    return label;
  }

  function slotFragmentTotal(slotIndex) {
    return 1;
  }

  function buildNodeRecords(slotIndex, challenge, done) {
    const markup = fragmentRewards.createMapBadge(challenge, { earned: done });
    const template = document.createElement("template");
    template.innerHTML = String(markup || "").trim();
    const badge = template.content.firstElementChild;
    if (badge) return badge;
    const fallback = document.createElement("span");
    fallback.className = "jfr-node-badge jfr-tone-memory";
    fallback.setAttribute("aria-label", `已获得${challenge.title}碎片`);
    fallback.textContent = "✦";
    return fallback;
  }

  function isClockTime(value) {
    return /^\d{2}:\d{2}$/.test(value || "");
  }

  function buildNodeTime(label, date) {
    const clockTime = isClockTime(label);
    const badge = document.createElement(clockTime ? "time" : "span");
    badge.className = "node-time-badge";
    if (clockTime) badge.dateTime = `${date}T${label}:00`;
    badge.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"></circle><path d="M12 7v5l3.5 2"></path></svg><b></b>';
    badge.querySelector("b").textContent = label;
    badge.setAttribute("aria-label", clockTime ? `${label}开始` : `${label}完成`);
    return badge;
  }

  function routeLabel(item) {
    if (item?.transport?.origin && item.transport.destination) {
      return `${item.transport.origin} → ${item.transport.destination}`;
    }
    return item?.city || item?.mapLabel || "";
  }

  function renderDates() {
    el.dateGrid.replaceChildren();
    itinerary.days.forEach((item) => {
      const iso = item.date;
      const date = Number(iso.slice(-2));
      const button = document.createElement("button");
      button.type = "button";
      button.className = "date-option";
      const route = item ? routeLabel(item).replace(/\s+/g, " ") : "旅行还没开始";
      const title = item ? item.pageTitle : "行前准备";
      button.innerHTML = `<span class="date-number"><small>8月</small><strong>${date}</strong></span><span class="date-copy"><strong>${title}</strong><small>${route}</small></span><span class="date-option-state">${iso === activeDate ? "当前" : "›"}</span>`;
      button.setAttribute("aria-label", `8月${date}日 ${title} ${route}`);
      if (iso === activeDate) button.setAttribute("aria-current", "date");
      button.addEventListener("click", () => {
        closePopovers();
        if (!item) {
          showToast("8月10日 · 行前准备");
          return;
        }
        const next = new URL(location.href);
        next.searchParams.set("date", iso);
        next.searchParams.set("state", modeQuery[mode]);
        next.searchParams.delete("slot");
        location.href = next.href;
      });
      el.dateGrid.appendChild(button);
    });
  }

  function renderLevels() {
    el.levelLayer.replaceChildren();
    assignments().forEach((assignment, index) => {
      const challenge = challengeAt(index);
      const ui = slotUI[index];
      const visual = visualFor(challenge);
      const progress = progressAt(index);
      const done = isDone(progress);
      const cluster = document.createElement("div");
      cluster.className = `level-cluster${done ? " is-done" : ""}`;
      cluster.dataset.slotIndex = String(index);
      cluster.style.setProperty("--node-x", `${ui.x}%`);
      cluster.style.setProperty("--node-y", `${ui.y}%`);
      cluster.style.setProperty("--node-color", visual.color || ui.color);

      const button = document.createElement("button");
      button.type = "button";
      button.className = "level-node";
      button.dataset.slotIndex = String(index);
      button.dataset.challengeId = challenge.id;
      button.style.setProperty("--node-color", visual.color || ui.color);
      button.setAttribute("aria-label", `${challenge.title}，打开`);
      button.innerHTML = `<span class="level-seal" aria-hidden="true"></span><span class="landmark-art generated-art" data-biome="${visual.biome}" style="--art-zoom:${visual.zoom}%;--art-y:${visual.y}%"><span class="site-base"></span><img src="./art/transparent-landmarks/${visual.image}" alt="" draggable="false"><span class="site-atmosphere"></span></span>`;
      button.addEventListener("click", () => openLevel(index));

      const caption = document.createElement("div");
      const presentation = presentationFor(challenge, index);
      const usesTimeCorner = Boolean(presentation.time) && !done;
      caption.className = "level-caption";
      caption.addEventListener("click", (event) => {
        if (event.target.closest("button")) return;
        openLevel(index);
      });
      const titleButton = document.createElement("button");
      titleButton.type = "button";
      titleButton.className = "level-title-button";
      titleButton.setAttribute("aria-label", `打开${challenge.title}`);
      titleButton.appendChild(buildLevelArtTitle(challenge.title));
      titleButton.addEventListener("click", () => openLevel(index));
      caption.appendChild(titleButton);

      cluster.append(button, caption);
      if (done) {
        const nodeCorner = document.createElement("div");
        nodeCorner.className = "node-corner is-earned jfr-node-corner";
        nodeCorner.appendChild(buildNodeRecords(index, challenge, true));
        cluster.append(nodeCorner);
      }

      if (usesTimeCorner) {
        const nodeCorner = document.createElement("div");
        nodeCorner.className = "node-corner node-time-corner";
        nodeCorner.appendChild(buildNodeTime(presentation.time, activeDate));
        cluster.append(nodeCorner);
      }

      el.levelLayer.appendChild(cluster);
    });
    const themeTitles = assignments()
      .map((assignment) => challengeSystem.getChallenge(assignment.challengeId)?.title)
      .filter(Boolean);
    el.dayIntroTitle.textContent = day.pageTitle;
    el.dayIntroThemes.textContent = themeTitles.join(" · ");
    el.dayIntro.setAttribute("aria-label", `${day.pageTitle}。${day.summary || ""}。今天的互动是${themeTitles.join("、")}`);
  }

  function refreshMap() {
    const list = assignments();
    const progressSlot = mode === "companion" ? currentSlot : selectedSlot;
    const travelerUI = slotUI[progressSlot];
    el.routeProgress.style.setProperty("--route-progress", String(progressSlot / Math.max(1, list.length - 1) * 100));
    el.traveler.style.setProperty("--traveler-x", `${travelerUI.x - 18}%`);
    el.traveler.style.setProperty("--traveler-y", `${travelerUI.y + 7}%`);
    el.modeTrigger.textContent = modeText[mode];
    document.body.dataset.mode = mode;

    el.levelLayer.querySelectorAll(".level-node").forEach((button, index) => {
      const progress = progressAt(index);
      button.classList.toggle("is-active", index === selectedSlot);
      button.classList.toggle("is-current", mode === "companion" && index === currentSlot);
      button.classList.toggle("is-pending", isStarted(progress));
      button.classList.toggle("is-done", isDone(progress));
    });
    renderGlobalRecord();
    el.modeGrid.querySelectorAll("button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
    });
  }

  function openLevel(slotIndex) {
    const requestedChallenge = challengeAt(clampSlot(slotIndex));
    if (GAME_LEVELS[requestedChallenge?.id]) {
      openGameLevel(slotIndex);
      return;
    }
    selectedSlot = clampSlot(slotIndex);
    sheetOpen = true;
    el.levelSheet.setAttribute("aria-labelledby", "sheetTitle");
    stopAudio(false);
    clearReward();
    const challenge = challengeAt(selectedSlot);
    const assignment = assignmentAt(selectedSlot);
    templateController.open({
      challenge,
      assignmentId: assignment.assignmentId,
      slotIndex: selectedSlot,
      activeDate,
      dayTitle: day.pageTitle,
      city: day.city || day.mapLabel,
      transport: day.transport || {},
      ticket: day.transport?.ticket || null,
      progress: progressAt(selectedSlot),
      rewarded: isDone(progressAt(selectedSlot))
    });
    refreshMap();
    refreshSheet();
    el.sheetBackdrop.hidden = false;
    el.levelSheet.hidden = false;
    if (templateController.getView().phase === "listen") {
      const alreadyDone = isDone(progressAt(selectedSlot));
      if (!alreadyDone) {
        challengeSystem.markStarted(activeDate, selectedSlot);
        if (mode === "preview") challengeSystem.markPreviewed(activeDate, selectedSlot);
      }
      templateController.unlock();
      refreshMap();
    }
  }

  function closeLevel() {
    const shouldSyncCompletion = isDone(progressAt(selectedSlot));
    clearTimeout(standaloneRewardTimer);
    standaloneRewardTimer = null;
    standaloneReward = null;
    stopAudio(false);
    clearReward();
    templateController.close();
    sheetOpen = false;
    el.sheetBackdrop.hidden = true;
    el.levelSheet.hidden = true;
    if (shouldSyncCompletion) {
      syncGlobalRecord();
      renderLevels();
      refreshMap();
    }
  }

  function openGameLevel(slotIndex) {
    selectedSlot = clampSlot(slotIndex);
    const challenge = challengeAt(selectedSlot);
    const assignment = assignmentAt(selectedSlot);
    const gameConfig = GAME_LEVELS[challenge?.id];
    if (!challenge || !assignment || !gameConfig) return;
    stopAudio(false);
    clearReward();
    const alreadyDone = isDone(progressAt(selectedSlot));
    if (!alreadyDone) {
      challengeSystem.markStarted(activeDate, selectedSlot);
      if (mode === "preview") challengeSystem.markPreviewed(activeDate, selectedSlot);
    }
    const src = new URL(gameConfig.src, location.href);
    src.searchParams.set("integrated", "1");
    src.searchParams.set("date", activeDate);
    src.searchParams.set("slot", String(selectedSlot));
    src.searchParams.set("challengeId", challenge.id);
    const pageParams = new URLSearchParams(location.search);
    if (pageParams.get("__gameFast") === "1") src.searchParams.set("fast", "1");
    if (pageParams.get("__gameReset") === "1") src.searchParams.set("reset", "1");
    el.gameLevelFrame.title = gameConfig.title;
    el.gameLevelOverlay.querySelector(".game-level-shell")?.setAttribute("aria-label", `${gameConfig.title}游戏`);
    el.gameLevelFrame.src = src.href;
    el.gameLevelOverlay.hidden = false;
    document.body.classList.add("is-game-level-open");
    gameOpen = true;
    refreshMap();
  }

  function closeGameLevel() {
    if (!gameOpen) return;
    el.gameLevelOverlay.hidden = true;
    el.gameLevelFrame.src = "about:blank";
    document.body.classList.remove("is-game-level-open");
    gameOpen = false;
    refreshMap();
  }

  async function completeGameLevel(detail) {
    const assignment = assignmentAt(selectedSlot);
    const challenge = challengeAt(selectedSlot);
    const gameConfig = GAME_LEVELS[challenge?.id];
    if (!assignment || !gameConfig) return;
    try {
      const result = await completeTemplate({
        type: "game",
        gameId: detail?.gameId || gameConfig.gameId,
        fragmentId: detail?.fragmentId || gameConfig.fragmentId,
        players: Array.isArray(detail?.players) ? detail.players : ["cola", "erbao"],
        stars: Number(detail?.stars) || 3
      }, {
        slotIndex: selectedSlot,
        assignmentId: assignment.assignmentId
      });
      closeGameLevel();
      if (challenge?.id === "ice-snow-experience") {
        syncGlobalRecord();
        renderLevels();
        refreshMap();
        showToast(result.rewarded ? "双人雪人碎片已收入行囊" : "这枚雪人碎片已经收好");
        return;
      }
      openStandaloneReward(challenge, result);
    } catch (error) {
      showToast(error.message || "游戏结果还没有保存好");
    }
  }

  function openStandaloneReward(challenge, result) {
    if (!challenge) return;
    selectedSlot = clampSlot(selectedSlot);
    templateController.close();
    standaloneReward = {
      challenge,
      reward: result?.reward || fragmentRewards.payloadFor(challenge),
      rewardedThisRun: Boolean(result?.rewarded),
      collecting: false
    };
    sheetOpen = true;
    el.levelSheet.setAttribute("aria-labelledby", "sheetTitle");
    refreshSheet();
    el.interactionStage.hidden = false;
    el.interactionStage.dataset.template = "fragment-reward";
    el.interactionStage.dataset.phase = "fragment";
    el.interactionStage.innerHTML = fragmentRewards.renderAward(challenge, {
      rewardedThisRun: standaloneReward.rewardedThisRun,
      collected: false,
      packing: false
    });
    el.sheetBackdrop.hidden = false;
    el.levelSheet.hidden = false;
  }

  function collectStandaloneReward() {
    if (!standaloneReward || standaloneReward.collecting) return;
    const activeReward = standaloneReward;
    activeReward.collecting = true;
    const layer = el.interactionStage.querySelector(".jfr-layer");
    const button = el.interactionStage.querySelector(".jfr-pack-button");
    if (button) button.disabled = true;
    if (layer) {
      layer.classList.remove("jfr-is-new");
      layer.classList.add("jfr-is-packing");
    }
    standaloneRewardTimer = window.setTimeout(() => {
      if (standaloneReward !== activeReward) return;
      const reward = activeReward.reward;
      standaloneReward = null;
      standaloneRewardTimer = null;
      closeLevel();
      showReward(reward);
    }, 650);
  }

  function refreshSheet() {
    if (!sheetOpen) return;
    const challenge = challengeAt(selectedSlot);
    if (!challenge) return;
    const visual = visualFor(challenge);
    el.sheetVisual.style.setProperty("--sheet-image", `url('./art/transparent-landmarks/${visual.image}')`);
    el.sheetVisual.style.setProperty("--sheet-position", "50% 40%");
    el.sheetVisual.style.backgroundColor = colorMix(visual.color, "#f7edcf", 0.34);
    el.sheetVisual.setAttribute("aria-label", challenge.scene || challenge.title);
    el.sheetTime.textContent = challenge.suggestedTime || "";
    if (isClockTime(challenge.suggestedTime)) {
      el.sheetTime.dateTime = `${activeDate}T${challenge.suggestedTime}:00`;
    } else {
      el.sheetTime.removeAttribute("datetime");
    }
    el.sheetTitle.textContent = challenge.title;
    el.guideAction.className = "sheet-action guide-action";
    el.taskAction.className = "sheet-action task-action";

    // Managed templates render their own child-first controls inside the visual stage.
    el.guideAction.hidden = true;
    el.taskAction.hidden = true;
    el.actionTray.hidden = true;
    el.parentTip.hidden = true;
  }

  function colorMix(colorA, colorB, ratio) {
    const parse = (hex) => hex.replace("#", "").match(/.{2}/g).map((item) => parseInt(item, 16));
    try {
      const a = parse(colorA);
      const b = parse(colorB);
      const rgb = a.map((value, index) => Math.round(value * ratio + b[index] * (1 - ratio)));
      return `rgb(${rgb.join(" ")})`;
    } catch (_) {
      return colorB;
    }
  }

  function audioSource(challenge, state) {
    const sources = challenge.audioSources || narrationSources[challenge.id] || {};
    if (state === "preview") return sources.preview || challenge.previewAudioSrc || "";
    if (state === "review" || isDone(progressAt(selectedSlot))) return sources.review || challenge.reviewAudioSrc || sources.preview || "";
    return sources.mission || challenge.missionAudioSrc || sources.preview || "";
  }

  function handleTemplateHint(hintId, onEnded, onProgress) {
    const challenge = challengeAt(selectedSlot);
    if (!challenge) return;
    const roundSources = {
      "memory-animal-guide": "./audio/memory-animal-guide.mp3",
      "memory-ice-guide": "./audio/memory-ice-guide.mp3",
      "memory-time-guide": "./audio/memory-time-guide.mp3",
      "west-lake-photo-intro": "./audio/west-lake-photo-intro.mp3",
      "west-lake-photo-family": "./audio/west-lake-photo-family.mp3",
      "west-lake-photo-mother": "./audio/west-lake-photo-mother.mp3",
      "west-lake-photo-grandmother": "./audio/west-lake-photo-grandmother.mp3",
      "west-lake-photo-bridge": "./audio/west-lake-photo-bridge.mp3",
      "animal-breakfast-photo-intro": "./audio/animal-breakfast-photo-intro.mp3",
      "animal-breakfast-photo-food": "./audio/animal-breakfast-photo-food.mp3",
      "animal-breakfast-photo-approach": "./audio/animal-breakfast-photo-approach.mp3",
      "animal-breakfast-photo-feed": "./audio/animal-breakfast-photo-feed.mp3",
      "animal-breakfast-photo-memory": "./audio/animal-breakfast-photo-memory.mp3",
      "treehouse-photo-intro": "./audio/treehouse-photo-intro.mp3",
      "treehouse-photo-exterior": "./audio/treehouse-photo-exterior.mp3",
      "treehouse-photo-boys": "./audio/treehouse-photo-boys.mp3",
      "treehouse-photo-window": "./audio/treehouse-photo-window.mp3",
      "treehouse-photo-night": "./audio/treehouse-photo-night.mp3",
      "dream-island-morning-intro": "./audio/dream-island-morning-intro.mp3",
      "dream-island-morning-treehouse": "./audio/dream-island-morning-treehouse.mp3",
      "dream-island-morning-forest": "./audio/dream-island-morning-forest.mp3",
      "dream-island-morning-breakfast": "./audio/dream-island-morning-breakfast.mp3",
      "dream-island-morning-animal": "./audio/dream-island-morning-animal.mp3",
      "porcelain-pattern-photo-intro": "./audio/porcelain-pattern-photo-intro.mp3",
      "porcelain-pattern-photo-plants": "./audio/porcelain-pattern-photo-plants.mp3",
      "porcelain-pattern-photo-animals": "./audio/porcelain-pattern-photo-animals.mp3",
      "porcelain-pattern-photo-repeat": "./audio/porcelain-pattern-photo-repeat.mp3",
      "porcelain-pattern-photo-favorite": "./audio/porcelain-pattern-photo-favorite.mp3",
      "crossworld-nanchang-intro": "./audio/crossworld-nanchang-intro.mp3",
      "crossworld-nanchang-hotel": "./audio/crossworld-nanchang-hotel.mp3",
      "crossworld-nanchang-tengwang": "./audio/crossworld-nanchang-tengwang.mp3",
      "crossworld-nantong-intro": "./audio/crossworld-nantong-intro.mp3",
      "crossworld-nantong-arrival": "./audio/crossworld-nantong-arrival.mp3",
      "crossworld-nantong-animals": "./audio/crossworld-nantong-animals.mp3",
      "crossworld-jingdezhen-intro": "./audio/crossworld-jingdezhen-intro.mp3",
      "crossworld-jingdezhen-lane": "./audio/crossworld-jingdezhen-lane.mp3",
      "crossworld-jingdezhen-workshop": "./audio/crossworld-jingdezhen-workshop.mp3",
      "crossworld-changsha-intro": "./audio/crossworld-changsha-intro.mp3",
      "crossworld-changsha-feast": "./audio/crossworld-changsha-feast.mp3",
      "crossworld-changsha-goodbye": "./audio/crossworld-changsha-goodbye.mp3",
      "clay-stroll-intro": "./audio/clay-stroll-intro.mp3",
      "clay-stroll-children": "./audio/clay-stroll-children.mp3",
      "clay-stroll-together": "./audio/clay-stroll-together.mp3",
      "clay-stroll-street": "./audio/clay-stroll-street.mp3",
      "clay-stroll-favorite": "./audio/clay-stroll-favorite.mp3",
      "ticket-step-ticket": "./audio/ticket-step-ticket.mp3",
      "ticket-step-board": "./audio/ticket-step-board.mp3?v=20260806-board3",
      "ticket-step-platform": "./audio/ticket-step-platform.mp3",
      "ticket-step-seat": "./audio/ticket-step-seat.mp3",
      "ticket-step-practice": "./audio/ticket-step-practice.mp3?v=20260806-ticket-nav1",
      "porcelain-step-clay": "./audio/porcelain-step-clay.mp3",
      "porcelain-step-shape": "./audio/porcelain-step-shape.mp3",
      "porcelain-step-trim": "./audio/porcelain-step-trim.mp3",
      "porcelain-step-paint": "./audio/porcelain-step-paint.mp3",
      "porcelain-step-fire": "./audio/porcelain-step-fire.mp3",
      "porcelain-quiz-forming": "./audio/porcelain-quiz-forming.mp3",
      "porcelain-quiz-trim": "./audio/porcelain-quiz-trim.mp3",
      "porcelain-quiz-decorate": "./audio/porcelain-quiz-decorate.mp3?v=20260807-single1",
      "porcelain-quiz-fire": "./audio/porcelain-quiz-fire.mp3",
      "museum-step-mirror": "./audio/museum-step-mirror.mp3",
      "museum-step-stove": "./audio/museum-step-stove.mp3",
      "museum-step-horse": "./audio/museum-step-horse.mp3",
      "museum-step-lamp": "./audio/museum-step-lamp.mp3",
      "museum-quiz-morning": "./audio/museum-quiz-morning.mp3",
      "museum-quiz-travel": "./audio/museum-quiz-travel.mp3",
      "museum-quiz-night": "./audio/museum-quiz-night.mp3",
      "han-lamp-case-missing": "./audio/han-lamp-case-missing.mp3",
      "han-lamp-case-clue": "./audio/han-lamp-case-clue.mp3",
      "han-lamp-case-restore": "./audio/han-lamp-case-restore.mp3",
      "han-lamp-quiz-night": "./audio/han-lamp-quiz-night.mp3",
      "han-lamp-quiz-horse": "./audio/han-lamp-quiz-horse.mp3",
      "han-lamp-quiz-sequence": "./audio/han-lamp-quiz-sequence.mp3",
      "han-lamp-story-briefing": "./audio/han-lamp-story-briefing.mp3?v=20260808-story1",
      "han-lamp-story-mirror": "./audio/han-lamp-story-mirror.mp3?v=20260808-story1",
      "han-lamp-story-choice": "./audio/han-lamp-story-choice.mp3?v=20260808-story1",
      "han-lamp-story-chase": "./audio/han-lamp-story-chase.mp3?v=20260808-story1",
      "han-lamp-story-sequence": "./audio/han-lamp-story-sequence.mp3?v=20260808-story1",
      "han-lamp-story-complete": "./audio/han-lamp-story-complete.mp3?v=20260808-story1",
      "tiger-shadow-briefing": "./audio/tiger-shadow-briefing.mp3?v=20260810-oldstyle1",
      "tiger-shadow-tiger": "./audio/tiger-shadow-tiger.mp3?v=20260810-oldstyle1",
      "tiger-shadow-doubleface": "./audio/tiger-shadow-doubleface.mp3?v=20260810-oldstyle1",
      "tiger-shadow-jade": "./audio/tiger-shadow-jade.mp3?v=20260810-oldstyle1",
      "tiger-shadow-mirror": "./audio/tiger-shadow-mirror.mp3?v=20260810-oldstyle1",
      "tiger-shadow-complete": "./audio/tiger-shadow-complete.mp3?v=20260810-oldstyle1",
      "gushan-silk-briefing": "./audio/gushan-silk-briefing.mp3?v=20260810-gushan1",
      "gushan-silk-warrior": "./audio/gushan-silk-warrior.mp3?v=20260810-gushan1",
      "gushan-silk-goat": "./audio/gushan-silk-goat.mp3?v=20260810-gushan1",
      "gushan-silk-belt": "./audio/gushan-silk-belt.mp3?v=20260810-gushan1",
      "gushan-silk-complete": "./audio/gushan-silk-complete.mp3?v=20260810-gushan1",
      "jdz-light-briefing": "./audio/jdz-light-briefing.mp3?v=20260810-jdz1",
      "jdz-light-bluewhite": "./audio/jdz-light-bluewhite.mp3?v=20260810-jdz1",
      "jdz-light-cloud": "./audio/jdz-light-cloud.mp3?v=20260810-jdz1",
      "jdz-light-arhat": "./audio/jdz-light-arhat.mp3?v=20260810-jdz1",
      "jdz-light-complete": "./audio/jdz-light-complete.mp3?v=20260810-jdz1",
      "interview-family-setup": "./audio/interview-family-setup.mp3?v=20260809-family2",
      "interview-family-mission": "./audio/interview-family-mission.mp3?v=20260809-family2",
      "interview-family-kele-1": "./audio/interview-family-kele-1.mp3?v=20260809-family2",
      "interview-family-erbao-1": "./audio/interview-family-erbao-1.mp3?v=20260809-family2",
      "interview-family-record-cue": "./audio/interview-family-record-cue.mp3?v=20260809-family2",
      "interview-family-warning": "./audio/interview-family-warning.mp3?v=20260809-family2",
      "interview-animal-intro": "./audio/interview-animal-intro.mp3?v=20260808-roles1",
      "interview-animal-kele-1": "./audio/interview-animal-1.mp3?v=20260808-roles1",
      "interview-animal-erbao-1": "./audio/interview-animal-2.mp3?v=20260808-roles1",
      "interview-animal-kele-2": "./audio/interview-animal-3.mp3?v=20260808-roles1",
      "interview-animal-erbao-2": "./audio/interview-animal-4.mp3?v=20260808-roles1",
      "interview-animal-kele-3": "./audio/interview-animal-5.mp3?v=20260808-roles1",
      "interview-animal-erbao-3": "./audio/interview-animal-6.mp3?v=20260808-roles1",
      "interview-porcelain-intro": "./audio/interview-porcelain-intro.mp3?v=20260808-roles1",
      "interview-porcelain-kele-1": "./audio/interview-porcelain-1.mp3?v=20260808-roles1",
      "interview-porcelain-erbao-1": "./audio/interview-porcelain-2.mp3?v=20260808-roles1",
      "interview-porcelain-kele-2": "./audio/interview-porcelain-3.mp3?v=20260808-roles1",
      "interview-porcelain-erbao-2": "./audio/interview-porcelain-4.mp3?v=20260808-roles1",
      "interview-porcelain-kele-3": "./audio/interview-porcelain-5.mp3?v=20260808-roles1",
      "interview-porcelain-erbao-3": "./audio/interview-porcelain-6.mp3?v=20260808-roles1",
      "interview-nine-day-intro": "./audio/interview-nine-day-intro.mp3?v=20260808-roles1",
      "interview-nine-day-kele-1": "./audio/interview-nine-day-kele-1.mp3?v=20260808-roles1",
      "interview-nine-day-erbao-1": "./audio/interview-nine-day-erbao-1.mp3?v=20260808-roles1",
      "interview-nine-day-kele-2": "./audio/interview-nine-day-kele-2.mp3?v=20260808-roles1",
      "interview-nine-day-erbao-2": "./audio/interview-nine-day-erbao-2.mp3?v=20260808-roles1",
      "interview-nine-day-kele-3": "./audio/interview-nine-day-kele-3.mp3?v=20260808-roles1",
      "interview-nine-day-erbao-3": "./audio/interview-nine-day-erbao-3.mp3?v=20260808-roles1",
      "grid-v2-gift-intro": "./audio/grid-v2-gift-intro.mp3",
      "grid-v2-gift-budget": "./audio/grid-v2-gift-budget.mp3",
      "grid-v2-gift-size": "./audio/grid-v2-gift-size.mp3",
      "grid-v2-gift-pack": "./audio/grid-v2-gift-pack.mp3",
      "grid-v2-gift-correct": "./audio/grid-v2-gift-correct.mp3",
      "grid-v2-gift-wrong": "./audio/grid-v2-gift-wrong.mp3",
      "grid-v2-order-intro": "./audio/grid-v2-order-intro.mp3",
      "grid-v2-order-listen": "./audio/grid-v2-order-listen.mp3",
      "grid-v2-order-table": "./audio/grid-v2-order-table.mp3",
      "grid-v2-order-say": "./audio/grid-v2-order-say.mp3",
      "grid-v2-order-correct": "./audio/grid-v2-order-correct.mp3",
      "grid-v2-order-wrong": "./audio/grid-v2-order-wrong.mp3",
      "grid-v3-gift-intro": "./audio/grid-v3-gift-intro.mp3",
      "grid-v3-gift-recipients": "./audio/grid-v3-gift-recipients.mp3",
      "grid-v3-gift-price": "./audio/grid-v3-gift-price.mp3",
      "grid-v3-gift-size": "./audio/grid-v3-gift-size.mp3",
      "grid-v3-gift-correct": "./audio/grid-v3-gift-correct.mp3",
      "grid-v3-gift-wrong": "./audio/grid-v3-gift-wrong.mp3",
      "grid-v3-order-intro": "./audio/grid-v3-order-intro.mp3",
      "grid-v3-order-count": "./audio/grid-v3-order-count.mp3",
      "grid-v3-order-ask": "./audio/grid-v3-order-ask.mp3",
      "grid-v3-order-finish": "./audio/grid-v3-order-finish.mp3",
      "grid-v3-order-correct": "./audio/grid-v3-order-correct.mp3",
      "grid-v3-order-wrong": "./audio/grid-v3-order-wrong.mp3",
      "grid-v4-gift-intro": "./audio/grid-v4-gift-intro.mp3",
      "grid-v4-gift-size": "./audio/grid-v4-gift-size.mp3",
      "grid-v4-order-say": "./audio/grid-v4-order-say.mp3",
      "grid-v4-order-wrong": "./audio/grid-v4-order-wrong.mp3",
      "grid-v5-order-ask": "./audio/grid-v5-order-ask.mp3",
      "grid-v5-order-ask-wrong": "./audio/grid-v5-order-ask-wrong.mp3",
      "grid-v5-order-balance": "./audio/grid-v5-order-balance.mp3",
      "grid-v5-order-balance-correct": "./audio/grid-v5-order-balance-correct.mp3",
      "grid-v5-order-balance-wrong": "./audio/grid-v5-order-balance-wrong.mp3",
      "grid-v5-crayfish-intro": "./audio/grid-v5-crayfish-intro.mp3",
      "grid-v5-crayfish-step1": "./audio/grid-v5-crayfish-step1.mp3",
      "grid-v5-crayfish-correct-step1": "./audio/grid-v5-crayfish-correct-step1.mp3",
      "grid-v5-crayfish-step2": "./audio/grid-v5-crayfish-step2.mp3",
      "grid-v5-crayfish-correct-step2": "./audio/grid-v5-crayfish-correct-step2.mp3",
      "grid-v5-crayfish-step3": "./audio/grid-v5-crayfish-step3.mp3",
      "grid-v5-crayfish-correct-step3": "./audio/grid-v5-crayfish-correct-step3.mp3",
      "grid-v5-crayfish-wrong": "./audio/grid-v5-crayfish-wrong.mp3",
      "grid-v6-crayfish-intro": "./audio/grid-v6-crayfish-intro.mp3",
      "grid-v6-crayfish-flavor": "./audio/grid-v6-crayfish-flavor.mp3",
      "grid-v6-crayfish-flavor-picked": "./audio/grid-v6-crayfish-flavor-picked.mp3",
      "grid-v6-crayfish-meat": "./audio/grid-v6-crayfish-meat.mp3",
      "grid-v6-crayfish-meat-correct": "./audio/grid-v6-crayfish-meat-correct.mp3",
      "grid-v6-crayfish-meat-wrong": "./audio/grid-v6-crayfish-meat-wrong.mp3",
      "grid-v6-crayfish-danger": "./audio/grid-v6-crayfish-danger.mp3",
      "grid-v6-crayfish-danger-shell": "./audio/grid-v6-crayfish-danger-shell.mp3",
      "grid-v6-crayfish-danger-fragment": "./audio/grid-v6-crayfish-danger-fragment.mp3",
      "grid-v6-crayfish-danger-eye": "./audio/grid-v6-crayfish-danger-eye.mp3",
      "grid-v6-crayfish-danger-unwell": "./audio/grid-v6-crayfish-danger-unwell.mp3",
      "grid-v6-crayfish-danger-correct": "./audio/grid-v6-crayfish-danger-correct.mp3",
      "grid-v7-safety-intro": "./audio/grid-v7-safety-intro.mp3",
      "grid-v7-safety-boundary": "./audio/grid-v7-safety-boundary.mp3",
      "grid-v7-safety-boundary-correct": "./audio/grid-v7-safety-boundary-correct.mp3",
      "grid-v7-safety-boundary-wrong": "./audio/grid-v7-safety-boundary-wrong.mp3",
      "grid-v7-safety-chase": "./audio/grid-v7-safety-chase.mp3",
      "grid-v7-safety-chase-correct": "./audio/grid-v7-safety-chase-correct.mp3",
      "grid-v7-safety-chase-wrong": "./audio/grid-v7-safety-chase-wrong.mp3",
      "grid-v7-safety-feeding": "./audio/grid-v7-safety-feeding.mp3",
      "grid-v7-safety-feeding-correct": "./audio/grid-v7-safety-feeding-correct.mp3",
      "grid-v7-safety-feeding-wrong": "./audio/grid-v7-safety-feeding-wrong.mp3",
      "lexicon-route-intro": "./audio/lexicon-route-intro.mp3",
      "lexicon-menu-intro": "./audio/lexicon-menu-intro.mp3",
      "trip-role-model-intro": "./audio/trip-role-model-intro.mp3",
      "safe-report-call-intro": "./audio/safe-report-call-intro.mp3",
      "ice-round-1a": "./audio/ice-round-1a.mp3",
      "ice-round-1b": "./audio/ice-round-1b.mp3",
      "ice-round-1c": "./audio/ice-round-1c.mp3",
      "ice-round-2": "./audio/ice-round-2.mp3",
      "ice-round-3": "./audio/ice-round-3.mp3"
    };
    const source = hintId === "guide"
      ? audioSource(challenge, mode)
      : roundSources[hintId];
    if (!source) {
      if (typeof onProgress === "function") onProgress(1);
      if (typeof onEnded === "function") onEnded();
      return;
    }
    playAudio(challenge, source, { origin: "template", activatesTask: false, marksPreviewed: false, onEnded, onProgress });
  }

  function playAudio(challenge, source, options) {
    stopAudio(false);
    const descriptor = { challengeId: challenge.id, slotIndex: selectedSlot, ...options };
    const media = new Audio(`${source}?v=${audioVersion}`);
    playback = descriptor;
    audio = media;
    media.addEventListener("timeupdate", () => {
      if (audio !== media || playback !== descriptor || !media.duration) return;
      const ratio = Math.min(1, media.currentTime / media.duration);
      if (typeof descriptor.onProgress === "function") descriptor.onProgress(ratio);
    });
    media.addEventListener("ended", () => finishAudio(media, descriptor));
    media.addEventListener("error", () => {
      if (audio !== media || playback !== descriptor) return;
      if (typeof descriptor.onProgress === "function") descriptor.onProgress(1);
      stopAudio(false);
      if (typeof descriptor.onEnded === "function") descriptor.onEnded();
    });
    refreshSheet();
    media.play().catch(() => {
      if (audio !== media || playback !== descriptor) return;
      if (descriptor.activatesTask) {
        finishAudio(media, descriptor);
        showToast("直接开始吧");
        return;
      }
      if (typeof descriptor.onProgress === "function") descriptor.onProgress(1);
      stopAudio(false);
      if (typeof descriptor.onEnded === "function") descriptor.onEnded();
    });
  }

  function finishAudio(expectedAudio, expectedPlayback) {
    if (!playback || (expectedAudio && audio !== expectedAudio) || (expectedPlayback && playback !== expectedPlayback)) return;
    const finished = playback;
    audio = null;
    playback = null;
    if (typeof finished.onProgress === "function") finished.onProgress(1);
    if (typeof finished.onEnded === "function") finished.onEnded();
    refreshMap();
    refreshSheet();
  }

  function stopAudio(shouldRefresh = true) {
    const media = audio;
    audio = null;
    playback = null;
    if (media) {
      media.pause();
      media.removeAttribute("src");
      media.load();
    }
    if (shouldRefresh && sheetOpen) refreshSheet();
  }

  function readGlobalRecord() {
    const fallback = { fragments: 0, photos: 0, voices: 0, _challengeJourney: { fragments: 0, photos: 0, voices: 0 } };
    try {
      const saved = JSON.parse(localStorage.getItem(GLOBAL_RECORD_KEY) || "{}");
      const hasFragments = Object.prototype.hasOwnProperty.call(saved || {}, "fragments");
      const fragments = hasFragments ? Number(saved.fragments) : (Number(saved.stamps) || 0) * 5;
      return {
        ...saved,
        fragments: Math.max(0, Math.min(GLOBAL_FRAGMENT_TOTAL, Number.isFinite(fragments) ? fragments : 0)),
        photos: Math.max(0, Math.min(99, Number(saved.photos) || 0)),
        voices: Math.max(0, Math.min(99, Number(saved.voices) || 0)),
        _challengeJourney: {
          fragments: Math.max(0, Number(saved._challengeJourney?.fragments) || 0),
          photos: Math.max(0, Number(saved._challengeJourney?.photos) || 0),
          voices: Math.max(0, Number(saved._challengeJourney?.voices) || 0)
        }
      };
    } catch (_) {
      return fallback;
    }
  }

  function deriveChallengeRecord() {
    return challengeSystem.getSubmissionHistory().reduce((record, submission) => {
      const slotIndex = challengeSystem.SLOT_IDS.indexOf(submission.slotId);
      if (slotIndex >= 0) record.fragments += slotFragmentTotal(slotIndex);
      if (submission.payload?.type === "photo") record.photos += 1;
      if (submission.payload?.type === "photo-set" && Array.isArray(submission.payload.sets)) {
        record.photos += submission.payload.sets.length;
      }
      if (submission.submitType === "voice" || ["voice", "interview"].includes(submission.payload?.type)) record.voices += 1;
      return record;
    }, { fragments: 0, photos: 0, voices: 0 });
  }

  function syncGlobalRecord() {
    const record = readGlobalRecord();
    const previous = record._challengeJourney || { fragments: 0, photos: 0, voices: 0 };
    const derived = deriveChallengeRecord();
    const next = {
      ...record,
      fragments: Math.max(0, Math.min(GLOBAL_FRAGMENT_TOTAL, record.fragments - previous.fragments + derived.fragments)),
      photos: Math.max(0, Math.min(99, record.photos - previous.photos + derived.photos)),
      voices: Math.max(0, Math.min(99, record.voices - previous.voices + derived.voices)),
      _challengeJourney: derived
    };
    try { localStorage.setItem(GLOBAL_RECORD_KEY, JSON.stringify(next)); } catch (_) {}
    renderGlobalRecord(next);
    return next;
  }

  function renderGlobalRecord(record = readGlobalRecord()) {
    el.recordFragmentCount.textContent = `${record.fragments}/${GLOBAL_FRAGMENT_TOTAL}`;
    el.recordPhotoCount.textContent = String(record.photos);
    el.recordVoiceCount.textContent = String(record.voices);
    el.fragmentRecord.setAttribute("aria-label", `全程碎片，已获得${record.fragments}枚，共${GLOBAL_FRAGMENT_TOTAL}枚`);
    el.photoRecord.setAttribute("aria-label", `旅行照片，${record.photos}张`);
    el.voiceRecord.setAttribute("aria-label", `旅行对话，${record.voices}条`);
  }

  async function completeTemplate(payload, context) {
    const current = assignmentAt(context.slotIndex);
    if (!current || current.assignmentId !== context.assignmentId) {
      throw new Error("这一关刚刚换过，请重新打开");
    }
    const challenge = challengeAt(context.slotIndex);
    const reward = fragmentRewards.payloadFor(challenge);

    const alreadyRewarded = isDone(progressAt(context.slotIndex));
    if (!alreadyRewarded) {
      try {
        challengeSystem.completeChallenge(activeDate, context.slotIndex, {
          ...payload,
          fragment: reward,
          fragmentAwardedAt: new Date().toISOString()
        });
      } catch (error) {
        throw new Error(error.message || "还没保存好");
      }
    }

    return {
      rewarded: !alreadyRewarded,
      amount: 1,
      reward
    };
  }

  function saveTemplateDraft(draft, context) {
    const current = assignmentAt(context.slotIndex);
    if (!current || current.assignmentId !== context.assignmentId) {
      throw new Error("这一关刚刚换过，请重新打开");
    }
    challengeSystem.saveDraft(activeDate, context.slotIndex, context.assignmentId, draft);
  }

  function clearReward() {
    clearTimeout(rewardTimer);
    rewardTimer = null;
    el.fragmentRecord.classList.remove("is-rewarding");
    el.levelLayer.querySelectorAll(".is-rewarding, .jfr-is-arriving").forEach((node) => {
      node.classList.remove("is-rewarding", "jfr-is-arriving");
    });
  }

  function showReward(reward) {
    clearReward();
    syncGlobalRecord();
    renderLevels();
    refreshMap();
    const cluster = el.levelLayer.querySelector(`.level-cluster[data-slot-index="${selectedSlot}"]`);
    const corner = cluster?.querySelector(".jfr-node-corner");
    if (cluster) cluster.classList.add("is-rewarding");
    if (corner) corner.classList.add("jfr-is-arriving");
    el.fragmentRecord.classList.add("is-rewarding");
    rewardTimer = window.setTimeout(() => {
      if (cluster) cluster.classList.remove("is-rewarding");
      if (corner) corner.classList.remove("jfr-is-arriving");
      el.fragmentRecord.classList.remove("is-rewarding");
      rewardTimer = null;
    }, 1150);
  }

  function openDatePopover() {
    el.popoverBackdrop.hidden = false;
    el.datePopover.hidden = false;
    el.dateTrigger.setAttribute("aria-expanded", "true");
  }

  function openModePopover() {
    el.popoverBackdrop.hidden = false;
    el.modePopover.hidden = false;
  }

  function closePopovers() {
    el.popoverBackdrop.hidden = true;
    el.datePopover.hidden = true;
    el.modePopover.hidden = true;
    el.dateTrigger.setAttribute("aria-expanded", "false");
  }

  function setMode(nextMode) {
    mode = aliases[nextMode] || "preview";
    const next = new URL(location.href);
    next.searchParams.set("state", modeQuery[mode]);
    history.replaceState({}, "", next);
    closePopovers();
    refreshMap();
    if (sheetOpen) refreshSheet();
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    el.tinyToast.textContent = message;
    el.tinyToast.hidden = false;
    toastTimer = setTimeout(() => { el.tinyToast.hidden = true; }, 2300);
  }

  document.body.dataset.activeDate = activeDate;
  el.dailyBackground.src = dailyMap.background;
  el.dailyBackground.alt = `${day.dateLabel}${day.pageTitle}关卡背景`;
  el.mapStage.dataset.background = dailyMap.background;
  el.mapStage.classList.toggle("is-august-eleven", activeDate === "2026-08-11");
  el.backButton.href = `../01-map-home/index-0811.html?at=${activeDate.slice(5).replace("-", "")}&build=${LAYOUT_BUILD}`;
  el.dateCity.textContent = routeLabel(day);
  el.dateLabel.textContent = day.dateLabel;
  el.dateTrigger.setAttribute("aria-label", `切换日期，当前是${day.dateLabel}，${routeLabel(day)}`);
  el.mapStage.setAttribute("aria-label", `${day.dateLabel}${day.pageTitle}每日旅行地图`);
  el.cityName.textContent = day.mapLabel;
  document.title = `${day.dateLabel} · ${day.pageTitle}`;

  el.dateTrigger.addEventListener("click", openDatePopover);
  el.modeTrigger.addEventListener("click", openModePopover);
  el.popoverBackdrop.addEventListener("click", closePopovers);
  el.dateClose.addEventListener("click", closePopovers);
  el.modeClose.addEventListener("click", closePopovers);
  el.modeGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-mode]");
    if (button) setMode(button.dataset.mode);
  });
  el.sheetClose.addEventListener("click", closeLevel);
  el.gameLevelClose.addEventListener("click", closeGameLevel);
  el.sheetBackdrop.addEventListener("click", closeLevel);
  el.interactionStage.addEventListener("click", (event) => {
    if (standaloneReward && event.target.closest(".jfr-pack-button")) collectStandaloneReward();
  });
  el.photoInput.addEventListener("change", () => {
    if (!el.photoInput.files.length) return;
    templateController.handlePhoto(el.photoInput.files[0]);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (gameOpen) closeGameLevel();
    else if (sheetOpen) closeLevel();
    else closePopovers();
  });

  window.addEventListener("message", (event) => {
    const validOrigin = location.protocol === "file:" ? event.origin === "null" : event.origin === location.origin;
    if (!gameOpen || !validOrigin || event.source !== el.gameLevelFrame.contentWindow) return;
    if (event.data?.type === "journey:game-complete") completeGameLevel(event.data.detail || {});
    if (event.data?.type === "journey:game-exit") closeGameLevel();
  });

  window.addEventListener("storage", (event) => {
    if (event.key === GLOBAL_RECORD_KEY) renderGlobalRecord();
  });
  challengeSystem.subscribe((event) => {
    if (event.type !== "external-change") return;
    syncGlobalRecord();
    renderLevels();
    refreshMap();
    if (sheetOpen) refreshSheet();
  });

  syncGlobalRecord();
  renderDates();
  renderLevels();
  refreshMap();
  if (params.get("open") === "1" || params.has("slot")) {
    window.setTimeout(() => openLevel(selectedSlot), 0);
  }
}());
