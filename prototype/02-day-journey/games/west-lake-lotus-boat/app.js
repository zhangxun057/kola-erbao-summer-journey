"use strict";

const params = new URLSearchParams(location.search);
const INTEGRATED = params.get("integrated") === "1";
const FAST = params.has("fast") || params.get("__gameFast") === "1";
const CONFIG = Object.freeze({
  gameId: "west-lake-lotus-boat",
  fragmentId: "three-pools-water-light",
  challengeId: params.get("challengeId") || "west-lake-cruise"
});
const AUDIO_BASE = "./assets/audio/";
const AUDIO_VERSION = "20260809-poetry-v5";
const AUDIO = Object.freeze({
  recordSunny: "west-lake-poetry-record-sunny.mp3",
  recordRainy: "west-lake-poetry-record-rainy.mp3",
  recordDone: "west-lake-poetry-record-done.mp3",
  dialSunny: "west-lake-poetry-dial-sunny.mp3",
  dialRainy: "west-lake-poetry-dial-rainy.mp3",
  guess: "west-lake-poetry-guess.mp3",
  answer: "west-lake-poetry-answer.mp3"
});
const CHAPTERS = Object.freeze([
  { audio: "west-lake-poetry-poem-open.mp3", weather: .50 },
  { audio: "west-lake-poetry-first-couplet.mp3", weather: .50 },
  { audio: "west-lake-poetry-first-reading.mp3", weather: .50 },
  { audio: "west-lake-poetry-turn.mp3", weather: .43 },
  { audio: "west-lake-poetry-closing-reading.mp3", weather: .46 }
]);

const $ = id => document.getElementById(id);
const experience = $("experience");
const scene = $("scene");
const stages = [$("coverStage"), $("recordStage"), $("dialStage"), $("poemStage"), $("guessStage"), $("answerStage")];
const coverStage = $("coverStage");
const recordStage = $("recordStage");
const recordButton = $("recordButton");
const recordStatus = $("recordStatus");
const recordTime = $("recordTime");
const recordActions = $("recordActions");
const playRecordingButton = $("playRecordingButton");
const redoRecordingButton = $("redoRecordingButton");
const recordConfirm = $("recordConfirm");
const recordFallback = $("recordFallback");
const recordPlayer = $("recordPlayer");
const dialStage = $("dialStage");
const dialDock = $("dialDock");
const dialInput = $("dialInput");
const dialStatus = $("dialStatus");
const sunnyEnd = $("sunnyEnd");
const rainyEnd = $("rainyEnd");
const poemStage = $("poemStage");
const chapterCarousel = $("chapterCarousel");
const chapterDots = [...document.querySelectorAll(".chapter-dot")];
const chapterSwipeCue = $("chapterSwipeCue");
const guessStage = $("guessStage");
const holdButton = $("holdButton");
const holdLabel = $("holdLabel");
const answerStage = $("answerStage");
const voicePlayer = $("voicePlayer");
const completeAction = $("completeAction");
const claimButton = $("claimButton");
const soundButton = $("soundButton");
const toast = $("toast");

const state = {
  phase: "choose-weather",
  firstWeather: "",
  secondWeather: "",
  soundOn: true,
  recorded: false,
  recordingFallback: false,
  recordingDurationMs: 0,
  recordingMimeType: "",
  recordingUrl: "",
  mediaRecorder: null,
  mediaStream: null,
  mediaChunks: [],
  recordingStartedAt: 0,
  recordingTimer: 0,
  completionSent: false,
  activeChapter: -1,
  chapterTimer: 0,
  scrollTimer: 0,
  audioToken: 0,
  audioFinish: null,
  snapFrame: 0,
  weatherFrame: 0,
  holdFrame: 0,
  holdStartedAt: 0,
  holdComplete: false,
  toastTimer: 0,
  timers: []
};
window.__westLakeState = state;

function clamp(value, min = 0, max = 1) { return Math.max(min, Math.min(max, value)); }
function weatherValue(weather) { return weather === "rainy" ? 1 : 0; }
function otherWeather(weather) { return weather === "rainy" ? "sunny" : "rainy"; }
function notifyParent(type, detail = {}) {
  if (!INTEGRATED || window.parent === window) return false;
  const targetOrigin = location.protocol === "file:" ? "*" : location.origin;
  try {
    window.parent.postMessage({ type, detail }, targetOrigin);
    return true;
  } catch (error) {
    return false;
  }
}
function journeyReturnUrl() {
  const target = new URL("../../route-map-nine-day-backgrounds.html", location.href);
  target.searchParams.set("date", params.get("date") || "2026-08-15");
  target.searchParams.set("state", params.get("state") || "intrip");
  target.searchParams.set("slot", params.get("slot") || "2");
  target.searchParams.set("from", "game-complete");
  return target.href;
}
function returnToJourney() { location.href = journeyReturnUrl(); }
function formatTime(milliseconds) {
  const seconds = Math.max(0, Math.round(milliseconds / 1000));
  return `00:${String(seconds).padStart(2, "0")}`;
}

function showStage(stage) {
  stages.forEach(item => {
    const active = item === stage;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-hidden", String(!active));
  });
  document.body.classList.toggle("has-bottom-ui", stage === recordStage || stage === dialStage || completeAction.classList.contains("is-visible"));
}

function showToast(message) {
  clearTimeout(state.toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  state.toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 1600);
}

function setWeather(value) {
  const weather = clamp(Number(value));
  experience.style.setProperty("--weather", weather.toFixed(3));
  experience.style.setProperty("--scene-scale", (1.035 + weather * .015).toFixed(3));
  experience.style.setProperty("--scene-x", `${(-weather * .55).toFixed(2)}%`);
  return weather;
}

function animateWeather(target, duration = FAST ? 20 : 650) {
  cancelAnimationFrame(state.weatherFrame);
  if (FAST) {
    setWeather(target);
    return Promise.resolve();
  }
  const current = Number(getComputedStyle(experience).getPropertyValue("--weather")) || 0;
  const startedAt = performance.now();
  return new Promise(resolve => {
    function frame(now) {
      const progress = clamp((now - startedAt) / duration);
      const eased = .5 - Math.cos(progress * Math.PI) / 2;
      setWeather(current + (target - current) * eased);
      if (progress < 1) state.weatherFrame = requestAnimationFrame(frame);
      else { setWeather(target); resolve(); }
    }
    state.weatherFrame = requestAnimationFrame(frame);
  });
}

function stopAudio(invalidate = true) {
  if (invalidate) state.audioToken += 1;
  if (state.audioFinish) {
    const finish = state.audioFinish;
    state.audioFinish = null;
    finish(false);
  }
  voicePlayer.pause();
  voicePlayer.onended = null;
  voicePlayer.onerror = null;
  voicePlayer.ontimeupdate = null;
  voicePlayer.removeAttribute("src");
  voicePlayer.load();
}

function playAudio(file) {
  stopAudio(true);
  const token = state.audioToken;

  if (FAST) {
    return new Promise(resolve => {
      const timer = setTimeout(() => {
        resolve(token === state.audioToken);
      }, 105);
      state.audioFinish = active => {
        clearTimeout(timer);
        resolve(active && token === state.audioToken);
      };
    });
  }

  return new Promise(resolve => {
    let settled = false;
    function done(active = true) {
      if (settled) return;
      settled = true;
      state.audioFinish = null;
      resolve(active && token === state.audioToken);
    }
    state.audioFinish = done;
    voicePlayer.onended = () => done(true);
    voicePlayer.onerror = () => { showToast("旁白加载失败，请点喇叭重试"); done(true); };
    voicePlayer.src = `${AUDIO_BASE}${file}?v=${AUDIO_VERSION}`;
    voicePlayer.muted = !state.soundOn;
    voicePlayer.play().catch(() => { showToast("点一下画面，继续听旁白"); done(true); });
  });
}

function chooseInitialWeather(weather) {
  if (state.phase !== "choose-weather") return;
  state.firstWeather = weather;
  state.secondWeather = otherWeather(weather);
  state.phase = "record-ready";
  experience.classList.add("has-scene");
  setWeather(weatherValue(weather));
  showStage(recordStage);
  playAudio(weather === "sunny" ? AUDIO.recordSunny : AUDIO.recordRainy);
}

function updateRecordingClock() {
  const elapsed = performance.now() - state.recordingStartedAt;
  recordTime.textContent = formatTime(elapsed);
  if (elapsed >= 30000) stopRecording();
}

function renderRecordingReady() {
  recordButton.classList.remove("is-recording");
  recordButton.classList.add("has-recording");
  recordButton.setAttribute("aria-label", "录音已经完成");
  recordStatus.textContent = "你的西湖，已经留下来了";
  recordTime.textContent = formatTime(state.recordingDurationMs);
  recordActions.hidden = false;
  recordConfirm.disabled = false;
  recordFallback.hidden = true;
  state.phase = "recorded";
}

function finishRecording(blob, mimeType, durationMs) {
  clearInterval(state.recordingTimer);
  state.recordingTimer = 0;
  if (state.mediaStream) state.mediaStream.getTracks().forEach(track => track.stop());
  state.mediaStream = null;
  if (state.recordingUrl) URL.revokeObjectURL(state.recordingUrl);
  state.recordingUrl = blob ? URL.createObjectURL(blob) : "";
  state.recordingDurationMs = Math.max(500, Math.round(durationMs));
  state.recordingMimeType = mimeType || "audio/webm";
  state.recorded = true;
  state.recordingFallback = false;
  if (state.recordingUrl) recordPlayer.src = state.recordingUrl;
  renderRecordingReady();
}

async function startRecording() {
  if (state.phase !== "record-ready") return;
  stopAudio(true);
  state.phase = "recording";
  recordButton.classList.add("is-recording");
  recordButton.setAttribute("aria-label", "停止录音");
  recordStatus.textContent = "正在听你说……再点一下结束";
  recordActions.hidden = true;
  recordConfirm.disabled = true;
  recordFallback.hidden = true;
  state.recordingStartedAt = performance.now();
  recordTime.textContent = "00:00";

  if (FAST) {
    state.recordingTimer = setInterval(updateRecordingClock, 50);
    state.timers.push(setTimeout(() => finishRecording(null, "audio/webm;mock=1", 1200), 180));
    return;
  }

  try {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") throw new Error("recording unsupported");
    state.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    state.mediaChunks = [];
    state.mediaRecorder = new MediaRecorder(state.mediaStream);
    state.mediaRecorder.ondataavailable = event => { if (event.data.size) state.mediaChunks.push(event.data); };
    state.mediaRecorder.onstop = () => {
      const mimeType = state.mediaRecorder?.mimeType || "audio/webm";
      const blob = new Blob(state.mediaChunks, { type: mimeType });
      finishRecording(blob, mimeType, performance.now() - state.recordingStartedAt);
    };
    state.mediaRecorder.start();
    state.recordingTimer = setInterval(updateRecordingClock, 180);
  } catch (error) {
    clearInterval(state.recordingTimer);
    state.recordingTimer = 0;
    state.phase = "record-ready";
    recordButton.classList.remove("is-recording");
    recordButton.setAttribute("aria-label", "重新尝试录音");
    recordStatus.textContent = "麦克风没有打开，也可以直接说给大家听";
    recordFallback.hidden = false;
  }
}

function stopRecording() {
  if (state.phase !== "recording") return;
  if (FAST) return;
  if (state.mediaRecorder?.state === "recording") state.mediaRecorder.stop();
}

function resetRecording() {
  recordPlayer.pause();
  if (state.recordingUrl) URL.revokeObjectURL(state.recordingUrl);
  state.recordingUrl = "";
  state.recorded = false;
  state.recordingFallback = false;
  state.recordingDurationMs = 0;
  state.recordingMimeType = "";
  state.phase = "record-ready";
  recordButton.classList.remove("is-recording", "has-recording");
  recordButton.setAttribute("aria-label", "开始录音");
  recordStatus.textContent = "点一下，说出你的感受";
  recordTime.textContent = "00:00";
  recordActions.hidden = true;
  recordConfirm.disabled = true;
}

function useRecordingFallback() {
  if (state.phase !== "record-ready") return;
  state.recorded = false;
  state.recordingFallback = true;
  state.recordingDurationMs = 0;
  state.recordingMimeType = "spoken-together";
  confirmRecording();
}

async function confirmRecording() {
  if (state.phase !== "recorded" && !state.recordingFallback) return;
  state.phase = "record-confirming";
  recordConfirm.disabled = true;
  const complete = await playAudio(AUDIO.recordDone);
  if (complete) openWeatherDial();
}

function setDialValue(value) {
  const dialValue = clamp(Number(value), 0, 100);
  const weather = dialValue / 100;
  experience.style.setProperty("--dial-left", `calc(24px + ${dialValue.toFixed(2)}% - ${(weather * 48).toFixed(2)}px)`);
  experience.style.setProperty("--dial-rotate", `${(weather * 230).toFixed(1)}deg`);
  dialInput.value = String(Math.round(dialValue));
  dialInput.setAttribute("aria-valuetext", weather < .5 ? "晴天" : "雨天");
  dialStatus.textContent = weather < .35 ? "晴西湖" : weather > .65 ? "雨西湖" : "天色正在变化";
  sunnyEnd.classList.toggle("is-current", weather < .35);
  rainyEnd.classList.toggle("is-current", weather > .65);
  setWeather(weather);
  return dialValue;
}

function openWeatherDial() {
  state.phase = "dial-ready";
  setDialValue(weatherValue(state.firstWeather) * 100);
  dialDock.classList.add("is-calling");
  dialInput.disabled = false;
  showStage(dialStage);
  const audio = state.firstWeather === "sunny" ? AUDIO.dialSunny : AUDIO.dialRainy;
  playAudio(audio);
}

function animateDial(target, onDone) {
  cancelAnimationFrame(state.snapFrame);
  if (FAST) {
    setDialValue(target);
    if (navigator.vibrate) navigator.vibrate(24);
    onDone();
    return;
  }
  const start = Number(dialInput.value);
  const duration = 380;
  const startedAt = performance.now();
  function frame(now) {
    const progress = clamp((now - startedAt) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    setDialValue(start + (target - start) * eased);
    if (progress < 1) state.snapFrame = requestAnimationFrame(frame);
    else { setDialValue(target); if (navigator.vibrate) navigator.vibrate(24); onDone(); }
  }
  state.snapFrame = requestAnimationFrame(frame);
}

function settleDial() {
  if (state.phase !== "dial-ready") return;
  const current = Number(dialInput.value);
  const initial = weatherValue(state.firstWeather) * 100;
  const target = weatherValue(state.secondWeather) * 100;
  const reached = state.firstWeather === "sunny" ? current >= 68 : current <= 32;
  dialDock.classList.remove("is-calling");
  animateDial(reached ? target : initial, () => {
    if (!reached) { dialDock.classList.add("is-calling"); showToast("再拨远一点"); return; }
    state.phase = "weather-settled";
    stopAudio(true);
    state.timers.push(setTimeout(beginPoemJourney, FAST ? 70 : 950));
  });
}

function updateChapterUi(index) {
  chapterDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === index);
    dot.setAttribute("aria-current", dotIndex === index ? "true" : "false");
  });
  chapterSwipeCue.hidden = index === CHAPTERS.length - 1;
  animateWeather(CHAPTERS[index].weather);
}

function scrollToChapter(index, behavior = "smooth") {
  const safeIndex = Math.max(0, Math.min(CHAPTERS.length - 1, index));
  chapterCarousel.scrollTo({ left: safeIndex * chapterCarousel.clientWidth, behavior: FAST ? "auto" : behavior });
  if (FAST) activateChapter(safeIndex);
}

async function activateChapter(index) {
  if (state.phase !== "poem" || index === state.activeChapter) return;
  clearTimeout(state.chapterTimer);
  state.activeChapter = index;
  updateChapterUi(index);
  const chapter = CHAPTERS[index];
  const complete = await playAudio(chapter.audio);
  if (!complete || state.phase !== "poem" || state.activeChapter !== index) return;
  if (index < CHAPTERS.length - 1) {
    state.chapterTimer = setTimeout(() => scrollToChapter(index + 1), FAST ? 30 : 420);
  } else {
    state.chapterTimer = setTimeout(openGuess, FAST ? 30 : 650);
  }
}

function beginPoemJourney() {
  if (state.phase !== "weather-settled") return;
  state.phase = "poem";
  state.activeChapter = -1;
  scene.classList.add("is-cinematic");
  showStage(poemStage);
  chapterCarousel.scrollLeft = 0;
  activateChapter(0);
}

async function openGuess() {
  if (state.phase === "guess-intro" || state.phase === "guess-ready" || state.phase === "answer" || state.phase === "complete") return;
  state.phase = "guess-intro";
  setHoldProgress(0);
  holdButton.disabled = true;
  showStage(guessStage);
  const complete = await playAudio(AUDIO.guess);
  if (!complete || state.phase !== "guess-intro") return;
  state.phase = "guess-ready";
  holdButton.disabled = false;
}

function setHoldProgress(progress) {
  const value = clamp(progress);
  experience.style.setProperty("--hold-angle", `${(value * 360).toFixed(1)}deg`);
  return value;
}

function startHold(event) {
  if (state.phase !== "guess-ready" || holdButton.disabled) return;
  if (event) event.preventDefault();
  state.phase = "holding";
  state.holdComplete = false;
  state.holdStartedAt = performance.now();
  holdButton.classList.add("is-holding");
  holdLabel.textContent = "别松手……";
  const duration = FAST ? 320 : 3000;
  function frame(now) {
    const progress = setHoldProgress((now - state.holdStartedAt) / duration);
    if (progress < 1) state.holdFrame = requestAnimationFrame(frame);
    else completeHold();
  }
  state.holdFrame = requestAnimationFrame(frame);
}

function cancelHold() {
  if (state.phase !== "holding" || state.holdComplete) return;
  cancelAnimationFrame(state.holdFrame);
  state.phase = "guess-ready";
  setHoldProgress(0);
  holdButton.classList.remove("is-holding");
  holdLabel.textContent = "按住 3 秒";
}

function completeHold() {
  if (state.phase !== "holding" && !(FAST && state.phase === "guess-ready")) return;
  cancelAnimationFrame(state.holdFrame);
  setHoldProgress(1);
  state.holdComplete = true;
  state.phase = "answer";
  holdButton.disabled = true;
  holdButton.classList.remove("is-holding");
  holdLabel.textContent = "正在揭晓";
  if (navigator.vibrate) navigator.vibrate([28, 45, 60]);
  revealAnswer();
}

async function revealAnswer() {
  showStage(answerStage);
  answerStage.classList.remove("show-history", "show-main");
  state.timers.push(setTimeout(() => answerStage.classList.add("show-history", "show-main"), FAST ? 20 : 420));
  const complete = await playAudio(AUDIO.answer);
  if (!complete) return;
  state.phase = "complete";
  if (INTEGRATED && window.parent !== window) sendCompletion();
  else {
    completeAction.classList.add("is-visible");
    document.body.classList.add("has-bottom-ui");
  }
}

function completionPayload() {
  return {
    gameId: CONFIG.gameId,
    fragmentId: CONFIG.fragmentId,
    challengeId: CONFIG.challengeId,
    type: "game",
    experienceType: "guided-poetry-story",
    poem: "饮湖上初晴后雨",
    firstWeather: state.firstWeather,
    weatherSequence: [state.firstWeather, state.secondWeather],
    expression: {
      recorded: state.recorded,
      fallback: state.recordingFallback,
      durationMs: state.recordingDurationMs,
      mimeType: state.recordingMimeType
    },
    voiceProvider: "aliyun-bailian/qwen3-tts-instruct-flash",
    players: ["cola", "erbao"],
    stars: 3,
    success: true,
    at: new Date().toISOString()
  };
}

function sendCompletion() {
  if (state.completionSent) return;
  state.completionSent = true;
  const result = completionPayload();
  claimButton.disabled = true;
  claimButton.textContent = INTEGRATED ? "正在打开旅行碎片…" : "三潭水光已收入行囊";
  try { localStorage.setItem(`wb_game_${CONFIG.gameId}`, JSON.stringify(result)); } catch (error) {}
  window.dispatchEvent(new CustomEvent("journey:challenge-complete", { detail: result }));
  if (notifyParent("journey:game-complete", result)) return;
  if (typeof window.onComplete === "function") window.onComplete(result);
  state.timers.push(setTimeout(returnToJourney, FAST ? 20 : 450));
}

function exitExperience() {
  stopAudio(true);
  clearInterval(state.recordingTimer);
  if (state.mediaStream) state.mediaStream.getTracks().forEach(track => track.stop());
  cancelAnimationFrame(state.snapFrame);
  cancelAnimationFrame(state.weatherFrame);
  cancelAnimationFrame(state.holdFrame);
  clearTimeout(state.chapterTimer);
  clearTimeout(state.scrollTimer);
  state.timers.forEach(timer => clearTimeout(timer));
  if (notifyParent("journey:game-exit")) return;
  if (history.length > 1) history.back();
  else returnToJourney();
}

document.querySelectorAll(".weather-icon-choice").forEach(button => button.addEventListener("click", () => chooseInitialWeather(button.dataset.weather)));
recordButton.addEventListener("click", () => state.phase === "recording" ? stopRecording() : startRecording());
playRecordingButton.addEventListener("click", () => {
  if (!state.recordingUrl) return;
  recordPlayer.currentTime = 0;
  recordPlayer.muted = !state.soundOn;
  recordPlayer.play().catch(() => showToast("点一下再回听"));
});
redoRecordingButton.addEventListener("click", resetRecording);
recordConfirm.addEventListener("click", confirmRecording);
recordFallback.addEventListener("click", useRecordingFallback);
dialInput.addEventListener("input", event => {
  if (state.phase !== "dial-ready") return;
  dialDock.classList.remove("is-calling");
  setDialValue(Number(event.target.value));
});
dialInput.addEventListener("change", settleDial);
chapterCarousel.addEventListener("scroll", () => {
  if (state.phase !== "poem") return;
  clearTimeout(state.scrollTimer);
  state.scrollTimer = setTimeout(() => {
    const width = Math.max(1, chapterCarousel.clientWidth);
    activateChapter(Math.round(chapterCarousel.scrollLeft / width));
  }, FAST ? 0 : 130);
}, { passive: true });
chapterDots.forEach(dot => dot.addEventListener("click", () => scrollToChapter(Number(dot.dataset.chapter))));
holdButton.addEventListener("pointerdown", startHold);
holdButton.addEventListener("pointercancel", cancelHold);
window.addEventListener("pointerup", cancelHold);
holdButton.addEventListener("contextmenu", event => event.preventDefault());
holdButton.addEventListener("click", () => { if (FAST) completeHold(); });
holdButton.addEventListener("keydown", event => { if ((event.key === " " || event.key === "Enter") && !event.repeat) startHold(event); });
holdButton.addEventListener("keyup", event => { if (event.key === " " || event.key === "Enter") cancelHold(); });
claimButton.addEventListener("click", sendCompletion);
$("exitButton").addEventListener("click", exitExperience);
soundButton.addEventListener("click", () => {
  state.soundOn = !state.soundOn;
  voicePlayer.muted = !state.soundOn;
  recordPlayer.muted = !state.soundOn;
  soundButton.setAttribute("aria-pressed", String(state.soundOn));
  soundButton.setAttribute("aria-label", state.soundOn ? "关闭旁白声音" : "打开旁白声音");
  showToast(state.soundOn ? "旁白已打开" : "旁白已静音");
});

if (params.get("reset") === "1" || params.get("__gameReset") === "1") {
  try { localStorage.removeItem(`wb_game_${CONFIG.gameId}`); } catch (error) {}
}
if (typeof window.onComplete !== "function") window.onComplete = result => console.log("[west-lake-complete]", result);
showStage(coverStage);
setWeather(.38);
