(function () {
  "use strict";

  const VERSION = 6;
  const ART_ROOT = "./assets/challenges/jiangxi-museum/tiger-shadow-case-v4";

  const ART = Object.freeze({
    briefing: `${ART_ROOT}/01-briefing-web.webp?v=20260810-oldstyle1`,
    tiger: `${ART_ROOT}/02-tiger-image2-web.webp?v=20260810-oldstyle1`,
    doubleface: `${ART_ROOT}/03-doubleface-image2-web.webp?v=20260810-oldstyle1`,
    jade: `${ART_ROOT}/04-jade-ring-image2-web.webp?v=20260810-oldstyle1`,
    mirror: `${ART_ROOT}/05-mirror-image2-web.webp?v=20260810-oldstyle1`,
    compare: `${ART_ROOT}/05-mirror-image2-web.webp?v=20260810-oldstyle1`,
    resolved: `${ART_ROOT}/06-finale-image2-web.webp?v=20260810-oldstyle1`
  });

  const AUDIO = Object.freeze({
    briefing: "tiger-shadow-briefing",
    tiger: "tiger-shadow-tiger",
    doubleface: "tiger-shadow-doubleface",
    jade: "tiger-shadow-jade",
    mirror: "tiger-shadow-mirror",
    resolved: "tiger-shadow-complete"
  });

  const PHASE_META = Object.freeze({
    briefing: Object.freeze({ step: 0, title: "虎王失影案" }),
    tiger: Object.freeze({ step: 1, title: "虎王验真" }),
    doubleface: Object.freeze({ step: 2, title: "双面守望" }),
    jade: Object.freeze({ step: 3, title: "完整玉环" }),
    mirror: Object.freeze({ step: 4, title: "日光铜镜" }),
    compare: Object.freeze({ step: 4, title: "真假对照" }),
    resolved: Object.freeze({ step: 4, title: "真影归档" })
  });

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isPreviewMode() {
    const state = new URLSearchParams(window.location.search).get("state");
    return !state || state === "pretrip" || state === "preview";
  }

  function create(options) {
    const stage = options.stage;
    const photoInput = options.photoInput;
    const onStateChange = options.onStateChange || function () {};
    const onComplete = options.onComplete || (async function () { return { rewarded: false }; });
    const onToast = options.onToast || function () {};
    const onReward = options.onReward || function () {};
    const onPlayHint = options.onPlayHint || function (_id, onEnded, onProgress) {
      if (typeof onProgress === "function") onProgress(1);
      if (typeof onEnded === "function") onEnded();
    };
    const onStopAudio = options.onStopAudio || function () {};
    const onSaveDraft = options.onSaveDraft || function () {};
    const onExit = options.onExit || function () {};
    const fragmentRewards = window.JourneyFragmentRewards || null;

    let current = null;
    let session = null;
    let transitionTimer = null;
    let exitTimer = null;

    function clearTimers() {
      clearTimeout(transitionTimer);
      clearTimeout(exitTimer);
      transitionTimer = null;
      exitTimer = null;
    }

    function setAudioProgress(value) {
      if (!stage) return;
      stage.style.setProperty("--hlc-audio-progress", String(Math.max(0, Math.min(1, Number(value) || 0))));
    }

    function stopAudio() {
      onStopAudio();
      setAudioProgress(0);
    }

    function playPhaseAudio(phase, onEnded) {
      const audioId = AUDIO[phase];
      if (!session || !audioId) {
        if (typeof onEnded === "function") onEnded();
        return;
      }
      const activeSession = session;
      stopAudio();
      onPlayHint(audioId, () => {
        if (session !== activeSession) return;
        setAudioProgress(1);
        if (typeof onEnded === "function") onEnded();
      }, (progress) => {
        if (session !== activeSession) return;
        setAudioProgress(progress);
      });
    }

    function getView() {
      if (!session) return { phase: "closed", managedFlow: true, taskVisible: false, stageVisible: false };
      return {
        template: "tiger-shadow-case-v6",
        phase: session.phase,
        managedFlow: true,
        taskVisible: false,
        taskDisabled: true,
        taskIcon: "",
        taskLabel: "",
        taskAria: "",
        tip: "",
        stageVisible: session.phase !== "listen"
      };
    }

    function notify() {
      render();
      onStateChange(getView());
    }

    function draftPhase(saved) {
      const allowed = new Set(["briefing", "tiger", "doubleface", "jade", "mirror", "compare"]);
      return allowed.has(saved?.phase) ? saved.phase : "briefing";
    }

    function saveDraft() {
      if (!session || !current || session.rewarded) return;
      try {
        onSaveDraft({
          type: "tiger-shadow-case-v6",
          challengeId: current.challenge.id,
          contentVersion: VERSION,
          phase: session.phase === "resolved" || session.phase === "fragment" ? "compare" : session.phase,
          missionAccepted: session.missionAccepted,
          tigerDone: session.tigerDone,
          doublefaceDone: session.doublefaceDone,
          jadeAccepted: session.jadeAccepted,
          mirrorAccepted: session.mirrorAccepted,
          jadePhoto: session.jadePhoto,
          mirrorPhoto: session.mirrorPhoto,
          updatedAt: new Date().toISOString()
        }, current);
      } catch (error) {
        onToast(error.message || "调查进度还没有存好");
      }
    }

    function blankSession(rewarded, phase) {
      return {
        phase: phase || "briefing",
        resumePhase: phase || "briefing",
        resumed: false,
        missionAccepted: false,
        tigerDone: false,
        tigerWrong: "",
        doublefaceDone: false,
        doublefaceWrong: "",
        jadeAccepted: false,
        jadePhoto: null,
        jadeStatus: "empty",
        mirrorAccepted: false,
        mirrorPhoto: null,
        mirrorStatus: "empty",
        compareRevealed: false,
        transitioning: false,
        rewarded: Boolean(rewarded),
        rewardedThisRun: false,
        rewardPayload: null,
        saving: false,
        collected: false,
        packing: false
      };
    }

    function open(context) {
      close();
      const saved = !context.rewarded
        && context.progress?.draft?.type === "tiger-shadow-case-v6"
        && context.progress.draft.challengeId === context.challenge.id
        && context.progress.draft.contentVersion === VERSION
        ? context.progress.draft
        : null;
      current = {
        challenge: context.challenge,
        assignmentId: context.assignmentId,
        slotIndex: context.slotIndex,
        activeDate: context.activeDate
      };
      const openingPhase = context.rewarded ? "briefing" : draftPhase(saved);
      session = blankSession(context.rewarded, openingPhase);
      session.resumePhase = openingPhase;
      session.resumed = Boolean(saved);
      session.missionAccepted = Boolean(saved?.missionAccepted);
      session.tigerDone = Boolean(saved?.tigerDone);
      session.doublefaceDone = Boolean(saved?.doublefaceDone);
      session.jadeAccepted = Boolean(saved?.jadeAccepted);
      session.jadePhoto = saved?.jadePhoto || null;
      session.jadeStatus = session.jadeAccepted ? "accepted" : "empty";
      session.mirrorAccepted = Boolean(saved?.mirrorAccepted);
      session.mirrorPhoto = saved?.mirrorPhoto || null;
      session.mirrorStatus = session.mirrorAccepted ? "accepted" : "empty";
      setAudioProgress(0);
      notify();
      if (!session.resumed || context.rewarded) playPhaseAudio(openingPhase);
    }

    function close() {
      clearTimers();
      stopAudio();
      current = null;
      session = null;
      if (stage) {
        stage.hidden = true;
        stage.replaceChildren();
        stage.removeAttribute("data-template");
        stage.removeAttribute("data-phase");
        stage.style.removeProperty("--hlc-audio-progress");
      }
    }

    function setPhase(phase, autoPlay) {
      if (!session) return;
      stopAudio();
      session.phase = phase;
      session.resumePhase = phase;
      session.transitioning = false;
      session.tigerWrong = "";
      session.doublefaceWrong = "";
      saveDraft();
      notify();
      if (autoPlay !== false && AUDIO[phase]) {
        transitionTimer = window.setTimeout(() => playPhaseAudio(phase), 100);
      }
    }

    function unlock() {
      if (!session || session.phase !== "listen") return;
      const phase = session.resumePhase || "briefing";
      session.phase = phase;
      notify();
      if (!session.resumed || phase === "briefing") {
        transitionTimer = window.setTimeout(() => playPhaseAudio(phase), 100);
      }
    }

    function restart() {
      if (!session) return;
      clearTimers();
      stopAudio();
      const rewarded = session.rewarded;
      session = blankSession(rewarded, "briefing");
      notify();
      transitionTimer = window.setTimeout(() => playPhaseAudio("briefing"), 100);
    }

    function shell(content, extraClass) {
      const meta = PHASE_META[session.phase] || PHASE_META.briefing;
      return `<section class="tsv4-case ${extraClass || ""}" data-tsv4-phase="${escapeHtml(session.phase)}" style="--tsv4-art:url('${escapeHtml(ART[session.phase] || ART.briefing)}')">
        <div class="tsv4-art" aria-hidden="true"></div><div class="tsv4-shade" aria-hidden="true"></div>
        <header class="tsv4-head">
          <div class="tsv4-name"><i aria-hidden="true">甲</i><strong>${escapeHtml(meta.title)}</strong></div>
          <div class="tsv4-head-actions"><b>${meta.step + 1}/5</b><button type="button" data-tsv4-audio aria-label="重听这一幕"><span aria-hidden="true">▶</span></button></div>
        </header>
        ${content}
      </section>`;
    }

    function renderBriefing() {
      return shell(`<main class="tsv4-bottom is-briefing"><div class="tsv4-seal" aria-hidden="true"><i></i><b>令</b></div><button class="tsv4-primary" type="button" data-tsv4-accept><span aria-hidden="true">◆</span>接令</button></main>`, "is-briefing");
    }

    function renderChoices(kind) {
      const wrong = kind === "tiger" ? session.tigerWrong : session.doublefaceWrong;
      return shell(`<main class="tsv4-bottom is-choice"><div class="tsv4-abc">${["A", "B", "C"].map((id) => `<button class="${wrong === id ? "is-wrong" : ""}" type="button" data-tsv4-${kind}="${id}" aria-label="选择${id}">${id}</button>`).join("")}</div></main>`, `is-${kind}`);
    }

    function renderPhoto(key) {
      const isJade = key === "jade";
      const status = session[`${key}Status`];
      let controls = "";
      if (status === "verifying") {
        controls = `<button class="tsv4-primary" type="button" disabled><i class="tsv4-spinner" aria-hidden="true"></i>核对中</button>`;
      } else if (status === "accepted") {
        controls = `<button class="tsv4-primary" type="button" disabled>已收录</button>`;
      } else if (status === "confirm") {
        controls = `<button class="tsv4-primary" type="button" data-tsv4-confirm="${key}">家长确认</button><button class="tsv4-retry" type="button" data-tsv4-photo="${key}" aria-label="重新拍照">↻</button>`;
      } else {
        const demoEnabled = isPreviewMode() && new URLSearchParams(window.location.search).get("demo") === "1";
        controls = `<button class="tsv4-primary" type="button" data-tsv4-photo="${key}"><span aria-hidden="true">●</span>拍照</button>${demoEnabled ? `<button class="tsv4-preview" type="button" data-tsv4-demo="${key}">预演</button>` : ""}`;
      }
      return shell(`<main class="tsv4-bottom is-photo"><div class="tsv4-actions">${controls}</div></main>`, `is-${key}`);
    }

    function renderCompare() {
      return shell(`<main class="tsv4-bottom is-compare">${session.compareRevealed ? `<div class="tsv4-scan" aria-label="正在完成真假对照"><i></i></div>` : `<button class="tsv4-primary" type="button" data-tsv4-reveal><span aria-hidden="true">◇</span>找到了</button>`}</main>`, "is-compare");
    }

    function renderResolved() {
      return shell(`<main class="tsv4-bottom is-resolved"><div class="tsv4-seal is-complete" aria-label="虎王真影已归档"><i></i><b>成</b></div></main>`, "is-resolved");
    }

    function renderFragment() {
      const award = fragmentRewards
        ? fragmentRewards.renderAward(current.challenge, {
            rewardedThisRun: session.rewardedThisRun,
            collected: session.collected,
            packing: session.packing
          })
        : `<div class="tsv4-fallback"><strong>虎王真影碎片</strong></div>`;
      return `<section class="tsv4-fragment">${award}<button class="tsv4-replay" type="button" data-tsv4-restart aria-label="重新体验虎王失影案">↻</button></section>`;
    }

    function render() {
      if (!stage || !session) return;
      stage.hidden = false;
      stage.dataset.template = "tiger-shadow-case-v6";
      stage.dataset.phase = session.phase;
      if (session.phase === "briefing") stage.innerHTML = renderBriefing();
      else if (session.phase === "tiger") stage.innerHTML = renderChoices("tiger");
      else if (session.phase === "doubleface") stage.innerHTML = renderChoices("doubleface");
      else if (session.phase === "jade") stage.innerHTML = renderPhoto("jade");
      else if (session.phase === "mirror") stage.innerHTML = renderPhoto("mirror");
      else if (session.phase === "compare") stage.innerHTML = renderCompare();
      else if (session.phase === "resolved") stage.innerHTML = renderResolved();
      else if (session.phase === "fragment") stage.innerHTML = renderFragment();
    }

    function acceptMission() {
      if (!session || session.phase !== "briefing") return;
      session.missionAccepted = true;
      setPhase("tiger", true);
    }

    function answerTiger(id) {
      if (!session || session.phase !== "tiger" || session.transitioning) return;
      if (id !== "A") {
        session.tigerWrong = id;
        notify();
        onToast("两处细节要同时正确，再听一次");
        transitionTimer = window.setTimeout(() => {
          if (!session || session.phase !== "tiger") return;
          session.tigerWrong = "";
          notify();
          playPhaseAudio("tiger");
        }, 620);
        return;
      }
      session.tigerDone = true;
      session.transitioning = true;
      saveDraft();
      transitionTimer = window.setTimeout(() => setPhase("doubleface", true), 700);
    }

    function answerDoubleface(id) {
      if (!session || session.phase !== "doubleface" || session.transitioning) return;
      if (id !== "A") {
        session.doublefaceWrong = id;
        notify();
        onToast("想一想：怎样同时看住前面和后面？");
        transitionTimer = window.setTimeout(() => {
          if (!session || session.phase !== "doubleface") return;
          session.doublefaceWrong = "";
          notify();
          playPhaseAudio("doubleface");
        }, 620);
        return;
      }
      session.doublefaceDone = true;
      session.transitioning = true;
      saveDraft();
      transitionTimer = window.setTimeout(() => setPhase("jade", true), 700);
    }

    function choosePhoto(key) {
      if (!session || session.phase !== key || !photoInput || session[`${key}Status`] === "verifying") return;
      photoInput.value = "";
      photoInput.dataset.tigerCasePhoto = key;
      photoInput.click();
    }

    async function verifyPhoto(key, file) {
      const verifier = window.JourneyImageVerifier;
      if (!verifier) return null;
      const payload = {
        file,
        challengeId: "artifact-use",
        target: key === "jade" ? "jade-figure-with-complete-ring" : "han-bronze-mirror"
      };
      if (typeof verifier === "function") return verifier(payload);
      if (typeof verifier.verify === "function") return verifier.verify(payload);
      return null;
    }

    async function handlePhoto(file) {
      if (!session || !file) return;
      const key = session.phase === "jade" || session.phase === "mirror" ? session.phase : photoInput?.dataset?.tigerCasePhoto;
      if (key !== "jade" && key !== "mirror") return;
      if (!String(file.type || "").startsWith("image/")) {
        onToast("请选择一张照片");
        return;
      }
      session[`${key}Photo`] = {
        name: file.name || `${key}-evidence.jpg`,
        mime: file.type || "image/jpeg",
        size: Number(file.size) || 0,
        capturedAt: new Date().toISOString()
      };
      session[`${key}Status`] = "verifying";
      notify();
      let result = null;
      try {
        result = await verifyPhoto(key, file);
      } catch (error) {
        result = { accepted: false, message: error.message || "识别暂时没有连上" };
      }
      if (!session || session.phase !== key) return;
      if (result && (result.accepted === true || result.ok === true)) return acceptPhoto(key);
      if (result && (result.accepted === false || result.ok === false) && Number(result.confidence || 0) >= 0.72) {
        session[`${key}Status`] = "empty";
        notify();
        onToast(result.message || "这张没有拍到任务目标，可以重拍");
        return;
      }
      session[`${key}Status`] = "confirm";
      notify();
      onToast("识别没有把握，交给家长确认");
    }

    function useDemoPhoto(key) {
      if (!session || session.phase !== key) return;
      session[`${key}Photo`] = {
        name: `行前预演-${key}`,
        mime: "image/webp",
        size: 0,
        capturedAt: new Date().toISOString(),
        demo: true
      };
      session[`${key}Status`] = "confirm";
      notify();
    }

    function acceptPhoto(key) {
      if (!session || session.phase !== key || session.transitioning) return;
      session[`${key}Accepted`] = true;
      session[`${key}Status`] = "accepted";
      session.transitioning = true;
      saveDraft();
      notify();
      transitionTimer = window.setTimeout(() => setPhase(key === "jade" ? "mirror" : "compare", key === "jade"), 780);
    }

    function revealCompare() {
      if (!session || session.phase !== "compare" || session.compareRevealed) return;
      session.compareRevealed = true;
      notify();
      transitionTimer = window.setTimeout(resolveCase, 1200);
    }

    function resolveCase() {
      if (!session) return;
      session.phase = "resolved";
      session.resumePhase = "resolved";
      session.transitioning = false;
      notify();
      playPhaseAudio("resolved", completeAndReveal);
    }

    async function completeAndReveal() {
      if (!session || !current || session.saving || session.phase === "fragment") return;
      if (session.rewarded) {
        session.rewardedThisRun = false;
        session.rewardPayload = fragmentRewards?.payloadFor(current.challenge) || null;
        session.phase = "fragment";
        notify();
        return;
      }
      const activeSession = session;
      const activeCurrent = current;
      session.saving = true;
      let result;
      try {
        result = await onComplete({
          type: "tiger-shadow-case-v6",
          contentVersion: VERSION,
          evidence: {
            tigerAnswer: "A",
            doublefaceAnswer: "A",
            jadePhoto: session.jadePhoto,
            mirrorPhoto: session.mirrorPhoto,
            route: ["3F-tiger", "3F-doubleface", "3F-jade", "2F-mirror"]
          },
          completedAt: new Date().toISOString()
        }, current);
      } catch (error) {
        if (session !== activeSession || current !== activeCurrent) return;
        session.saving = false;
        session.phase = "compare";
        session.compareRevealed = true;
        notify();
        onToast(error.message || "案卷没有存好，再试一次");
        return;
      }
      if (session !== activeSession || current !== activeCurrent) return;
      session.saving = false;
      session.rewarded = true;
      session.rewardedThisRun = Boolean(result?.rewarded);
      session.rewardPayload = result?.reward || fragmentRewards?.payloadFor(current.challenge) || null;
      session.phase = "fragment";
      notify();
    }

    function collectFragment() {
      if (!session || session.phase !== "fragment" || session.packing || session.collected) return;
      const activeSession = session;
      const activeCurrent = current;
      const reward = session.rewardPayload || fragmentRewards?.payloadFor(current.challenge) || null;
      session.packing = true;
      notify();
      exitTimer = window.setTimeout(() => {
        if (session !== activeSession || current !== activeCurrent) return;
        session.collected = true;
        session.packing = false;
        onExit();
        onReward(reward);
      }, 650);
    }

    function handleClick(event) {
      if (!session) return;
      if (event.target.closest("[data-tsv4-audio]")) return playPhaseAudio(session.phase);
      if (event.target.closest("[data-tsv4-accept]")) return acceptMission();
      const tiger = event.target.closest("[data-tsv4-tiger]");
      if (tiger) return answerTiger(tiger.dataset.tsv4Tiger);
      const doubleface = event.target.closest("[data-tsv4-doubleface]");
      if (doubleface) return answerDoubleface(doubleface.dataset.tsv4Doubleface);
      const photo = event.target.closest("[data-tsv4-photo]");
      if (photo) return choosePhoto(photo.dataset.tsv4Photo);
      const demo = event.target.closest("[data-tsv4-demo]");
      if (demo) return useDemoPhoto(demo.dataset.tsv4Demo);
      const confirm = event.target.closest("[data-tsv4-confirm]");
      if (confirm) return acceptPhoto(confirm.dataset.tsv4Confirm);
      if (event.target.closest("[data-tsv4-reveal]")) return revealCompare();
      if (event.target.closest("[data-collect-fragment]")) return collectFragment();
      if (event.target.closest("[data-tsv4-restart]")) return restart();
    }

    stage.addEventListener("click", handleClick);

    return { open, close, unlock, restart, handlePhoto, handlePrimary() {}, getView };
  }

  window.JourneyHanLampCaseV2 = Object.freeze({
    VERSION,
    create,
    isEnabled(challenge) {
      return challenge?.id === "artifact-use"
        && new URLSearchParams(window.location.search).get("hanLamp") !== "classic";
    }
  });
}());
