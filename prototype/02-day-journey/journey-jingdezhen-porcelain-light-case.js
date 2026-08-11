(function () {
  "use strict";

  const VERSION = 1;
  const ART_ROOT = "./assets/challenges/jingdezhen-museum/image2-v1";
  const ART = Object.freeze({
    briefing: `${ART_ROOT}/01-briefing-web.webp?v=20260810-jdz2`,
    bluewhite: `${ART_ROOT}/02-blue-white-meiping-web.webp?v=20260810-jdz2`,
    cloud: `${ART_ROOT}/03-cloud-ear-meiping-web.webp?v=20260810-jdz2`,
    arhat: `${ART_ROOT}/04-thinking-arhat-web.webp?v=20260810-jdz2`,
    complete: `${ART_ROOT}/05-porcelain-light-complete-web.webp?v=20260810-jdz2`
  });

  const AUDIO = Object.freeze({
    briefing: "jdz-light-briefing",
    bluewhite: "jdz-light-bluewhite",
    cloud: "jdz-light-cloud",
    arhat: "jdz-light-arhat",
    complete: "jdz-light-complete"
  });

  const PHASE_META = Object.freeze({
    briefing: Object.freeze({ step: 0, title: "千年瓷光案" }),
    bluewhite: Object.freeze({ step: 1, title: "青花坐标" }),
    cloud: Object.freeze({ step: 2, title: "云耳验真" }),
    arhat: Object.freeze({ step: 3, title: "瓷中神情" }),
    complete: Object.freeze({ step: 4, title: "千年瓷光归档" })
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
      stage.style.setProperty("--jcv1-audio-progress", String(Math.max(0, Math.min(1, Number(value) || 0))));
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
        template: "jingdezhen-porcelain-light-case-v1",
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
      const allowed = new Set(["briefing", "bluewhite", "cloud", "arhat"]);
      return allowed.has(saved?.phase) ? saved.phase : "briefing";
    }

    function saveDraft() {
      if (!session || !current || session.rewarded) return;
      try {
        onSaveDraft({
          type: "jingdezhen-porcelain-light-case-v1",
          challengeId: current.challenge.id,
          contentVersion: VERSION,
          phase: session.phase === "complete" || session.phase === "fragment" ? "arhat" : session.phase,
          missionAccepted: session.missionAccepted,
          bluewhiteAccepted: session.bluewhiteAccepted,
          bluewhitePhoto: session.bluewhitePhoto,
          cloudDone: session.cloudDone,
          arhatDone: session.arhatDone,
          updatedAt: new Date().toISOString()
        }, current);
      } catch (error) {
        onToast(error.message || "调查进度没有存好");
      }
    }

    function blankSession(rewarded, phase) {
      return {
        phase: phase || "briefing",
        resumed: false,
        missionAccepted: false,
        bluewhiteAccepted: false,
        bluewhitePhoto: null,
        bluewhiteStatus: "empty",
        cloudDone: false,
        cloudWrong: "",
        arhatDone: false,
        arhatWrong: "",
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
        && context.progress?.draft?.type === "jingdezhen-porcelain-light-case-v1"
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
      session.resumed = Boolean(saved);
      session.missionAccepted = Boolean(saved?.missionAccepted);
      session.bluewhiteAccepted = Boolean(saved?.bluewhiteAccepted);
      session.bluewhitePhoto = saved?.bluewhitePhoto || null;
      session.bluewhiteStatus = session.bluewhiteAccepted ? "accepted" : "empty";
      session.cloudDone = Boolean(saved?.cloudDone);
      session.arhatDone = Boolean(saved?.arhatDone);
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
        stage.style.removeProperty("--jcv1-audio-progress");
      }
    }

    function setPhase(phase, autoPlay = true) {
      if (!session) return;
      stopAudio();
      session.phase = phase;
      session.transitioning = false;
      session.cloudWrong = "";
      session.arhatWrong = "";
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
      return `<section class="jcv1-case ${extraClass || ""}" data-jcv1-phase="${escapeHtml(session.phase)}" style="--jcv1-art:url('${escapeHtml(ART[session.phase] || ART.briefing)}')">
        <div class="jcv1-art" aria-hidden="true"></div><div class="jcv1-shade" aria-hidden="true"></div>
        <header class="jcv1-head">
          <div class="jcv1-name"><i aria-hidden="true">甲</i><strong>${escapeHtml(meta.title)}</strong></div>
          <div class="jcv1-head-actions"><b>${meta.step + 1}/5</b><button type="button" data-jcv1-audio aria-label="重听这一幕"><span aria-hidden="true">▶</span></button></div>
        </header>
        ${content}
      </section>`;
    }

    function renderBriefing() {
      return shell(`<main class="jcv1-bottom is-briefing"><div class="jcv1-seal" aria-hidden="true"><i></i><b>瓷</b></div><button class="jcv1-primary" type="button" data-jcv1-accept><span aria-hidden="true">◆</span>接令</button></main>`, "is-briefing");
    }

    function renderChoice(kind) {
      const wrong = kind === "cloud" ? session.cloudWrong : session.arhatWrong;
      return shell(`<main class="jcv1-bottom is-choice"><div class="jcv1-abc">${["A", "B", "C"].map((id) => `<button class="${wrong === id ? "is-wrong" : ""}" type="button" data-jcv1-${kind}="${id}" aria-label="选择${id}">${id}</button>`).join("")}</div></main>`, `is-${kind}`);
    }

    function renderBluewhite() {
      const status = session.bluewhiteStatus;
      let controls = "";
      if (status === "verifying") {
        controls = `<button class="jcv1-primary" type="button" disabled><i class="jcv1-spinner" aria-hidden="true"></i>核对中</button>`;
      } else if (status === "accepted") {
        controls = `<button class="jcv1-primary" type="button" disabled>已收录</button>`;
      } else if (status === "confirm") {
        controls = `<button class="jcv1-primary" type="button" data-jcv1-confirm>家长确认</button><button class="jcv1-retry" type="button" data-jcv1-photo aria-label="重新拍照">↻</button>`;
      } else {
        controls = `<button class="jcv1-primary" type="button" data-jcv1-photo><span aria-hidden="true">●</span>拍照</button>${demoEnabled() ? `<button class="jcv1-preview" type="button" data-jcv1-demo>预演</button>` : ""}`;
      }
      return shell(`<main class="jcv1-bottom is-photo"><div class="jcv1-actions">${controls}</div></main>`, "is-bluewhite");
    }

    function renderComplete() {
      return shell(`<main class="jcv1-bottom is-complete"><div class="jcv1-seal is-complete" aria-label="千年瓷光已归档"><i></i><b>成</b></div></main>`, "is-complete");
    }

    function renderFragment() {
      const award = fragmentRewards
        ? fragmentRewards.renderAward(current.challenge, {
            rewardedThisRun: session.rewardedThisRun,
            collected: session.collected,
            packing: session.packing
          })
        : `<div class="jcv1-fallback"><strong>千年瓷光碎片</strong></div>`;
      return `<section class="jcv1-fragment">${award}<button class="jcv1-replay" type="button" data-jcv1-restart aria-label="重新体验千年瓷光案">↻</button></section>`;
    }

    function render() {
      if (!stage || !session) return;
      stage.hidden = false;
      stage.dataset.template = "jingdezhen-porcelain-light-case-v1";
      stage.dataset.phase = session.phase;
      if (session.phase === "briefing") stage.innerHTML = renderBriefing();
      else if (session.phase === "bluewhite") stage.innerHTML = renderBluewhite();
      else if (session.phase === "cloud") stage.innerHTML = renderChoice("cloud");
      else if (session.phase === "arhat") stage.innerHTML = renderChoice("arhat");
      else if (session.phase === "complete") stage.innerHTML = renderComplete();
      else if (session.phase === "fragment") stage.innerHTML = renderFragment();
    }

    function acceptMission() {
      if (!session || session.phase !== "briefing") return;
      session.missionAccepted = true;
      setPhase("bluewhite", true);
    }

    function answer(kind, id) {
      if (!session || session.phase !== kind || session.transitioning) return;
      const isCloud = kind === "cloud";
      const correct = isCloud ? "A" : "B";
      const wrongKey = isCloud ? "cloudWrong" : "arhatWrong";
      if (id !== correct) {
        session[wrongKey] = id;
        notify();
        transitionTimer = window.setTimeout(() => {
          if (!session || session.phase !== kind) return;
          session[wrongKey] = "";
          notify();
          playPhaseAudio(kind);
        }, 520);
        return;
      }
      session[isCloud ? "cloudDone" : "arhatDone"] = true;
      session.transitioning = true;
      saveDraft();
      transitionTimer = window.setTimeout(() => setPhase(isCloud ? "arhat" : "complete", true), 680);
    }

    function choosePhoto() {
      if (!session || session.phase !== "bluewhite" || !photoInput || session.bluewhiteStatus === "verifying") return;
      photoInput.value = "";
      photoInput.dataset.jingdezhenPhoto = "bluewhite";
      photoInput.click();
    }

    async function verifyPhoto(file) {
      const verifier = window.JourneyImageVerifier;
      if (!verifier) return null;
      const payload = { file, challengeId: "ceramic-pattern", target: "jingdezhen-yuan-blue-white-meiping" };
      if (typeof verifier === "function") return verifier(payload);
      if (typeof verifier.verify === "function") return verifier.verify(payload);
      return null;
    }

    async function handlePhoto(file) {
      if (!session || session.phase !== "bluewhite" || !file) return;
      if (!String(file.type || "").startsWith("image/")) {
        onToast("请选择一张照片");
        return;
      }
      session.bluewhitePhoto = {
        name: file.name || "元青花梅瓶.jpg",
        mime: file.type || "image/jpeg",
        size: Number(file.size) || 0,
        capturedAt: new Date().toISOString()
      };
      session.bluewhiteStatus = "verifying";
      notify();
      let result = null;
      try { result = await verifyPhoto(file); }
      catch (error) { result = { accepted: false, message: error.message || "识别暂时没有连上" }; }
      if (!session || session.phase !== "bluewhite") return;
      if (result && (result.accepted === true || result.ok === true)) return acceptPhoto();
      if (result && (result.accepted === false || result.ok === false) && Number(result.confidence || 0) >= 0.72) {
        session.bluewhiteStatus = "empty";
        notify();
        onToast(result.message || "这张没有拍到目标，可以重拍");
        return;
      }
      session.bluewhiteStatus = "confirm";
      notify();
    }

    function useDemoPhoto() {
      if (!session || session.phase !== "bluewhite" || !demoEnabled()) return;
      session.bluewhitePhoto = {
        name: "行前预演-元青花梅瓶",
        mime: "image/webp",
        size: 0,
        capturedAt: new Date().toISOString(),
        demo: true
      };
      session.bluewhiteStatus = "confirm";
      notify();
    }

    function acceptPhoto() {
      if (!session || session.phase !== "bluewhite" || session.transitioning) return;
      session.bluewhiteAccepted = true;
      session.bluewhiteStatus = "accepted";
      session.transitioning = true;
      saveDraft();
      notify();
      transitionTimer = window.setTimeout(() => setPhase("cloud", true), 700);
    }

    function resolveCase() {
      if (!session || session.phase !== "complete" || session.saving) return;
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
        flow: "jingdezhen-porcelain-light-case-v1",
        contentVersion: VERSION,
        evidence: {
          bluewhitePhoto: session.bluewhitePhoto,
          cloudAnswer: "A",
          arhatAnswer: "B",
          route: ["basic-display-yuan", "basic-display-qing", "7F-hall-5"]
        },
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
      if (event.target.closest("[data-jcv1-audio]")) return playPhaseAudio(session.phase, session.phase === "complete" ? resolveCase : undefined);
      if (event.target.closest("[data-jcv1-accept]")) return acceptMission();
      if (event.target.closest("[data-jcv1-photo]")) return choosePhoto();
      if (event.target.closest("[data-jcv1-demo]")) return useDemoPhoto();
      if (event.target.closest("[data-jcv1-confirm]")) return acceptPhoto();
      const cloud = event.target.closest("[data-jcv1-cloud]");
      if (cloud) return answer("cloud", cloud.dataset.jcv1Cloud);
      const arhat = event.target.closest("[data-jcv1-arhat]");
      if (arhat) return answer("arhat", arhat.dataset.jcv1Arhat);
      if (event.target.closest("[data-collect-fragment]")) return collectFragment();
      if (event.target.closest("[data-jcv1-restart]")) return restart();
    }

    stage.addEventListener("click", handleClick);

    return { open, close, unlock() {}, restart, handlePhoto, handlePrimary() {}, getView };
  }

  window.JourneyJingdezhenPorcelainLightCase = Object.freeze({
    VERSION,
    create,
    isEnabled(challenge) {
      return challenge?.id === "ceramic-pattern"
        && new URLSearchParams(window.location.search).get("jdzCase") !== "classic";
    }
  });
}());
