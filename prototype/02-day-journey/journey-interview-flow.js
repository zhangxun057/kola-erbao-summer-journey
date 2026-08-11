(function () {
  "use strict";

  const DRAFT_VERSION = 1;
  function interviewQuestion(text, display, hint, short, audioId) {
    return Object.freeze({ text, display, hint, short: short || display, audioId: audioId || "" });
  }

  const INTERVIEW_CONFIGS = Object.freeze({
    "animal-carriage": Object.freeze({
      id: "family-train-interview",
      title: "旅途悄悄话",
      theme: "family-train",
      dateLine: "8月12日 · 南昌西开往南通",
      introLine: "两个秘密主题，两段家庭对话",
      fragmentName: "同行心愿票",
      art: "./art/transparent-landmarks/train-station-landmark-cutout-v2.webp",
      secretMission: true,
      groupedBriefings: true,
      tapRecording: true,
      autoReplay: false,
      maxRecordingSeconds: 120,
      warningRecordingSeconds: 105,
      interaction: "family-two-recording-interview",
      setupTitle: "先把秘密藏好",
      setupLine: "两个人凑近 · 手机背过去",
      setupAudioId: "interview-family-setup",
      setupIntro: "可乐、二宝，这是一个不能让妈妈和随行长辈先听见的任务。请把手机背过去，两个人靠在一起，把耳朵凑近。准备好了，再点下面的按钮。",
      briefingLeadAudioIds: Object.freeze({
        kele: "interview-family-kele-secret-lead",
        erbao: "interview-family-erbao-secret-lead"
      }),
      briefingLeadTexts: Object.freeze({
        kele: "第一段悄悄话来了。可乐、二宝，确认一下：现在只有你们两个在听。先把手机背着妈妈和随行长辈，等我全部说完，再转过去。",
        erbao: "第二段悄悄话来了。可乐把手机交给二宝。确认一下：现在还是只有你们两个在听。手机继续背着妈妈和随行长辈，等我全部说完，再转过去。"
      }),
      briefingOutroAudioId: "interview-family-go-cue",
      briefingOutro: "题目听完了。等去采访亮起来，点一下，录音会立刻开始。点完就把手机拿到妈妈和随行长辈面前，让麦克风对着大家，然后用自己的话开始问。",
      warningCueAudioId: "interview-family-warning",
      warningCue: "还有十五秒，听完这一句就准备结束采访吧。",
      guests: Object.freeze([
        Object.freeze({ id: "mom", name: "妈妈" }),
        Object.freeze({ id: "grandma", name: "随行长辈" })
      ]),
      avatars: Object.freeze({
        guide: Object.freeze({ text: "锥", label: "旅行向导的悄悄话头像" }),
        kele: Object.freeze({ src: "../01-map-home/logo-lab-august/animal-static-v2/pig-cola.svg", label: "可乐的小猪头像" }),
        erbao: Object.freeze({ src: "../01-map-home/logo-lab-august/animal-static-v2/turtle-erbao.svg", label: "二宝的小乌龟头像" }),
        mom: Object.freeze({ src: "../01-map-home/logo-lab-august/animal-static-v2/cat-mom.svg", label: "妈妈的小猫头像" }),
        grandma: Object.freeze({ src: "../01-map-home/logo-lab-august/animal-static-v2/goat-grandma.svg", label: "随行长辈的小羊头像" })
      }),
      speakers: Object.freeze([
        Object.freeze({
          id: "kele",
          name: "可乐",
          tone: "violet",
          questions: Object.freeze([
            interviewQuestion("可乐，你来问妈妈和随行长辈：这次旅行，你最期待哪一个地方，或者哪一件事？为什么？到了那里，最想和谁一起做什么？先听完她们的答案，再顺着答案多问一句。两个人都要问。", "这次旅行，最期待什么？", "为什么？想和谁一起做什么？", "最期待的事", "interview-family-kele-1")
          ])
        }),
        Object.freeze({
          id: "erbao",
          name: "二宝",
          tone: "violet",
          questions: Object.freeze([
            interviewQuestion("二宝，轮到你。请问妈妈和随行长辈：这次旅行，你最想为家里人做哪一件事？为什么选这件事？到时候需要谁帮忙？先听完她们的答案，再问一句。最后也说说你自己想做什么。", "这次旅行，最想为家人做什么？", "为什么？需要谁一起帮忙？", "想为家人做的事", "interview-family-erbao-1")
          ])
        })
      ])
    }),
    "animal-feet": Object.freeze({
      id: "animal-observation-album",
      title: "动物观察录",
      theme: "animal",
      dateLine: "8月13日 · 南通森林野生动物园",
      introLine: "六个真实瞬间，换一枚动物记忆碎片",
      fragmentName: "动物朋友的信号",
      art: "./art/transparent-landmarks/cutout/关卡08-动物脚掌.webp",
      introAudioId: "interview-animal-intro",
      intro: "今天不只看到了很多动物，还发现了它们的动作、声音和小脾气。接下来，可乐和二宝轮流留下六段声音。六盏灯全部点亮，就能得到一枚动物记忆碎片。准备好以后，再开始记录吧。",
      speakers: Object.freeze([
        Object.freeze({
          id: "kele",
          name: "可乐",
          tone: "violet",
          questions: Object.freeze([
            interviewQuestion("可乐，想想车窗外、步行区和喂食区，也可以是别处。哪只动物的一个动作最先跑进你的脑袋？先说它做了什么，再说你当时怎么回应，后来又发生了什么。", "哪个动物动作，最先跑进脑袋？", "它做了什么？你怎么回应？", "最先想起的动作", "interview-animal-kele-1"),
            interviewQuestion("可乐，动物不会说话，却会用耳朵、尾巴、脚步和叫声发信号。选一个你看清的动作，先学一学它的样子，再猜猜它想说什么。你明白以后做了什么？", "动物在用身体说什么？", "学一学，再说你做了什么", "动物的身体语言", "interview-animal-kele-2"),
            interviewQuestion("可乐，如果明天由你照顾今天见过的一只动物，你会选谁？早上见面先为它做什么，白天陪它做什么，晚上又会怎样跟它说晚安？", "明天由你照顾一只动物", "从早上，一直讲到晚上", "明天当照顾员", "interview-animal-kele-3")
          ])
        }),
        Object.freeze({
          id: "erbao",
          name: "二宝",
          tone: "violet",
          questions: Object.freeze([
            interviewQuestion("二宝，哪只动物让你一下笑了，或者停下来看了很久？先说你第一眼看见了什么，再说它做了哪个动作，最后说说你当时对身边的人喊了什么。", "哪只动物，让你停下来很久？", "第一眼、一个动作、一句话", "让你停下来的动物", "interview-animal-erbao-1"),
            interviewQuestion("二宝，想起你慢慢靠近动物的一次。你先停下、轻轻说话，还是慢慢走过去？它看见你以后做了什么？最后你们靠得有多近？", "想起慢慢靠近动物的那一次", "你先怎样？它后来怎样？", "慢慢靠近的时刻", "interview-animal-erbao-2"),
            interviewQuestion("二宝，晚上住进梦幻岛树屋时，你听见或看见了什么？假如树屋忽然开口，它先会怎么欢迎你，又会带你去看哪里？给这个夜晚编一个小结尾吧。", "树屋的夜晚，会发生什么故事？", "它说什么？带你去哪里？", "树屋的夜晚", "interview-animal-erbao-3")
          ])
        })
      ])
    }),
    "station-name-puzzle": Object.freeze({
      id: "porcelain-discovery-album",
      title: "瓷都发现册",
      theme: "porcelain",
      dateLine: "8月16日 · 景德镇中国陶瓷博物馆",
      introLine: "六个仔细发现，换一枚瓷都记忆碎片",
      fragmentName: "泥与火的发现",
      art: "./art/transparent-landmarks/cutout/关卡17-瓷器诞生.webp",
      introAudioId: "interview-porcelain-intro",
      intro: "今天走进瓷都，不用背瓷器名字。我们只要回想真正停下来观察过的形状、颜色和制作过程。可乐和二宝各留下三段声音，六盏灯点亮以后，就能得到一枚瓷都记忆碎片。",
      speakers: Object.freeze([
        Object.freeze({
          id: "kele",
          name: "可乐",
          tone: "violet",
          questions: Object.freeze([
            interviewQuestion("可乐，博物馆里哪件瓷器让你停得最久？先说它像什么、有什么颜色和花纹，再挑一个最奇怪的细节。如果真的能摸一摸，你猜它会是什么感觉？", "哪件瓷器，让你停得最久？", "样子、细节，再猜摸起来怎样", "停得最久的瓷器", "interview-porcelain-kele-1"),
            interviewQuestion("可乐，一团泥要经过成形、上色和烧窑，最后才变成瓷器。你觉得哪一步最难？假如这一处做坏了，你会怎么把它救回来，再继续做完？", "泥变成瓷，哪一步最难？", "如果失败了，怎样救回来？", "最难的制瓷步骤", "interview-porcelain-kele-2"),
            interviewQuestion("可乐，如果给家里设计一件新瓷器，你想送给谁用？它能帮他做什么，会是什么形状、画什么图案？做好以后，你想把它放在家里的哪里？", "给家里设计一件瓷器", "送给谁？做什么？放哪里？", "给家里的新瓷器", "interview-porcelain-kele-3")
          ])
        }),
        Object.freeze({
          id: "erbao",
          name: "二宝",
          tone: "violet",
          questions: Object.freeze([
            interviewQuestion("二宝，挑一种今天看到的颜色或花纹。它让你想起旅行里的哪个地方？那个地方有谁，大家正在做什么？把这幅有颜色的画面讲给我听。", "哪种颜色，最像这次旅行？", "想到哪里？那里正在做什么？", "旅行的颜色", "interview-porcelain-erbao-1"),
            interviewQuestion("二宝，你看到最奇怪的一件瓷器是什么？先说它像什么，再猜猜古人用它做什么。假如它突然活过来，它会走到哪里、做什么事？", "哪件瓷器，长得最奇怪？", "它像什么？活过来会怎样？", "最奇怪的瓷器", "interview-porcelain-erbao-2"),
            interviewQuestion("二宝，挑一件喜欢的瓷器，给它起一个新名字。别只告诉我名字，再说说它有什么特别本领、住在哪里，今天会遇到一件什么事。", "给瓷器起名，再讲个小故事", "它有什么本领？今天发生什么？", "瓷器的新名字", "interview-porcelain-erbao-3")
          ])
        })
      ])
    }),
    "home-announcement": Object.freeze({
      id: "nine-day-audio-album",
      title: "九日留声册",
      theme: "journey",
      dateLine: "8月19日 · 九日旅程收官",
      introLine: "六段声音，换一枚九日回忆碎片",
      fragmentName: "九日回忆",
      art: "./art/transparent-landmarks/cutout/关卡27-回家播报.webp",
      audioPrefix: "interview-nine-day",
      introAudioId: "interview-nine-day-intro",
      intro: "九天旅行快到终点啦。接下来，可乐和二宝每人回答三个问题，把六段声音装进九日留声册。六盏灯全部变绿，就能获得一枚九日回忆碎片。没有标准答案，想一想，再按麦克风告诉我。准备好就点开始吧！",
      speakers: Object.freeze([
        Object.freeze({
          id: "kele",
          name: "可乐",
          tone: "violet",
          questions: Object.freeze([
            interviewQuestion("可乐，想想滕王阁、动物园树屋、西湖和亲手做瓷，也可以是别处。哪个画面最先跑进脑袋？画面里谁在做什么，接下来发生了什么，你还记得当时说了哪句话吗？", "哪个旅行画面，最先跑进脑袋？", "谁在做什么？接下来呢？", "最先想起的画面"),
            interviewQuestion("可乐，这一路坐了好几次高铁。从看车次、找检票口、找车厢到找座位，哪一步你已经能自己完成？讲讲那一次你先看了什么、怎么走，最后是谁确认你找对了。", "高铁上，哪一步你已经会了？", "先看什么？怎样找到的？", "已经学会的事"),
            interviewQuestion("可乐，假如未来的你快忘记这次旅行了，你最先提醒他记住哪一幅画面？告诉他当时发生了什么，再说说为什么这件事不能忘。", "最想让未来的自己记住什么？", "发生了什么？为什么别忘？", "给未来的话")
          ])
        }),
        Object.freeze({
          id: "erbao",
          name: "二宝",
          tone: "violet",
          questions: Object.freeze([
            interviewQuestion("二宝，动物早餐、冰雪世界、西湖和做瓷器，都可能让人笑起来。你也可以想起别的事。哪一次笑你记得最清楚？是谁先做了什么，大家看见后又怎样了？", "哪一次笑，你记得最清楚？", "谁先做了什么？大家后来怎样？", "记得最清楚的笑"),
            interviewQuestion("二宝，动物早餐、冰雪冒险、西湖和瓷都，哪个地方藏着你最想讲给家里人的故事？先说你们在哪里、谁做了一件什么事，再说后来怎样了，最后你是什么心情。也可以讲别的故事。", "哪个故事，最想讲给家里人？", "在哪里？发生什么？最后呢？", "最想讲的故事"),
            interviewQuestion("二宝，下一次旅行你想负责什么？出发前要准备什么，路上准备怎样做，做好以后想请谁来检查？把你的小计划讲给我听。", "下次旅行，你想负责什么？", "出发前、路上、完成以后", "下一次的任务")
          ])
        })
      ])
    })
  });

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function interviewConfig(challenge) {
    return INTERVIEW_CONFIGS[challenge?.id] || INTERVIEW_CONFIGS["home-announcement"];
  }

  function questionSequence(config) {
    const sequence = [];
    const rounds = Math.max(...config.speakers.map((speaker) => speaker.questions.length));
    for (let round = 0; round < rounds; round += 1) {
      config.speakers.forEach((speaker) => {
        const source = speaker.questions[round];
        if (!source) return;
        const question = typeof source === "string" ? { text: source } : source;
        sequence.push({
          id: `${speaker.id}-q${round + 1}`,
          speakerId: speaker.id,
          speakerName: speaker.name,
          tone: speaker.tone,
          round: round + 1,
          question: question.text,
          display: question.display || question.text,
          hint: question.hint || "",
          short: question.short || question.display || question.text,
          audioId: question.audioId || (config.audioPrefix ? `${config.audioPrefix}-${speaker.id}-${round + 1}` : "")
        });
      });
    }
    return sequence;
  }

  function formatDuration(milliseconds) {
    const seconds = Math.max(1, Math.round((Number(milliseconds) || 0) / 1000));
    return `${seconds}秒`;
  }

  function formatClock(seconds) {
    const value = Math.max(0, Math.floor(Number(seconds) || 0));
    return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`;
  }

  function microphoneIcon(kind) {
    if (kind === "stop") {
      return '<svg class="interview-input-icon" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><rect x="18" y="18" width="28" height="28" rx="6" fill="currentColor"/></svg>';
    }
    return '<svg class="interview-input-icon" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><rect x="23" y="7" width="18" height="32" rx="9" fill="currentColor"/><path d="M15 31v2c0 9.4 7.6 17 17 17s17-7.6 17-17v-2M32 50v8M23 58h18" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>';
  }

  function speakerIcon() {
    return '<svg class="interview-speaker-icon" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M10 25h11l15-11v36L21 39H10z" fill="currentColor"/><path d="M43 23c4 4 4 14 0 18M50 16c8 8 8 24 0 32" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>';
  }

  function roleAvatar(speakerId, compact, config) {
    const avatar = config?.avatars?.[speakerId];
    const isErbao = speakerId === "erbao";
    const source = avatar?.src || (isErbao
      ? "./games/nantong-feeding-sling/assets/erbao.svg"
      : "./games/nantong-feeding-sling/assets/cola.svg");
    const label = avatar?.label || (isErbao ? "二宝的小乌龟头像" : "可乐的小猪头像");
    const content = avatar?.text
      ? `<b aria-hidden="true">${escapeHtml(avatar.text)}</b>`
      : `<img src="${escapeHtml(source)}" alt="${escapeHtml(label)}" draggable="false">`;
    return `<span class="interview-role-avatar is-${escapeHtml(speakerId)}${compact ? " is-compact" : ""}" aria-label="${escapeHtml(label)}">${content}</span>`;
  }

  function create(options) {
    const stage = options.stage;
    const store = window.JourneyInterviewStore;
    const onStateChange = options.onStateChange || function () {};
    const onComplete = options.onComplete || (async function () { return { rewarded: false }; });
    const onReward = options.onReward || function () {};
    const onToast = options.onToast || function () {};
    const onPlayQuestion = typeof options.onPlayHint === "function" ? options.onPlayHint : null;
    const onStopQuestionAudio = options.onStopAudio || function () {};
    const onSaveDraft = options.onSaveDraft || function () {};
    const onExit = options.onExit || function () {};
    const fragmentRewards = window.JourneyFragmentRewards || null;

    let current = null;
    let session = null;
    let mediaRecorder = null;
    let mediaStream = null;
    let audioChunks = [];
    let playbackAudio = null;
    let speechRecognition = null;
    let timerId = null;
    let recordingStartedAt = 0;
    let activePointerId = null;
    let recordingRequestToken = 0;
    let questionSpeechToken = 0;
    let mockAudioContext = null;
    let mockOscillator = null;

    function notify() {
      render();
      onStateChange(getView());
    }

    function currentQuestion() {
      return session?.questions?.[session.currentIndex] || null;
    }

    function usesTapRecording() {
      return Boolean(session?.config?.tapRecording);
    }

    function usesGroupedBriefings() {
      return Boolean(session?.config?.groupedBriefings);
    }

    function recordId(question) {
      return `${current.assignmentId}:${question.id}`;
    }

    function stopQuestionSpeech() {
      questionSpeechToken += 1;
      try { onStopQuestionAudio(); } catch (_) {}
      try { window.speechSynthesis?.cancel(); } catch (_) {}
      if (session) {
        session.questionSpeaking = false;
        session.introSpeaking = false;
      }
    }

    function stopRecognition() {
      const recognition = speechRecognition;
      speechRecognition = null;
      if (!recognition) return;
      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;
      try { recognition.stop(); } catch (_) {}
    }

    function stopTracks() {
      const stream = mediaStream;
      mediaStream = null;
      if (stream) stream.getTracks().forEach((track) => track.stop());
      try { mockOscillator?.stop(); } catch (_) {}
      mockOscillator = null;
      try { mockAudioContext?.close(); } catch (_) {}
      mockAudioContext = null;
    }

    function stopPlayback() {
      const audio = playbackAudio;
      playbackAudio = null;
      if (!audio) return;
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }

    function clearTimer() {
      clearInterval(timerId);
      timerId = null;
    }

    function releaseRecordUrls() {
      if (!session?.records) return;
      Object.values(session.records).forEach((record) => {
        if (record.url) URL.revokeObjectURL(record.url);
      });
    }

    function stopRecordingResources() {
      clearTimer();
      stopRecognition();
      stopTracks();
      if (mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.ondataavailable = null;
        mediaRecorder.onstop = null;
        try { mediaRecorder.stop(); } catch (_) {}
      }
      mediaRecorder = null;
      audioChunks = [];
    }

    function close() {
      recordingRequestToken += 1;
      activePointerId = null;
      stopQuestionSpeech();
      stopPlayback();
      stopRecordingResources();
      releaseRecordUrls();
      current = null;
      session = null;
      if (stage) {
        stage.hidden = true;
        stage.replaceChildren();
        stage.removeAttribute("data-template");
        stage.removeAttribute("data-phase");
      }
    }

    function open(context) {
      close();
      const config = interviewConfig(context.challenge);
      const draft = context.progress?.draft?.type === "journey-interview"
        && context.progress.draft.version === DRAFT_VERSION
        ? context.progress.draft
        : null;
      current = {
        challenge: context.challenge,
        assignmentId: context.assignmentId,
        slotIndex: context.slotIndex,
        activeDate: context.activeDate,
        dayTitle: context.dayTitle || "",
        city: context.city || ""
      };
      session = {
        config,
        questions: questionSequence(config),
        phase: "listen",
        mode: "loading",
        currentIndex: Math.max(0, Number(draft?.currentIndex) || 0),
        records: {},
        liveTranscript: "",
        questionSpeaking: false,
        introSpeaking: false,
        introStep: config.secretMission ? "setup" : "mission",
        missionHeard: false,
        briefingHeard: false,
        recordingSeconds: 0,
        reviewPlaying: "",
        saving: false,
        saveError: "",
        rewarded: Boolean(context.rewarded),
        rewardedThisRun: false,
        replayMode: false,
        resetting: false,
        collected: false,
        packing: false,
        rewardPayload: null
      };
      notify();
    }

    async function restoreRecords() {
      if (!store?.supported()) return;
      const activeSession = session;
      try {
        const items = await store.listByAssignment(current.assignmentId);
        if (session !== activeSession) return;
        items.forEach((item) => {
          const currentQuestionData = session.questions.find((question) => question.id === item.questionId);
          if (!currentQuestionData || !(item.blob instanceof Blob)) return;
          session.records[item.questionId] = {
            id: item.id,
            questionId: item.questionId,
            question: currentQuestionData.question,
            speakerId: item.speakerId,
            speakerName: item.speakerName,
            durationMs: item.durationMs,
            mime: item.mime,
            size: item.size,
            transcript: item.transcript || "",
            capturedAt: item.capturedAt,
            url: URL.createObjectURL(item.blob)
          };
        });
      } catch (error) {
        onToast(error.message || "录音仓库暂时打不开");
      }
    }

    function firstMissingIndex(startIndex) {
      const total = session.questions.length;
      for (let offset = 0; offset < total; offset += 1) {
        const index = (Math.max(0, startIndex) + offset) % total;
        if (!session.records[session.questions[index].id]) return index;
      }
      return -1;
    }

    async function unlock() {
      if (!session || session.phase !== "listen") return;
      session.phase = "interview";
      session.mode = "loading";
      notify();
      await restoreRecords();
      if (!session) return;
      const hasRecords = Object.keys(session.records).length > 0;
      if (usesGroupedBriefings()) {
        const missing = firstMissingIndex(session.currentIndex);
        if (session.rewarded || missing < 0) {
          session.mode = "review";
          notify();
        } else if (hasRecords) {
          showGroupedBriefing(missing, true);
        } else {
          session.mode = "intro";
          notify();
          speakIntro();
        }
        return;
      }
      if (session.config.secretMission && hasRecords) {
        session.introStep = "mission";
        session.missionHeard = true;
      }
      session.mode = "intro";
      notify();
      if (!session.config.secretMission || !hasRecords) speakIntro();
    }

    function beginSecretMission() {
      if (!session || session.mode !== "intro" || session.introStep !== "setup" || session.introSpeaking) return;
      stopQuestionSpeech();
      if (usesGroupedBriefings()) {
        const missing = firstMissingIndex(0);
        if (missing < 0) {
          session.mode = "review";
          notify();
          return;
        }
        showGroupedBriefing(missing, true);
        return;
      }
      session.introStep = "mission";
      session.missionHeard = false;
      notify();
      speakIntro();
    }

    function beginInterview() {
      if (!session || session.phase !== "interview" || session.mode !== "intro") return;
      stopQuestionSpeech();
      const startIndex = Object.keys(session.records).length ? session.currentIndex : 0;
      const missing = firstMissingIndex(startIndex);
      if (session.rewarded || missing < 0) {
        session.mode = "review";
      } else {
        session.currentIndex = missing;
        session.mode = "question";
      }
      notify();
      if (session.mode === "question") speakCurrentQuestion();
    }

    function showGroupedBriefing(index, autoplay) {
      if (!session || !usesGroupedBriefings()) return;
      const question = session.questions[Number(index)];
      if (!question) return;
      stopQuestionSpeech();
      stopPlayback();
      session.currentIndex = Number(index);
      session.liveTranscript = "";
      session.briefingHeard = false;
      session.mode = "briefing";
      saveDraft();
      notify();
      if (autoplay !== false) speakCurrentQuestion();
    }

    function beginInterviewGroup() {
      if (!session || session.mode !== "briefing" || !session.briefingHeard) return;
      stopQuestionSpeech();
      const question = currentQuestion();
      session.liveTranscript = "";
      session.mode = session.records[question.id] ? "ready" : "question";
      saveDraft();
      notify();
      if (!session.records[question.id]) startRecording();
    }

    function speakIntro() {
      if (!session || session.mode !== "intro") return;
      stopQuestionSpeech();
      const activeSession = session;
      const isSetup = session.config.secretMission && session.introStep === "setup";
      if (!isSetup && session.config.secretMission) session.missionHeard = false;
      const finish = () => {
        if (session !== activeSession) return;
        session.introSpeaking = false;
        if (!isSetup && session.config.secretMission) session.missionHeard = true;
        render();
      };
      const introAudioId = isSetup ? session.config.setupAudioId : session.config.introAudioId;
      if (introAudioId && onPlayQuestion) {
        session.introSpeaking = true;
        render();
        try {
          onPlayQuestion(introAudioId, finish);
          return;
        } catch (_) {
          session.introSpeaking = false;
        }
      }
      if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") return;
      const utterance = new SpeechSynthesisUtterance((isSetup ? session.config.setupIntro : session.config.intro) || "准备好就开始吧");
      utterance.lang = "zh-CN";
      utterance.rate = .94;
      utterance.pitch = 1.03;
      const voice = selectChineseVoice();
      if (voice) utterance.voice = voice;
      utterance.onstart = () => {
        if (session !== activeSession) return;
        session.introSpeaking = true;
        render();
      };
      utterance.onend = utterance.onerror = finish;
      window.speechSynthesis.speak(utterance);
    }

    function selectChineseVoice() {
      const voices = window.speechSynthesis?.getVoices?.() || [];
      const chinese = voices.filter((voice) => /^zh/i.test(voice.lang));
      return chinese.find((voice) => /Xiaoxiao|晓晓|Huihui|慧慧|Female|女/.test(voice.name)) || chinese[0] || null;
    }

    function speakTransient(text, onFinished) {
      const done = typeof onFinished === "function" ? onFinished : function () {};
      if (!text || !window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") {
        done();
        return;
      }
      let settled = false;
      let fallbackTimer = null;
      const finish = () => {
        if (settled) return;
        settled = true;
        clearTimeout(fallbackTimer);
        done();
      };
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "zh-CN";
      utterance.rate = .94;
      utterance.pitch = 1.03;
      const voice = selectChineseVoice();
      if (voice) utterance.voice = voice;
      utterance.onend = utterance.onerror = finish;
      fallbackTimer = window.setTimeout(finish, Math.max(7000, String(text).length * 360));
      try {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
      } catch (_) {
        finish();
      }
    }

    function playTransient(audioId, text, onFinished) {
      const done = typeof onFinished === "function" ? onFinished : function () {};
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        done();
      };
      if (audioId && onPlayQuestion) {
        try {
          onPlayQuestion(audioId, finish);
          return;
        } catch (_) {}
      }
      speakTransient(text, finish);
    }

    function playQuestionSequence(parts, index, speechToken, onFinished) {
      if (!session || speechToken !== questionSpeechToken) return;
      const part = parts[index];
      if (!part) {
        onFinished();
        return;
      }
      playTransient(part.audioId, part.text, () => {
        if (!session || speechToken !== questionSpeechToken) return;
        playQuestionSequence(parts, index + 1, speechToken, onFinished);
      });
    }

    function speakCurrentQuestion() {
      if (!session || !["question", "briefing"].includes(session.mode)) return;
      const question = currentQuestion();
      if (!question) return;
      stopQuestionSpeech();
      const speechToken = questionSpeechToken;
      const activeSession = session;
      const isBriefing = session.mode === "briefing";
      if (isBriefing) session.briefingHeard = false;
      const finish = () => {
        if (session !== activeSession || speechToken !== questionSpeechToken) return;
        session.questionSpeaking = false;
        if (isBriefing) session.briefingHeard = true;
        render();
      };
      if (isBriefing && usesGroupedBriefings()) {
        const leadAudioId = session.config.briefingLeadAudioIds?.[question.speakerId] || "";
        const leadText = session.config.briefingLeadTexts?.[question.speakerId] || "";
        const parts = [
          { audioId: leadAudioId, text: leadText },
          { audioId: question.audioId, text: question.question },
          { audioId: session.config.briefingOutroAudioId || "", text: session.config.briefingOutro || "" }
        ].filter((part) => part.audioId || part.text);
        session.questionSpeaking = true;
        render();
        playQuestionSequence(parts, 0, speechToken, finish);
        return;
      }
      if (question.audioId && onPlayQuestion) {
        session.questionSpeaking = true;
        render();
        try {
          onPlayQuestion(question.audioId, finish);
          return;
        } catch (_) {
          session.questionSpeaking = false;
        }
      }
      if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") return;
      const utterance = new SpeechSynthesisUtterance(question.question);
      utterance.lang = "zh-CN";
      utterance.rate = .94;
      utterance.pitch = 1.03;
      const voice = selectChineseVoice();
      if (voice) utterance.voice = voice;
      utterance.onstart = () => {
        if (session !== activeSession) return;
        session.questionSpeaking = true;
        render();
      };
      utterance.onend = utterance.onerror = finish;
      window.speechSynthesis.speak(utterance);
    }

    function startRecognition() {
      if (new URLSearchParams(location.search).get("__mockInterviewMic") === "1") return;
      const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Recognition) return;
      try {
        const recognition = new Recognition();
        speechRecognition = recognition;
        recognition.lang = "zh-CN";
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.onresult = (event) => {
          if (!session) return;
          let transcript = "";
          for (let index = 0; index < event.results.length; index += 1) {
            transcript += event.results[index][0]?.transcript || "";
          }
          session.liveTranscript = transcript.trim();
          const caption = stage.querySelector(".interview-live-caption");
          if (caption) caption.textContent = session.liveTranscript;
        };
        recognition.onerror = () => {};
        recognition.start();
      } catch (_) {
        speechRecognition = null;
      }
    }

    function recordingMime() {
      const candidates = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];
      return candidates.find((mime) => window.MediaRecorder?.isTypeSupported?.(mime)) || "";
    }

    async function requestRecordingStream() {
      if (new URLSearchParams(location.search).get("__mockInterviewMic") !== "1") {
        return navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }
        });
      }
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) throw new Error("当前浏览器不能创建测试录音");
      mockAudioContext = new AudioContextClass();
      const destination = mockAudioContext.createMediaStreamDestination();
      const gain = mockAudioContext.createGain();
      gain.gain.value = .0001;
      mockOscillator = mockAudioContext.createOscillator();
      mockOscillator.frequency.value = 220;
      mockOscillator.connect(gain).connect(destination);
      mockOscillator.start();
      return destination.stream;
    }

    async function startRecording() {
      if (!session || !["question", "permission"].includes(session.mode) || !currentQuestion()) return;
      const mockMicrophone = new URLSearchParams(location.search).get("__mockInterviewMic") === "1";
      if ((!mockMicrophone && !navigator.mediaDevices?.getUserMedia) || typeof MediaRecorder === "undefined" || !store?.supported()) {
        session.mode = "unsupported";
        notify();
        return;
      }
      stopQuestionSpeech();
      const requestToken = recordingRequestToken + 1;
      recordingRequestToken = requestToken;
      session.mode = "requesting";
      notify();
      try {
        mediaStream = await requestRecordingStream();
      } catch (_) {
        if (!session || recordingRequestToken !== requestToken) return;
        session.mode = "permission";
        notify();
        return;
      }
      if (!session || recordingRequestToken !== requestToken || (!usesTapRecording() && activePointerId === null)) {
        stopTracks();
        if (session && session.mode === "requesting") {
          session.mode = "question";
          notify();
        }
        return;
      }
      if (usesTapRecording() && session.config.recordCue) {
        const activeSession = session;
        session.mode = "cue";
        notify();
        playTransient(session.config.recordCueAudioId, session.config.recordCue, () => {
          if (session !== activeSession || recordingRequestToken !== requestToken) {
            stopTracks();
            return;
          }
          beginMediaRecording(requestToken);
        });
        return;
      }
      beginMediaRecording(requestToken);
    }

    function beginMediaRecording(requestToken) {
      if (!session || recordingRequestToken !== requestToken || !mediaStream) return;
      audioChunks = [];
      session.liveTranscript = "";
      const mime = recordingMime();
      mediaRecorder = mime ? new MediaRecorder(mediaStream, { mimeType: mime }) : new MediaRecorder(mediaStream);
      const activeSession = session;
      mediaRecorder.ondataavailable = (event) => {
        if (event.data?.size) audioChunks.push(event.data);
      };
      mediaRecorder.onstop = async () => {
        const chunks = audioChunks;
        audioChunks = [];
        const recorderMime = mediaRecorder?.mimeType || mime || "audio/webm";
        mediaRecorder = null;
        clearTimer();
        stopRecognition();
        stopTracks();
        if (session !== activeSession) return;
        const durationMs = Math.max(0, Date.now() - recordingStartedAt);
        const blob = new Blob(chunks, { type: recorderMime });
        if (durationMs < 800 || blob.size < 800) {
          session.mode = "question";
          notify();
          onToast("再说长一点点");
          return;
        }
        const question = currentQuestion();
        const id = recordId(question);
        const oldRecord = session.records[question.id];
        if (oldRecord?.url) URL.revokeObjectURL(oldRecord.url);
        const item = {
          id,
          assignmentId: current.assignmentId,
          challengeId: current.challenge.id,
          interviewId: session.config.id,
          questionId: question.id,
          question: question.question,
          speakerId: question.speakerId,
          speakerName: question.speakerName,
          durationMs,
          transcript: session.liveTranscript,
          capturedAt: new Date().toISOString(),
          blob
        };
        try {
          await store.saveRecording(item);
        } catch (error) {
          if (session !== activeSession) return;
          session.mode = "question";
          notify();
          onToast(error.message || "录音还没存好");
          return;
        }
        if (session !== activeSession) return;
        session.records[question.id] = {
          ...item,
          blob: undefined,
          mime: blob.type,
          size: blob.size,
          url: URL.createObjectURL(blob)
        };
        session.mode = "ready";
        saveDraft();
        notify();
        if (session.config.autoReplay !== false) window.setTimeout(() => playCurrentRecording(), 180);
      };
      recordingStartedAt = Date.now();
      session.recordingSeconds = 0;
      session.recordingWarningPlayed = false;
      session.mode = "recording";
      mediaRecorder.start(240);
      startRecognition();
      clearTimer();
      timerId = window.setInterval(() => {
        if (!session || session.mode !== "recording") return;
        session.recordingSeconds = Math.floor((Date.now() - recordingStartedAt) / 1000);
        const clock = stage.querySelector(".interview-clock");
        if (clock) clock.textContent = formatClock(session.recordingSeconds);
        const maxSeconds = Number(session.config.maxRecordingSeconds) || 0;
        const progress = maxSeconds ? Math.min(1, session.recordingSeconds / maxSeconds) : 0;
        const mic = stage.querySelector(".interview-mic");
        if (mic) mic.style.setProperty("--record-progress", String(progress));
        const warningSeconds = Number(session.config.warningRecordingSeconds) || 0;
        if (warningSeconds && !session.recordingWarningPlayed && session.recordingSeconds >= warningSeconds) {
          session.recordingWarningPlayed = true;
          playTransient(session.config.warningCueAudioId, session.config.warningCue || "采访时间快到了，听完这一句就准备结束吧。");
        }
        if (maxSeconds && session.recordingSeconds >= maxSeconds) {
          onToast("两分钟到了，录音已经收好");
          stopRecording();
        }
      }, 250);
      notify();
    }

    function stopRecording() {
      if (!session || session.mode !== "recording" || !mediaRecorder || mediaRecorder.state === "inactive") return;
      session.mode = "saving";
      notify();
      try { mediaRecorder.stop(); } catch (_) {
        session.mode = "question";
        notify();
      }
    }

    function playRecord(record, reviewMode) {
      if (!record?.url || !session) return;
      stopPlayback();
      const activeSession = session;
      const audio = new Audio(record.url);
      playbackAudio = audio;
      if (reviewMode) session.reviewPlaying = record.questionId;
      else session.mode = "playing";
      notify();
      const finish = () => {
        if (session !== activeSession || playbackAudio !== audio) return;
        playbackAudio = null;
        if (reviewMode) session.reviewPlaying = "";
        else session.mode = "ready";
        notify();
      };
      audio.onended = finish;
      audio.onerror = finish;
      audio.play().catch(finish);
    }

    function playCurrentRecording() {
      const question = currentQuestion();
      if (!question) return;
      if (session.mode === "playing") {
        stopPlayback();
        session.mode = "ready";
        notify();
        return;
      }
      playRecord(session.records[question.id], false);
    }

    function playReviewRecording(questionId) {
      const record = session?.records?.[questionId];
      if (!record) return;
      if (session.reviewPlaying === questionId) {
        stopPlayback();
        session.reviewPlaying = "";
        notify();
        return;
      }
      playRecord(record, true);
    }

    async function redoCurrentRecording() {
      if (!session || !["ready", "playing"].includes(session.mode)) return;
      stopPlayback();
      const question = currentQuestion();
      const record = session.records[question.id];
      if (record) {
        if (record.url) URL.revokeObjectURL(record.url);
        delete session.records[question.id];
        try { await store.deleteRecording(record.id); } catch (_) {}
      }
      session.mode = "question";
      session.liveTranscript = "";
      saveDraft();
      notify();
      if (!usesGroupedBriefings()) speakCurrentQuestion();
    }

    function acceptCurrentRecording() {
      if (!session || !["ready", "playing"].includes(session.mode)) return;
      stopPlayback();
      const next = firstMissingIndex(session.currentIndex + 1);
      if (next < 0) {
        session.mode = "review";
        session.liveTranscript = "";
        saveDraft();
        notify();
      } else if (usesGroupedBriefings()) {
        showGroupedBriefing(next, true);
      } else {
        session.currentIndex = next;
        session.mode = "question";
        session.liveTranscript = "";
        saveDraft();
        notify();
        speakCurrentQuestion();
      }
    }

    function returnToReview() {
      if (!session || Object.keys(session.records).length !== session.questions.length) return;
      stopQuestionSpeech();
      stopPlayback();
      session.reviewPlaying = "";
      session.mode = "review";
      saveDraft();
      notify();
    }

    function selectQuestion(index) {
      if (!session || session.phase !== "interview") return;
      if (["loading", "requesting", "recording", "saving", "fragment"].includes(session.mode)) {
        if (session.mode === "recording") onToast("先停下这段录音");
        return;
      }
      const nextIndex = Number(index);
      const question = session.questions[nextIndex];
      if (!question) return;
      stopQuestionSpeech();
      stopPlayback();
      session.reviewPlaying = "";
      session.currentIndex = nextIndex;
      session.liveTranscript = "";
      if (usesGroupedBriefings() && !session.records[question.id]) {
        showGroupedBriefing(nextIndex, true);
        return;
      }
      session.mode = session.records[question.id] ? "ready" : "question";
      saveDraft();
      notify();
      if (session.mode === "question" && !usesGroupedBriefings()) speakCurrentQuestion();
    }

    function shiftQuestion(delta) {
      if (!session?.questions?.length) return;
      const nextIndex = (session.currentIndex + Number(delta) + session.questions.length) % session.questions.length;
      selectQuestion(nextIndex);
    }

    async function redoReviewRecording(questionId) {
      if (!session || session.mode !== "review" || (session.rewarded && !session.replayMode)) return;
      const index = session.questions.findIndex((question) => question.id === questionId);
      const record = session.records[questionId];
      if (index < 0 || !record) return;
      stopPlayback();
      if (record.url) URL.revokeObjectURL(record.url);
      delete session.records[questionId];
      try { await store.deleteRecording(record.id); } catch (_) {}
      session.currentIndex = index;
      session.reviewPlaying = "";
      session.liveTranscript = "";
      if (usesGroupedBriefings()) {
        showGroupedBriefing(index, true);
      } else {
        session.mode = "question";
        saveDraft();
        notify();
        speakCurrentQuestion();
      }
    }

    function saveDraft() {
      if (!session || !current || session.rewarded) return;
      try {
        onSaveDraft({
          type: "journey-interview",
          version: DRAFT_VERSION,
          interviewId: session.config.id,
          currentIndex: session.mode === "review" ? session.questions.length : session.currentIndex,
          recordingIds: Object.values(session.records).map((record) => record.id),
          readyToSubmit: Object.keys(session.records).length === session.questions.length,
          updatedAt: new Date().toISOString()
        }, current);
      } catch (error) {
        onToast(error.message || "录音进度还没存好");
      }
    }

    async function resetInterviewRecords() {
      if (!session || session.mode !== "review" || session.resetting) return;
      const activeSession = session;
      stopQuestionSpeech();
      stopPlayback();
      session.resetting = true;
      notify();
      try {
        await store.deleteByAssignment(current.assignmentId);
        if (session !== activeSession) return;
        releaseRecordUrls();
        session.records = {};
        session.currentIndex = 0;
        session.liveTranscript = "";
        session.reviewPlaying = "";
        session.introStep = session.config.secretMission ? "setup" : "mission";
        session.missionHeard = false;
        session.briefingHeard = false;
        session.replayMode = Boolean(session.rewarded);
        session.resetting = false;
        session.phase = "interview";
        session.mode = "intro";
        saveDraft();
        notify();
        speakIntro();
        onToast(session.replayMode ? "本关录音已清空 · 碎片保留" : "本关录音已清空");
      } catch (error) {
        if (session !== activeSession) return;
        session.resetting = false;
        notify();
        onToast(error.message || "记录暂时没有清空");
      }
    }

    async function submitInterview() {
      if (!session || session.mode !== "review" || session.saving || (session.rewarded && !session.replayMode)) return;
      const records = session.questions.map((question) => session.records[question.id]).filter(Boolean);
      if (records.length !== session.questions.length) {
          onToast("还有录音没有完成");
        return;
      }
      const activeSession = session;
      session.saving = true;
      session.saveError = "";
      notify();
      const transcriptCount = records.filter((record) => record.transcript).length;
      const transcriptStatus = transcriptCount === records.length
        ? "ready"
        : navigator.onLine ? "pending" : "offline-pending";
      const interviewId = `${current.assignmentId}:interview`;
      const interview = {
        id: interviewId,
        assignmentId: current.assignmentId,
        challengeId: current.challenge.id,
        title: session.config.title,
        transcriptStatus,
        recordings: records.map((record) => ({
          id: record.id,
          questionId: record.questionId,
          question: record.question,
          speakerId: record.speakerId,
          speakerName: record.speakerName,
          durationMs: record.durationMs,
          mime: record.mime,
          size: record.size,
          transcript: record.transcript || "",
          capturedAt: record.capturedAt
        })),
        submittedAt: new Date().toISOString()
      };
      try {
        await store.saveInterview(interview);
        const result = await onComplete({
          type: "interview",
          interaction: session.config.interaction || "two-speaker-six-answer-interview",
          interviewId,
          title: session.config.title,
          recordingCount: records.length,
          transcriptStatus,
          recordings: interview.recordings,
          submittedAt: interview.submittedAt
        }, current);
        if (session !== activeSession) return;
        session.rewarded = true;
        session.rewardedThisRun = Boolean(result?.rewarded);
        session.replayMode = false;
        session.rewardPayload = result?.reward || fragmentRewards?.payloadFor(current.challenge) || null;
        session.saving = false;
        session.phase = "fragment";
        session.mode = "fragment";
        notify();
      } catch (error) {
        if (session !== activeSession) return;
        session.saving = false;
        session.saveError = error.message || "记录还没提交好";
        notify();
        onToast(session.saveError);
      }
    }

    function collectFragment() {
      if (!session || !current || session.mode !== "fragment" || session.collected || session.packing) return;
      const activeSession = session;
      const activeCurrent = current;
      const reward = session.rewardPayload || fragmentRewards?.payloadFor(current.challenge) || null;
      session.packing = true;
      notify();
      window.setTimeout(() => {
        if (session !== activeSession || current !== activeCurrent) return;
        session.collected = true;
        session.packing = false;
        onExit();
        onReward(reward);
      }, 650);
    }

    function progressDots() {
      return session.questions.map((question, index) => {
        const done = Boolean(session.records[question.id]);
        const currentQuestionVisible = index === session.currentIndex && !["intro", "review", "fragment"].includes(session.mode);
        const classes = ["interview-step", done ? "is-done" : "is-open", currentQuestionVisible ? "is-current" : ""].filter(Boolean).join(" ");
        const state = done ? "已完成" : "未完成";
        return `<span class="${classes}" role="img" aria-label="第${index + 1}题，${state}${currentQuestionVisible ? "，当前题" : ""}"><b>${index + 1}</b></span>`;
      }).join("");
    }

    function familyCast() {
      if (!session.config.secretMission) return "";
      const people = [
        { id: "kele", name: "可乐" },
        { id: "erbao", name: "二宝" },
        ...(session.config.guests || [])
      ];
      return `<div class="interview-family-cast" aria-label="参加采访的家人">${people.map((person) => `<span>${roleAvatar(person.id, false, session.config)}<small>${escapeHtml(person.name)}</small></span>`).join("")}</div>`;
    }

    function familyGuests() {
      if (!session.config.guests?.length) return "";
      return `<div class="interview-family-guests" aria-label="请采访妈妈和随行长辈">${session.config.guests.map((guest) => `<span>${roleAvatar(guest.id, true, session.config)}<b>${escapeHtml(guest.name)}</b></span>`).join("")}</div>`;
    }

    function secretHuddle() {
      return `<div class="interview-secret-huddle" aria-label="可乐和二宝把耳朵凑近"><span>${roleAvatar("kele", false, session.config)}</span><i aria-hidden="true"><b></b></i><span>${roleAvatar("erbao", false, session.config)}</span></div>`;
    }

    function renderIntro() {
      const recordedCount = Object.keys(session.records).length;
      const finished = session.rewarded || recordedCount === session.questions.length;
      const isSecretSetup = session.config.secretMission && session.introStep === "setup";
      const isSecretBriefing = session.config.secretMission && session.introStep === "mission";
      const actionLabel = finished ? "回听" : recordedCount ? "继续" : "开始";
      const guideMark = session.config.secretMission
        ? roleAvatar("guide", true, session.config)
        : speakerIcon();
      if (isSecretSetup) {
        return `<div class="interview-intro is-secret-mission is-secret-setup"><span class="interview-intro-kicker">只给可乐和二宝</span>${secretHuddle()}<h2>${escapeHtml(session.config.setupTitle || "先把秘密藏好")}</h2><p>${escapeHtml(session.config.setupLine || "两个人凑近 · 手机背过去")}</p><button type="button" data-interview-intro-replay aria-label="重听保密提醒" class="interview-secret-replay${session.introSpeaking ? " is-speaking" : ""}">${guideMark}<small>${session.introSpeaking ? "正在提醒" : "再听一次"}</small></button><button type="button" data-interview-secret-ready aria-label="已经把手机藏好，播放悄悄话"${session.introSpeaking ? " disabled" : ""}><span class="secret-ready-icon" aria-hidden="true"><i></i></span><b>${session.introSpeaking ? "先听完" : "藏好了"}</b></button></div>`;
      }
      const briefingPending = isSecretBriefing && !session.missionHeard && !recordedCount;
      const briefingAction = finished ? "回听" : recordedCount ? "继续" : briefingPending ? "悄悄听" : "我听懂了";
      return `<div class="interview-intro${session.config.secretMission ? " is-secret-mission is-secret-briefing" : ""}"><span class="interview-intro-kicker">${escapeHtml(session.config.dateLine || "旅行声音记录")}</span><div class="interview-intro-orbit"><img src="${escapeHtml(session.config.art || "")}" alt="" draggable="false"><button type="button" class="interview-intro-mark${session.introSpeaking ? " is-speaking" : ""}" data-interview-intro-replay aria-label="${isSecretBriefing ? "重听悄悄话" : "重听开场介绍"}">${guideMark}</button></div><h2>${escapeHtml(session.config.title)}</h2><p>${escapeHtml(isSecretBriefing ? "只给你们听 · 听完再去找她们" : (session.config.introLine || "六段声音，换一枚旅行记忆碎片"))}</p>${familyCast()}<small>${recordedCount}/${session.questions.length}</small><button type="button" data-interview-begin${briefingPending ? " disabled" : ""}><span aria-hidden="true">${finished ? "▶" : briefingPending ? "◌" : "→"}</span><b>${isSecretBriefing ? briefingAction : actionLabel}</b></button></div>`;
    }

    function renderGroupedBriefing() {
      const question = currentQuestion();
      const pending = !session.briefingHeard;
      return `<div class="interview-group-briefing is-${escapeHtml(question.speakerId)}"><span class="interview-intro-kicker">第${session.currentIndex + 1}组 · 只给${escapeHtml(question.speakerName)}听</span><button type="button" class="interview-group-listen${session.questionSpeaking ? " is-speaking" : ""}" data-interview-question-replay aria-label="重听${escapeHtml(question.speakerName)}的悄悄话"><span class="interview-group-avatar">${roleAvatar(question.speakerId, false, session.config)}<i aria-hidden="true">${speakerIcon()}</i></span><b>${session.questionSpeaking ? "正在播放" : "再听一遍"}</b></button><h2>${escapeHtml(question.speakerName)}的悄悄话</h2><p>${escapeHtml(question.display)}</p>${question.hint ? `<small>${escapeHtml(question.hint)}</small>` : ""}${familyGuests()}<button type="button" class="interview-group-go" data-interview-briefing-confirm aria-label="${escapeHtml(question.speakerName)}已经听懂，开始采访"${pending ? " disabled" : ""}><span aria-hidden="true">${pending ? "◌" : "→"}</span><b>${pending ? "先听完" : "去采访"}</b></button></div>`;
    }

    function groupedParentCoach() {
      return `<aside class="interview-parent-coach" aria-label="大人配合提示"><div class="interview-parent-coach-head"><b>大人配合一下</b>${familyGuests()}</div><div class="interview-parent-coach-steps"><span><i>1</i><small>每个人先说一个具体答案</small></span><span><i>2</i><small>说完停一下，等孩子继续追问</small></span><span><i>3</i><small>也可以反问孩子：“你呢？”</small></span></div></aside>`;
    }

    function renderQuestion() {
      const question = currentQuestion();
      const recorded = session.records[question.id];
      const grouped = usesGroupedBriefings();
      const status = session.mode === "recording"
        ? `<div class="interview-recording-state"><span class="recording-pulse" aria-hidden="true"></span><b class="interview-clock">${formatClock(session.recordingSeconds)}</b><small class="interview-live-caption">${escapeHtml(session.liveTranscript || (session.config.maxRecordingSeconds ? `最多${Math.round(session.config.maxRecordingSeconds / 60)}分钟` : ""))}</small></div>`
        : session.mode === "requesting"
          ? grouped
            ? '<div class="interview-record-starting" role="status"><div class="interview-saving"><i aria-hidden="true"></i></div><b>正在打开录音</b><small>把手机拿到妈妈和随行长辈身边</small></div>'
            : '<div class="interview-saving" role="status"><i aria-hidden="true"></i></div>'
          : session.mode === "saving"
            ? '<div class="interview-saving" role="status"><i aria-hidden="true"></i></div>'
          : session.mode === "cue"
            ? '<div class="interview-record-cue" role="status"><span aria-hidden="true">嘘</span><b>听完提示，就开始采访</b></div>'
          : session.mode === "permission"
            ? '<div class="interview-parent-note"><b>需要打开麦克风</b><small>录音只保存在这台设备</small></div>'
            : session.mode === "unsupported"
              ? '<div class="interview-parent-note"><b>这台浏览器暂不能录音</b><small>请换 Chrome 或手机浏览器</small></div>'
              : "";
      const tapRecording = usesTapRecording();
      const action = session.mode === "recording"
        ? `<button type="button" class="interview-mic is-recording" ${tapRecording ? "data-interview-record-toggle" : "data-interview-hold"} aria-label="正在录音，${tapRecording ? "点击结束" : "松开结束"}" style="--record-progress:${session.config.maxRecordingSeconds ? Math.min(1, session.recordingSeconds / session.config.maxRecordingSeconds) : 0}">${microphoneIcon("stop")}</button><span class="interview-hold-hint is-recording">${tapRecording ? "点一下结束" : "松开结束"}</span>`
        : ["question", "permission"].includes(session.mode)
          ? `<button type="button" class="interview-mic" ${tapRecording ? "data-interview-record-toggle" : "data-interview-hold"} aria-label="${tapRecording ? "点击开始录音" : "按住录音，松开结束"}">${microphoneIcon("mic")}</button><span class="interview-hold-hint">${tapRecording ? "点一下开始" : "按住说话"}</span>`
          : "";
      const allAnswered = Object.keys(session.records).length === session.questions.length;
      const readyActions = session.rewarded && !session.replayMode
        ? '<div class="interview-answer-actions is-single"><button type="button" data-interview-review-return aria-label="返回录音总览"><span class="answer-overview-icon" aria-hidden="true"><i></i><i></i><i></i></span><b>总览</b></button></div>'
        : `<div class="interview-answer-actions"><button type="button" data-interview-redo><span aria-hidden="true">↻</span><b>重录</b></button><button type="button" data-interview-accept><span class="${allAnswered ? "answer-overview-icon" : ""}" aria-hidden="true">${allAnswered ? "<i></i><i></i><i></i>" : "→"}</span><b>${allAnswered ? "总览" : "收下"}</b></button></div>`;
      const ready = ["ready", "playing"].includes(session.mode) && recorded
        ? `<div class="interview-answer-ready"><button type="button" class="answer-wave${session.mode === "playing" ? " is-playing" : ""}" data-interview-replay aria-label="回听这一题的回答"><i></i><i></i><i></i><i></i><i></i><span>${formatDuration(recorded.durationMs)}</span></button>${readyActions}</div>`
        : "";
      const navigationLocked = ["requesting", "cue", "recording", "saving"].includes(session.mode);
      const response = grouped
        ? `<div class="interview-response-zone is-grouped"><div class="interview-response-main">${status}${action}${ready}</div></div>`
        : `<div class="interview-response-zone"><button type="button" class="interview-question-shift is-prev" data-interview-prev aria-label="上一题"${navigationLocked ? " disabled" : ""}><span aria-hidden="true">‹</span></button><div class="interview-response-main">${status}${action}${ready}</div><button type="button" class="interview-question-shift is-next" data-interview-next aria-label="下一题"${navigationLocked ? " disabled" : ""}><span aria-hidden="true">›</span></button></div>`;
      const questionReplay = grouped ? "" : `<button type="button" class="question-speaker${session.questionSpeaking ? " is-speaking" : ""}" data-interview-question-replay aria-label="重听问题">${speakerIcon()}</button>`;
      const parentCoach = grouped ? groupedParentCoach() : familyGuests();
      return `<div class="interview-question-view is-${escapeHtml(question.speakerId)}${session.mode === "recording" ? " is-recording" : ""}${grouped ? " is-grouped-interview" : ""}"><div class="interview-speaker">${roleAvatar(question.speakerId, false, session.config)}<b>${escapeHtml(question.speakerName)}</b><small>${session.currentIndex + 1}/${session.questions.length}</small></div><div class="interview-question-card"><span class="interview-role-watermark" aria-hidden="true">${roleAvatar(question.speakerId, false, session.config)}</span>${questionReplay}<div class="interview-question-copy"><p>${escapeHtml(question.display)}</p>${question.hint ? `<small>${escapeHtml(question.hint)}</small>` : ""}${parentCoach}</div></div>${response}</div>`;
    }

    function renderReview() {
      const rows = session.questions.map((question) => {
        const record = session.records[question.id];
        const playing = session.reviewPlaying === question.id;
        const transcript = record?.transcript ? escapeHtml(record.transcript) : "录音已保存 · 待转写";
        const redo = (!session.rewarded || session.replayMode) && record
          ? `<button type="button" class="script-redo" data-interview-review-redo="${escapeHtml(question.id)}" aria-label="重录${escapeHtml(question.speakerName)}的第${question.round}段回答"><span aria-hidden="true">↻</span></button>`
          : "";
        return `<div class="interview-script-row is-${escapeHtml(question.speakerId)}"><button type="button" class="script-play${playing ? " is-playing" : ""}" data-interview-review-play="${escapeHtml(question.id)}" aria-label="播放${escapeHtml(question.speakerName)}的第${question.round}段回答"><span aria-hidden="true"></span></button>${roleAvatar(question.speakerId, true, session.config)}<div><b><span>${escapeHtml(question.speakerName)}</span><em>${escapeHtml(question.short)}</em></b><p>${transcript}</p></div><small>${record ? formatDuration(record.durationMs) : "未录"}</small>${redo}</div>`;
      }).join("");
      const submittedFragment = fragmentRewards?.createMapBadge
        ? `<span class="interview-submitted-fragment" aria-hidden="true">${fragmentRewards.createMapBadge(current.challenge)}</span>`
        : '<span class="interview-submitted-fragment" aria-hidden="true"><span class="jfr-node-badge jfr-tone-memory">✦</span></span>';
      const submit = session.rewarded && !session.replayMode
        ? `<div class="interview-submitted">${submittedFragment}<b>记录已收好</b></div>`
        : `<button type="button" class="interview-submit" data-interview-submit${session.saving ? " disabled" : ""}>${session.saving ? "正在整理" : session.replayMode ? "保存新录音" : "提交记录"}</button>`;
      const reset = `<button type="button" class="interview-reset" data-interview-reset${session.resetting ? " disabled" : ""} aria-label="清空本关录音并从头回听"><span aria-hidden="true">↺</span><b>${session.resetting ? "清空中" : "清空重听"}</b></button>`;
      return `<div class="interview-review"><div class="interview-review-head"><span aria-hidden="true"><i></i><b></b></span><div><b>${escapeHtml(session.config.title)}</b><small>${session.questions.length}段录音 · ${Object.values(session.records).filter((record) => record.transcript).length}段已转写</small></div>${reset}</div><div class="interview-script">${rows}</div>${submit}</div>`;
    }

    function renderFragment() {
      if (fragmentRewards) {
        return fragmentRewards.renderAward(current.challenge, {
          collected: session.collected,
          packing: session.packing,
          rewardedThisRun: session.rewardedThisRun
        });
      }
      const fragmentName = session.config.fragmentName || `${session.config.title}记忆`;
      return `<div class="fragment-stage interview-fragment-stage is-${escapeHtml(session.config.theme || "journey")}${session.collected ? " is-packed" : ""}${session.rewardedThisRun ? " is-new" : ""}"><div class="fragment-aura" aria-hidden="true"><i></i><i></i><i></i></div><div class="memory-fragment fragment-journey" aria-label="${escapeHtml(fragmentName)}碎片"><span class="fragment-shine" aria-hidden="true"></span><span class="fragment-symbol" aria-hidden="true"><i></i><b></b><em></em></span></div><strong class="interview-fragment-name">${escapeHtml(fragmentName)}碎片</strong><button type="button" class="pack-button ${session.collected ? "is-packed" : ""}" data-interview-collect${session.collected ? " disabled" : ""}><span class="bag-mark" aria-hidden="true"><i></i></span><b>收入行囊</b></button></div>`;
    }

    function render() {
      if (!stage || !session) return;
      stage.hidden = session.phase === "listen";
      if (stage.hidden) {
        stage.replaceChildren();
        return;
      }
      stage.dataset.template = "memory-interview";
      stage.dataset.phase = session.phase;
      if (session.mode === "fragment") {
        stage.innerHTML = renderFragment();
        return;
      }
      const body = session.mode === "loading"
        ? '<div class="interview-loading" role="status"><i aria-hidden="true"></i></div>'
        : session.mode === "intro"
          ? renderIntro()
          : session.mode === "briefing"
            ? renderGroupedBriefing()
          : session.mode === "review"
          ? renderReview()
          : renderQuestion();
      const theme = session.config.theme || "journey";
      const navWidth = session.questions.length * 40 + Math.max(0, session.questions.length - 1) * 2;
      stage.innerHTML = `<div class="memory-flow memory-theme-${escapeHtml(theme)} interview-flow plan-b-interview"><div class="flow-top"><div class="flow-progress interview-question-nav" style="grid-template-columns:repeat(${session.questions.length},40px);width:${navWidth}px" aria-label="${session.questions.length}段录音进度">${progressDots()}</div></div><div class="flow-body">${body}</div></div>`;
    }

    function handleClick(event) {
      if (!session) return;
      if (event.target.closest("[data-interview-record-toggle]")) {
        if (session.mode === "recording") return stopRecording();
        return startRecording();
      }
      if (event.target.closest("[data-interview-intro-replay]")) return speakIntro();
      if (event.target.closest("[data-interview-secret-ready]")) return beginSecretMission();
      if (event.target.closest("[data-interview-briefing-confirm]")) return beginInterviewGroup();
      if (event.target.closest("[data-interview-begin]")) return beginInterview();
      if (event.target.closest("[data-interview-question-replay]")) return speakCurrentQuestion();
      if (event.target.closest("[data-interview-replay]")) return playCurrentRecording();
      if (event.target.closest("[data-interview-redo]")) return redoCurrentRecording();
      if (event.target.closest("[data-interview-accept]")) return acceptCurrentRecording();
      if (event.target.closest("[data-interview-review-return]")) return returnToReview();
      if (event.target.closest("[data-interview-submit]")) return submitInterview();
      if (event.target.closest("[data-interview-reset]")) return resetInterviewRecords();
      if (event.target.closest("[data-interview-collect], [data-collect-fragment]")) return collectFragment();
      const reviewRedo = event.target.closest("[data-interview-review-redo]");
      if (reviewRedo) return redoReviewRecording(reviewRedo.dataset.interviewReviewRedo);
      const reviewPlay = event.target.closest("[data-interview-review-play]");
      if (reviewPlay) return playReviewRecording(reviewPlay.dataset.interviewReviewPlay);
      if (event.target.closest("[data-interview-prev]")) return shiftQuestion(-1);
      if (event.target.closest("[data-interview-next]")) return shiftQuestion(1);
    }

    function getView() {
      return {
        template: "memory-interview",
        phase: session?.phase || "closed",
        managedFlow: true,
        taskVisible: false,
        taskDisabled: true,
        taskIcon: "",
        taskLabel: "",
        taskAria: "",
        tip: "",
        stageVisible: Boolean(session && session.phase !== "listen")
      };
    }

    stage.addEventListener("click", handleClick);
    stage.addEventListener("pointerdown", (event) => {
      const hold = event.target.closest("[data-interview-hold]");
      if (!hold || !session || usesTapRecording() || !["question", "permission"].includes(session.mode)) return;
      event.preventDefault();
      activePointerId = event.pointerId;
      try { hold.setPointerCapture(event.pointerId); } catch (_) {}
      startRecording();
    });
    function releaseRecordingHold(event) {
      if (activePointerId === null || event.pointerId !== activePointerId) return;
      event.preventDefault();
      const hold = event.target.closest("[data-interview-hold]");
      try { hold?.releasePointerCapture(event.pointerId); } catch (_) {}
      activePointerId = null;
      if (session?.mode === "requesting") {
        recordingRequestToken += 1;
        session.mode = "question";
        notify();
        return;
      }
      stopRecording();
    }
    stage.addEventListener("pointerup", releaseRecordingHold);
    stage.addEventListener("pointercancel", releaseRecordingHold);
    stage.addEventListener("contextmenu", (event) => {
      if (event.target.closest("[data-interview-hold]")) event.preventDefault();
    });

    return Object.freeze({ open, close, unlock, getView });
  }

  window.JourneyInterviewFlow = Object.freeze({ create, interviewConfig });
}());
