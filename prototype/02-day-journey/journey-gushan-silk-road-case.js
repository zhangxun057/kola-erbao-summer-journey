(function () {
  "use strict";

  const VERSION = 1;
  const ART_ROOT = "./assets/challenges/gushan-museum/image2-v1";
  const ART = Object.freeze({
    briefing: `${ART_ROOT}/01-briefing-web.webp?v=20260810-gushan2`,
    warrior: `${ART_ROOT}/02-golden-warrior-web.webp?v=20260810-gushan2`,
    goat: `${ART_ROOT}/03-double-headed-goat-web.webp?v=20260810-gushan2`,
    belt: `${ART_ROOT}/04-belt-fragment-web.webp?v=20260810-gushan2`,
    complete: `${ART_ROOT}/05-three-marks-complete-web.webp?v=20260810-gushan2`
  });

  const AUDIO = Object.freeze({
    briefing: "gushan-silk-briefing",
    warrior: "gushan-silk-warrior",
    goat: "gushan-silk-goat",
    belt: "gushan-silk-belt",
    complete: "gushan-silk-complete"
  });

  const PHASE_META = Object.freeze({
    briefing: Object.freeze({ step: 0, title: "丝路印记案" }),
    warrior: Object.freeze({ step: 1, title: "金人留影" }),
    goat: Object.freeze({ step: 2, title: "双角之间" }),
    belt: Object.freeze({ step: 3, title: "腰带上的故事" }),
    complete: Object.freeze({ step: 4, title: "三枚印记合图" })
  });

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function demoEnabled() {
    return new URLSearchParams(window.location.search).get("demo") === "1";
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
      stage.style.setProperty("--gsv-audio-progress", String(Math.max(0, Math.min(1, Number(value) || 0))));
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
        template: "gushan-silk-road-case-v1",
        phase: session.phase,
        managedFlow: true,
        taskVisible: false,
        taskDisabled: true,
        taskIcon: "",
        taskLabel: "",
        taskAria: "",
        tip: "",
        stageVisible: true
      };
    }

    function notify() {
      render();
      onStateChange(getView());
    }

    function draftPhase(saved) {
      const allowed = new Set(["briefing", "warrior", "goat", "belt"]);
      return allowed.has(saved?.phase) ? saved.phase : "briefing";
    }

    function saveDraft() {
      if (!session || !current || session.rewarded) return;
      try {
        onSaveDraft({
          type: "gushan-silk-road-case-v1",
          challengeId: current.challenge.id,
          contentVersion: VERSION,
          phase: session.phase === "complete" || session.phase === "fragment" ? "belt" : session.phase,
          warriorAccepted: session.warriorAccepted,
          warriorPhoto: session.warriorPhoto,
          goatDone: session.goatDone,
          beltDone: session.beltDone,
          updatedAt: new Date().toISOString()
        }, current);
      } catch (error) {
        onToast(error.message || "调查进度没有存好");
      }
    }

    function blankSession(rewarded, phase) {
      return {
        phase: phase || "briefing",
        resumePhase: phase || "briefing",
        resumed: false,
        missionAccepted: false,
        warriorAccepted: false,
        warriorPhoto: null,
        warriorStatus: "empty",
        goatDone: false,
        goatWrong: "",
        beltDone: false,
        beltWrong: "",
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
        && context.progress?.draft?.type === "gushan-silk-road-case-v1"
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
      session.warriorAccepted = Boolean(saved?.warriorAccepted);
      session.warriorPhoto = saved?.warriorPhoto || null;
      session.warriorStatus = session.warriorAccepted ? "accepted" : "empty";
      session.goatDone = Boolean(saved?.goatDone);
      session.beltDone = Boolean(saved?.beltDone);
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
        stage.style.removeProperty("--gsv-audio-progress");
      }
    }

    function setPhase(phase, autoPlay = true) {
      if (!session) return;
      stopAudio();
      session.phase = phase;
      session.resumePhase = phase;
      session.transitioning = false;
      session.goatWrong = "";
      session.beltWrong = "";
      saveDraft();
      notify();
      if (autoPlay && AUDIO[phase]) {
        transitionTimer = window.setTimeout(() => playPhaseAudio(phase, phase === "complete" ? resolveCase : undefined), 80);
      }
    }

    function restart() {
      if (!session) return;
      clearTimers();
      stopAudio();
      const rewarded = session.rewarded;
      session = blankSession(rewarded, "briefing");
      notify();
      playPhaseAudio("briefing");
    }

    function shell(content, extraClass) {
      const meta = PHASE_META[session.phase] || PHASE_META.briefing;
      return `<section class="gsv1-case ${extraClass || ""}" data-gsv1-phase="${escapeHtml(session.phase)}" style="--gsv-art:url('${escapeHtml(ART[session.phase] || ART.briefing)}')">
        <div class="gsv1-art" aria-hidden="true"></div><div class="gsv1-shade" aria-hidden="true"></div>
        <header class="gsv1-head">
          <div class="gsv1-name"><i aria-hidden="true">甲</i><strong>${escapeHtml(meta.title)}</strong></div>
          <div class="gsv1-head-actions"><b>${meta.step + 1}/5</b><button type="button" data-gsv1-audio aria-label="重听这一幕"><span aria-hidden="true">▶</span></button></div>
        </header>
        ${content}
      </section>`;
    }

    function renderBriefing() {
      return shell(`<main class="gsv1-bottom is-briefing"><div class="gsv1-seal" aria-hidden="true"><i></i><b>印</b></div><button class="gsv1-primary" type="button" data-gsv1-accept><span aria-hidden="true">◆</span>接令</button></main>`, "is-briefing");
    }

    function renderChoice(kind) {
      const wrong = kind === "goat" ? session.goatWrong : session.beltWrong;
      return shell(`<main class="gsv1-bottom is-choice"><div class="gsv1-abc">${["A", "B", "C"].map((id) => `<button class="${wrong === id ? "is-wrong" : ""}" type="button" data-gsv1-${kind}="${id}" aria-label="选择${id}">${id}</button>`).join("")}</div></main>`, `is-${kind}`);
    }

    function renderWarrior() {
      const status = session.warriorStatus;
      let controls = "";
      if (status === "verifying") {
        controls = `<button class="gsv1-primary" type="button" disabled><i class="gsv1-spinner" aria-hidden="true"></i>核对中</button>`;
      } else if (status === "accepted") {
        controls = `<button class="gsv1-primary" type="button" disabled>已收录</button>`;
      } else if (status === "confirm") {
        controls = `<button class="gsv1-primary" type="button" data-gsv1-confirm>家长确认</button><button class="gsv1-retry" type="button" data-gsv1-photo aria-label="重新拍照">↻</button>`;
      } else {
        controls = `<button class="gsv1-primary" type="button" data-gsv1-photo><span aria-hidden="true">●</span>拍照</button>${demoEnabled() ? `<button class="gsv1-preview" type="button" data-gsv1-demo>预演</button>` : ""}`;
      }
      return shell(`<main class="gsv1-bottom is-photo"><div class="gsv1-actions">${controls}</div></main>`, "is-warrior");
    }

    function renderComplete() {
      return shell(`<main class="gsv1-bottom is-complete"><div class="gsv1-seal is-complete" aria-label="丝路印记已合图"><i></i><b>成</b></div></main>`, "is-complete");
    }

    function renderFragment() {
      const award = fragmentRewards
        ? fragmentRewards.renderAward(current.challenge, {
            rewardedThisRun: session.rewardedThisRun,
            collected: session.collected,
            packing: session.packing
          })
        : `<div class="gsv1-fallback"><strong>丝路印记碎片</strong></div>`;
      return `<section class="gsv1-fragment">${award}<button class="gsv1-replay" type="button" data-gsv1-restart aria-label="重新体验丝路印记案">↻</button></section>`;
    }

    function render() {
      if (!stage || !session) return;
      stage.hidden = false;
      stage.dataset.template = "gushan-silk-road-case-v1";
      stage.dataset.phase = session.phase;
      if (session.phase === "briefing") stage.innerHTML = renderBriefing();
      else if (session.phase === "warrior") stage.innerHTML = renderWarrior();
      else if (session.phase === "goat") stage.innerHTML = renderChoice("goat");
      else if (session.phase === "belt") stage.innerHTML = renderChoice("belt");
      else if (session.phase === "complete") stage.innerHTML = renderComplete();
      else if (session.phase === "fragment") stage.innerHTML = renderFragment();
    }

    function acceptMission() {
      if (!session || session.phase !== "briefing") return;
      session.missionAccepted = true;
      setPhase("warrior", true);
    }

    function answer(kind, id) {
      if (!session || session.transitioning) return;
      const isGoat = kind === "goat";
      if (session.phase !== kind || (kind !== "goat" && kind !== "belt")) return;
      const correct = isGoat ? "B" : "A";
      const wrongKey = isGoat ? "goatWrong" : "beltWrong";
      if (id !== correct) {
        session[wrongKey] = id;
        notify();
        transitionTimer = window.setTimeout(() => {
          if (!session || session.phase !== kind) return;
          session[wrongKey] = "";
          notify();
          playPhaseAudio(kind);
        }, 500);
        return;
      }
      session[isGoat ? "goatDone" : "beltDone"] = true;
      session.transitioning = true;
      saveDraft();
      transitionTimer = window.setTimeout(() => setPhase(isGoat ? "belt" : "complete", true), 650);
    }

    function choosePhoto() {
      if (!session || session.phase !== "warrior" || !photoInput || session.warriorStatus === "verifying") return;
      photoInput.value = "";
      photoInput.dataset.gushanPhoto = "warrior";
      photoInput.click();
    }

    async function verifyPhoto(file) {
      const verifier = window.JourneyImageVerifier;
      if (!verifier) return null;
      const payload = { file, challengeId: "gushan-museum", target: "gushan-golden-warrior" };
      if (typeof verifier === "function") return verifier(payload);
      if (typeof verifier.verify === "function") return verifier.verify(payload);
      return null;
    }

    async function handlePhoto(file) {
      if (!session || session.phase !== "warrior" || !file) return;
      if (!String(file.type || "").startsWith("image/")) {
        onToast("请选择一张照片");
        return;
      }
      session.warriorPhoto = { name: file.name || "金人武士.jpg", mime: file.type || "image/jpeg", size: Number(file.size) || 0, capturedAt: new Date().toISOString() };
      session.warriorStatus = "verifying";
      notify();
      let result = null;
      try { result = await verifyPhoto(file); }
      catch (error) { result = { accepted: false, message: error.message || "识别暂时没有连上" }; }
      if (!session || session.phase !== "warrior") return;
      if (result && (result.accepted === true || result.ok === true)) return acceptPhoto();
      if (result && (result.accepted === false || result.ok === false) && Number(result.confidence || 0) >= 0.72) {
        session.warriorStatus = "empty";
        notify();
        onToast(result.message || "这张没有拍到目标，可以重拍");
        return;
      }
      session.warriorStatus = "confirm";
      notify();
    }

    function useDemoPhoto() {
      if (!session || session.phase !== "warrior" || !demoEnabled()) return;
      session.warriorPhoto = { name: "行前预演-金人武士", mime: "image/webp", size: 0, capturedAt: new Date().toISOString(), demo: true };
      session.warriorStatus = "confirm";
      notify();
    }

    function acceptPhoto() {
      if (!session || session.phase !== "warrior" || session.transitioning) return;
      session.warriorAccepted = true;
      session.warriorStatus = "accepted";
      session.transitioning = true;
      saveDraft();
      notify();
      transitionTimer = window.setTimeout(() => setPhase("goat", true), 700);
    }

    function resolveCase() {
      if (!session || session.phase !== "complete") return;
      if (session.saving) return;
      const activeSession = session;
      const activeCurrent = current;
      if (session.rewarded) {
        session.rewardedThisRun = false;
        session.rewardPayload = fragmentRewards?.payloadFor(current.challenge) || null;
        session.phase = "fragment";
        notify();
        return;
      }
      session.saving = true;
      onComplete({
        type: "photo",
        flow: "gushan-silk-road-case-v1",
        contentVersion: VERSION,
        evidence: { warriorPhoto: session.warriorPhoto, goatAnswer: "B", beltAnswer: "A", route: ["warrior", "goat", "belt"] },
        completedAt: new Date().toISOString()
      }, current).then((result) => {
        if (session !== activeSession || current !== activeCurrent) return;
        session.saving = false;
        session.rewarded = true;
        session.rewardedThisRun = Boolean(result?.rewarded);
        session.rewardPayload = result?.reward || fragmentRewards?.payloadFor(current.challenge) || null;
        session.phase = "fragment";
        notify();
      }).catch((error) => {
        if (session !== activeSession || current !== activeCurrent) return;
        session.saving = false;
        onToast(error.message || "案卷没有存好，请再试一次");
      });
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
      if (event.target.closest("[data-gsv1-audio]")) return playPhaseAudio(session.phase, session.phase === "complete" ? resolveCase : undefined);
      if (event.target.closest("[data-gsv1-accept]")) return acceptMission();
      if (event.target.closest("[data-gsv1-photo]")) return choosePhoto();
      if (event.target.closest("[data-gsv1-demo]")) return useDemoPhoto();
      if (event.target.closest("[data-gsv1-confirm]")) return acceptPhoto();
      const goat = event.target.closest("[data-gsv1-goat]");
      if (goat) return answer("goat", goat.dataset.gsv1Goat);
      const belt = event.target.closest("[data-gsv1-belt]");
      if (belt) return answer("belt", belt.dataset.gsv1Belt);
      if (event.target.closest("[data-collect-fragment]")) return collectFragment();
      if (event.target.closest("[data-gsv1-restart]")) return restart();
    }

    stage.addEventListener("click", handleClick);

    return { open, close, unlock() {}, restart, handlePhoto, handlePrimary() {}, getView };
  }

  window.JourneyGushanSilkRoadCase = Object.freeze({
    VERSION,
    create,
    isEnabled(challenge) {
      return challenge?.id === "gushan-museum"
        && new URLSearchParams(window.location.search).get("gushanCase") !== "classic";
    }
  });
}());
