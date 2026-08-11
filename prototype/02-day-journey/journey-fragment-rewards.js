(function () {
  "use strict";

  const VERSION = "2026-08-08-v1";
  const EXPECTED_COUNT = 54;

  const GRADIENTS = Object.freeze({
    rail: "linear-gradient(145deg, #ffe29b 0%, #f29b70 52%, #b85d69 100%)",
    heritage: "linear-gradient(145deg, #f6d89c 0%, #c86d51 54%, #6f3d52 100%)",
    feast: "linear-gradient(145deg, #ffe9a8 0%, #ef8c57 52%, #b6403e 100%)",
    han: "linear-gradient(145deg, #f4d795 0%, #9b7453 50%, #395b62 100%)",
    discovery: "linear-gradient(145deg, #ffe6a4 0%, #d68c4e 52%, #5d7e79 100%)",
    animal: "linear-gradient(145deg, #ddec9a 0%, #73ad6e 52%, #39706a 100%)",
    forest: "linear-gradient(145deg, #dfeaa3 0%, #6f9f69 50%, #3f6d62 100%)",
    care: "linear-gradient(145deg, #fff0aa 0%, #e6a75f 48%, #6e9871 100%)",
    ice: "linear-gradient(145deg, #e7fbff 0%, #76c9df 50%, #6378bd 100%)",
    time: "linear-gradient(145deg, #fff0a6 0%, #e4a756 48%, #617d9d 100%)",
    lake: "linear-gradient(145deg, #dcf4df 0%, #70b9aa 50%, #537db1 100%)",
    museum: "linear-gradient(145deg, #f2e2a9 0%, #9cad7c 48%, #557485 100%)",
    porcelain: "linear-gradient(145deg, #f7fbf1 0%, #7fb8b7 48%, #446aa0 100%)",
    kiln: "linear-gradient(145deg, #fff0bd 0%, #df8860 50%, #7d637f 100%)",
    pattern: "linear-gradient(145deg, #f7e7b7 0%, #78b5a9 48%, #775f9f 100%)",
    craft: "linear-gradient(145deg, #f2d8a4 0%, #b77c52 50%, #637c78 100%)",
    communication: "linear-gradient(145deg, #fff0b2 0%, #e69277 50%, #8371ad 100%)",
    courage: "linear-gradient(145deg, #ffe3a0 0%, #eb765b 50%, #9e596f 100%)",
    safety: "linear-gradient(145deg, #e9f5ac 0%, #79b879 50%, #4d7e8c 100%)",
    memory: "linear-gradient(145deg, #f8e7b8 0%, #cb8e82 48%, #796aa3 100%)",
    finance: "linear-gradient(145deg, #fff2a7 0%, #d6aa45 50%, #5d8c72 100%)",
    math: "linear-gradient(145deg, #e7f4ae 0%, #83b879 48%, #6675aa 100%)",
    literacy: "linear-gradient(145deg, #f8e4b2 0%, #d18369 48%, #75669e 100%)",
    management: "linear-gradient(145deg, #eaf0ad 0%, #7fa887 48%, #5e759f 100%)",
    emotion: "linear-gradient(145deg, #ffe9b5 0%, #e78e8a 48%, #8673ad 100%)",
    logic: "linear-gradient(145deg, #e6f0b2 0%, #76ae91 48%, #6473a4 100%)",
    journey: "linear-gradient(145deg, #f6e8bd 0%, #b9917c 48%, #746b9d 100%)"
  });

  const TONE_ACCENTS = Object.freeze({
    rail: ["#d96d4d", "rgba(242,155,112,.48)"],
    heritage: ["#9f503e", "rgba(200,109,81,.46)"],
    feast: ["#cf5e3d", "rgba(239,140,87,.48)"],
    han: ["#765c43", "rgba(155,116,83,.46)"],
    discovery: ["#a96d3d", "rgba(214,140,78,.44)"],
    animal: ["#568d58", "rgba(115,173,110,.46)"],
    forest: ["#527c55", "rgba(111,159,105,.46)"],
    care: ["#c48843", "rgba(230,167,95,.48)"],
    ice: ["#4a9fbd", "rgba(118,201,223,.52)"],
    time: ["#b4813d", "rgba(228,167,86,.48)"],
    lake: ["#4a9388", "rgba(112,185,170,.48)"],
    museum: ["#74825b", "rgba(156,173,124,.44)"],
    porcelain: ["#4f9297", "rgba(127,184,183,.48)"],
    kiln: ["#bf6c4f", "rgba(223,136,96,.48)"],
    pattern: ["#568f8a", "rgba(120,181,169,.46)"],
    craft: ["#91633f", "rgba(183,124,82,.46)"],
    communication: ["#c26e62", "rgba(230,146,119,.46)"],
    courage: ["#cf604d", "rgba(235,118,91,.48)"],
    safety: ["#5b965f", "rgba(121,184,121,.46)"],
    memory: ["#9c6b75", "rgba(203,142,130,.46)"],
    finance: ["#a98131", "rgba(214,170,69,.46)"],
    math: ["#5e9861", "rgba(131,184,121,.46)"],
    literacy: ["#aa6556", "rgba(209,131,105,.46)"],
    management: ["#607f69", "rgba(127,168,135,.46)"],
    emotion: ["#bd6f78", "rgba(231,142,138,.46)"],
    logic: ["#568973", "rgba(118,174,145,.46)"],
    journey: ["#866a70", "rgba(185,145,124,.46)"]
  });

  function define(spec) {
    const accents = TONE_ACCENTS[spec.tone] || TONE_ACCENTS.journey;
    return Object.freeze({
      challengeId: spec.challengeId,
      id: spec.id,
      name: spec.name,
      meaning: spec.meaning,
      tone: spec.tone,
      symbol: spec.symbol,
      art: spec.art,
      gradient: spec.gradient,
      accent: accents[0],
      glow: accents[1],
      preset: Boolean(spec.preset),
      explicit: true
    });
  }

  const rewardList = [
    define({ challengeId: "ticket-manager", id: "ticket-compass", name: "车票罗盘", meaning: "记住从车票、大屏一路找到真实座位的方法。", tone: "rail", symbol: "🎫", art: "./art/transparent-landmarks/cutout/关卡01-车票小管家.webp", gradient: GRADIENTS.rail, preset: true }),
    define({ challengeId: "tengwang-pavilion-climb", id: "pavilion-cloud-window", name: "南昌传送勋章", meaning: "启动魔法传送门，与全员小队共赏滕王阁落霞。", tone: "heritage", symbol: "🏯", art: "./art/transparent-landmarks/cutout/关卡02-滕王阁登楼.webp", gradient: GRADIENTS.heritage, preset: true }),
    define({ challengeId: "wanshou-palace-meal", id: "feast-aroma", name: "开席香气", meaning: "记住一家人围坐开饭时看见、闻见和尝到的味道。", tone: "feast", symbol: "🥢", art: "./art/transparent-landmarks/cutout/关卡03-万寿宫开饭.webp", gradient: GRADIENTS.feast, preset: false }),
    define({ challengeId: "haihunhou-treasure", id: "han-morning-light", name: "汉代晨光", meaning: "把铜镜、陶灶、车马饰和陶灯串成两千年前的一天。", tone: "han", symbol: "🪞", art: "./art/transparent-landmarks/cutout/关卡04-海昏侯宝藏.webp", gradient: GRADIENTS.han, preset: true }),
    define({ challengeId: "artifact-use", id: "tiger-true-shadow", name: "虎王真影", meaning: "用小鸟、双尾和完整活环这些真实细节，识破借影客留下的假影。", tone: "han", symbol: "虎", art: "./assets/challenges/jiangxi-museum/tiger-shadow-case-v4/06-finale-image2-web.webp", gradient: GRADIENTS.han, preset: true }),
    define({ challengeId: "animal-carriage", id: "family-old-ticket", name: "同行心愿票", meaning: "收好妈妈和随行长辈对这次旅行的期待与心意。", tone: "memory", symbol: "🎙", art: "./art/transparent-landmarks/train-station-landmark-cutout-v2.webp", gradient: GRADIENTS.memory, preset: true }),
    define({ challengeId: "safari-drive", id: "safari-tracks", name: "动物餐盒", meaning: "记住看懂动物想吃什么、选对食物并准确送达的本领。", tone: "animal", symbol: "🥕", art: "./art/transparent-landmarks/cutout/关卡07-车行探险.webp", gradient: GRADIENTS.animal, preset: true }),
    define({ challengeId: "animal-feet", id: "animal-friend-signals", name: "动物朋友的信号", meaning: "保存从动作、声音和身体语言读懂动物的六个发现。", tone: "animal", symbol: "🦒", art: "./art/transparent-landmarks/cutout/关卡08-动物脚掌.webp", gradient: GRADIENTS.animal, preset: true }),
    define({ challengeId: "dream-island-treehouse", id: "treehouse-moon-lamp", name: "树屋月灯", meaning: "记住住进树屋、隔着窗户感受动物邻居的夜晚。", tone: "forest", symbol: "🏡", art: "./art/transparent-landmarks/cutout/关卡09-梦幻岛树屋.webp", gradient: GRADIENTS.forest, preset: false }),
    define({ challengeId: "animal-breakfast", id: "breakfast-leaf", name: "树屋生灵勋章", meaning: "见证现实动物与饥荒生灵在梦幻岛树屋相遇。", tone: "care", symbol: "🌿", art: "./art/transparent-landmarks/cutout/关卡10-房间动物早餐.webp", gradient: GRADIENTS.care, preset: true }),
    define({ challengeId: "ice-snow-experience", id: "snow-courage", name: "冰雪勇气", meaning: "记住穿好装备、守住安全规则再勇敢玩冰雪。", tone: "ice", symbol: "❄️", art: "./art/transparent-landmarks/cutout/关卡11-冰雪体验.webp", gradient: GRADIENTS.ice, preset: true }),
    define({ challengeId: "time-manager", id: "on-time-hand", name: "准时指针", meaning: "保存看懂时间、留够路程并按时出发的本领。", tone: "time", symbol: "⏱️", art: "./art/transparent-landmarks/cutout/关卡12-时间小管家.webp", gradient: GRADIENTS.time, preset: true }),
    define({ challengeId: "safe-report-call", id: "safe-report-letter", name: "平安家书", meaning: "把两个小旅行家给爷爷奶奶、外公外婆的问候、见闻和道别收进一封平安家书。", tone: "communication", symbol: "✉", art: "./art/transparent-landmarks/cutout/关卡27-回家播报.webp", gradient: GRADIENTS.communication, preset: true }),
    define({ challengeId: "broken-bridge-baidi", id: "west-lake-family-light", name: "西湖留影", meaning: "把妈妈、随行长辈、可乐、二宝和西湖的桥留在四组照片里。", tone: "lake", symbol: "📷", art: "./art/transparent-landmarks/cutout/关卡13-断桥白堤.webp", gradient: GRADIENTS.lake, preset: true }),
    define({ challengeId: "gushan-museum", id: "gushan-silk-mark", name: "丝路印记碎片", meaning: "从金人武士、双头山羊和腰带残片中找回人物、细节与行动三枚真实印记。", tone: "museum", symbol: "印", art: "./art/transparent-landmarks/cutout/关卡14-孤山博物馆.webp", gradient: GRADIENTS.museum, preset: true }),
    define({ challengeId: "west-lake-cruise", id: "three-pools-water-light", name: "三潭水光", meaning: "记住晴天的水光与雨天的山色，读懂西湖在不同样子里都有自己的美。", tone: "lake", symbol: "⛵", art: "./art/transparent-landmarks/cutout/关卡15-西湖游船.webp", gradient: GRADIENTS.lake, preset: true }),
    define({ challengeId: "station-name-puzzle", id: "clay-fire-discoveries", name: "泥与火的发现", meaning: "保存对瓷器形状、颜色、工序和用途的六个认真发现。", tone: "porcelain", symbol: "📘", art: "./art/transparent-landmarks/cutout/关卡16-瓷都发现册-v2.webp", gradient: GRADIENTS.porcelain, preset: true }),
    define({ challengeId: "porcelain-birth", id: "porcelain-fire-rebirth", name: "瓷火新生", meaning: "记住泥经过成形、修坯、彩釉和烧窑变成瓷器。", tone: "kiln", symbol: "🔥", art: "./art/transparent-landmarks/cutout/关卡17-瓷器诞生.webp", gradient: GRADIENTS.kiln, preset: true }),
    define({ challengeId: "ceramic-pattern", id: "porcelain-light-record", name: "千年瓷光碎片", meaning: "从青花纹样、云耳细节和沉思罗汉的神情中，认出瓷器在不同时代的新本领。", tone: "porcelain", symbol: "瓷", art: "./assets/challenges/jingdezhen-museum/image2-v1/05-porcelain-light-complete-web.webp", gradient: GRADIENTS.porcelain, preset: true }),
    define({ challengeId: "pottery-wheel", id: "porcelain-together", name: "瓷匠同行勋章", meaning: "和伙伴们分工合作，完成一件通往长沙的旅行纪念瓷器。", tone: "pattern", symbol: "✣", art: "./art/transparent-landmarks/cutout/关卡19-亲手拉坯.webp", gradient: GRADIENTS.pattern, preset: true }),
    define({ challengeId: "sculpture-porcelain-factory", id: "porcelain-sculpture-idea", name: "瓷塑奇想", meaning: "保存发现瓷器也能变成立体人物和奇妙造型的惊喜。", tone: "porcelain", symbol: "🗿", art: "./art/transparent-landmarks/cutout/关卡20-雕塑瓷厂.webp", gradient: GRADIENTS.porcelain, preset: true }),
    define({ challengeId: "polite-no-spicy", id: "five-gifts-plan", name: "五份心意", meaning: "记住先想礼物送给谁，再看价签并选择便携的大小。", tone: "management", symbol: "🎁", art: "./art/transparent-landmarks/cutout/关卡21-礼物计划-v2.webp", gradient: GRADIENTS.management, preset: true }),
    define({ challengeId: "changsha-ordering", id: "family-table-plan", name: "一桌有数", meaning: "记住先定菜量、听全桌需要，再从推荐菜里搭出有肉、有菜、有下饭菜的一桌。", tone: "finance", symbol: "🥢", art: "./art/transparent-landmarks/cutout/关卡22-长沙点餐.webp", gradient: GRADIENTS.finance, preset: true }),
    define({ challengeId: "stinky-tofu-first-bite", id: "first-bite-courage", name: "第一口勇气", meaning: "记住面对陌生味道时可以尝试，也可以诚实表达感受。", tone: "courage", symbol: "😋", art: "./art/transparent-landmarks/cutout/关卡23-臭豆腐第一口.webp", gradient: GRADIENTS.courage, preset: false }),
    define({ challengeId: "crayfish-feast", id: "safe-crayfish-claw", name: "安全龙虾钳", meaning: "记住只吃剥好的尾部虾肉，并找齐咬硬壳、吞碎壳、辣手揉眼和不舒服仍继续吃四个危险行为。", tone: "safety", symbol: "🦞", art: "./art/transparent-landmarks/cutout/关卡24-小龙虾开席.webp", gradient: GRADIENTS.safety, preset: true }),
    define({ challengeId: "changsha-flavor-review", id: "changsha-flavor", name: "美食终章勋章", meaning: "把长沙美食与跨世界道别的温暖回忆珍藏起来。", tone: "feast", symbol: "🥣", art: "./art/transparent-landmarks/cutout/关卡25-长沙味道回顾.webp", gradient: GRADIENTS.feast, preset: true }),
    define({ challengeId: "photo-organizer", id: "photo-story-folder", name: "照片故事夹", meaning: "保存从许多照片中挑出线索、重新讲成旅行故事的能力。", tone: "memory", symbol: "🖼️", art: "./art/transparent-landmarks/cutout/关卡26-照片整理员.webp", gradient: GRADIENTS.memory, preset: true }),
    define({ challengeId: "home-announcement", id: "nine-day-memories", name: "九日回忆", meaning: "把两位小旅行家的六段声音收成一册完整的盛夏记忆。", tone: "memory", symbol: "🎙️", art: "./art/transparent-landmarks/cutout/关卡27-九日留声册-v2.webp", gradient: GRADIENTS.memory, preset: true }),

    define({ challengeId: "tengwang-pavilion-night", id: "river-tower-moonlight", name: "江楼月色", meaning: "保存远看滕王阁、听见江风并发现夜色变化的一刻。", tone: "heritage", symbol: "🌙", art: null, gradient: GRADIENTS.heritage, preset: false }),
    define({ challengeId: "change-making", id: "change-star-dial", name: "零钱星盘", meaning: "记住付了多少钱、应该找回多少零钱的计算方法。", tone: "finance", symbol: "🪙", art: null, gradient: GRADIENTS.finance, preset: false }),
    define({ challengeId: "sharing-count", id: "sharing-scale", name: "分享小秤", meaning: "保存先数人数、再判断食物够不够大家分享的习惯。", tone: "math", symbol: "⚖️", art: null, gradient: GRADIENTS.math, preset: false }),
    define({ challengeId: "want-or-need", id: "choice-compass", name: "选择指南针", meaning: "记住分清真正需要和只是想要，做出自己的选择。", tone: "finance", symbol: "🧭", art: null, gradient: GRADIENTS.finance, preset: false }),
    define({ challengeId: "daily-character", id: "daily-character-seal", name: "今日字印", meaning: "把旅行中第一次认出的那个汉字盖进记忆里。", tone: "literacy", symbol: "字", art: null, gradient: GRADIENTS.literacy, preset: false }),
    define({ challengeId: "menu-character", id: "menu-character-spoon", name: "菜单字勺", meaning: "保存从菜单里认出饭、汤、面或粉的识字发现。", tone: "literacy", symbol: "🥄", art: null, gradient: GRADIENTS.literacy, preset: false }),
    define({ challengeId: "signpost-word-hunt", id: "signpost-word-seal", name: "沿途字印", meaning: "把高铁站和南昌沿途独立认出的站、南昌、江盖进记忆里。", tone: "literacy", symbol: "字", art: "./art/transparent-landmarks/cutout/关卡03-沿途认字记.webp", gradient: GRADIENTS.literacy, preset: true }),
    define({ challengeId: "menu-word-hunt", id: "menu-word-spoon", name: "美食字勺", meaning: "保存从长沙门头和菜单里认出长沙、虾、豆的发现。", tone: "literacy", symbol: "🥄", art: "./art/transparent-landmarks/cutout/关卡23-菜单寻字记.webp", gradient: GRADIENTS.literacy, preset: true }),
    define({ challengeId: "trip-role-model", id: "trip-role-model-medal", name: "小标兵勋章", meaning: "记住勇敢开口、兄弟齐心和行囊自理这三项旅行本领。", tone: "management", symbol: "🏅", art: "./art/transparent-landmarks/cutout/候选关卡-旅途小标兵-v1.webp", gradient: GRADIENTS.management, preset: false }),
    define({ challengeId: "ticket-information", id: "ticket-magnifier", name: "票面放大镜", meaning: "记住在票面上找到日期、车次、车厢和座位。", tone: "rail", symbol: "🔎", art: null, gradient: GRADIENTS.rail, preset: false }),
    define({ challengeId: "same-character", id: "same-character-twins", name: "同字双星", meaning: "保存从相似字里准确找到完全相同汉字的眼力。", tone: "literacy", symbol: "双", art: null, gradient: GRADIENTS.literacy, preset: false }),
    define({ challengeId: "schedule-order", id: "schedule-rhythm", name: "行程节拍", meaning: "记住听清三个动作，再把一天安排排成正确顺序。", tone: "management", symbol: "🎵", art: null, gradient: GRADIENTS.management, preset: false }),
    define({ challengeId: "seat-map", id: "seat-coordinate", name: "座位坐标", meaning: "保存用排号和字母在座位图中找到位置的方法。", tone: "rail", symbol: "💺", art: null, gradient: GRADIENTS.rail, preset: false }),
    define({ challengeId: "luggage-sort", id: "luggage-sort-seal", name: "行囊分类章", meaning: "记住大行李和随身包分别适合装什么东西。", tone: "management", symbol: "🧳", art: null, gradient: GRADIENTS.management, preset: false }),
    define({ challengeId: "pattern-sequence", id: "pattern-baton", name: "规律接力棒", meaning: "保存发现颜色或图形规律并接出下一棒的思考。", tone: "logic", symbol: "🔷", art: null, gradient: GRADIENTS.logic, preset: false }),
    define({ challengeId: "polite-request", id: "polite-bell", name: "礼貌铃铛", meaning: "记住提出请求时说清需要，也照顾对方感受。", tone: "communication", symbol: "🔔", art: null, gradient: GRADIENTS.communication, preset: false }),
    define({ challengeId: "family-interview", id: "family-voice-bottle", name: "家人声音瓶", meaning: "把一个好问题和家人的真实回答一起保存下来。", tone: "communication", symbol: "🎤", art: null, gradient: GRADIENTS.communication, preset: false }),
    define({ challengeId: "emotion-checkin", id: "mood-weather", name: "心情天气", meaning: "保存看见自己的兴奋、害怕或疲倦并说出来的勇气。", tone: "emotion", symbol: "🌤️", art: null, gradient: GRADIENTS.emotion, preset: false }),
    define({ challengeId: "family-roles", id: "teamwork-gears", name: "合作齿轮", meaning: "记住一家人分工合作，能让旅行更轻松。", tone: "management", symbol: "⚙️", art: null, gradient: GRADIENTS.management, preset: false }),
    define({ challengeId: "daily-math", id: "travel-abacus", name: "旅行算珠", meaning: "保存把旅行里的数量变成一道自己会算的题。", tone: "math", symbol: "➕", art: null, gradient: GRADIENTS.math, preset: false }),
    define({ challengeId: "character-blocks", id: "character-block", name: "汉字积木块", meaning: "记住汉字也能拆成部件，再重新拼回完整的字。", tone: "literacy", symbol: "🧩", art: null, gradient: GRADIENTS.literacy, preset: false }),
    define({ challengeId: "route-three-steps", id: "three-step-signpost", name: "三步路标", meaning: "保存把一件事拆成三步、按顺序完成的方法。", tone: "management", symbol: "🚏", art: null, gradient: GRADIENTS.management, preset: false }),
    define({ challengeId: "little-bookkeeper", id: "little-ledger", name: "旅行小账本", meaning: "记住两笔花费怎样记下来，再算出一共用了多少。", tone: "finance", symbol: "📒", art: null, gradient: GRADIENTS.finance, preset: false }),
    define({ challengeId: "asking-directions", id: "directions-flag", name: "问路小旗", meaning: "保存向工作人员说清目的地、听懂方向的沟通方法。", tone: "communication", symbol: "🚩", art: null, gradient: GRADIENTS.communication, preset: false }),
    define({ challengeId: "safety-choice", id: "safety-shield", name: "安全护盾", meaning: "记住在动物园里不越线、不追赶，也不喂自带食物。", tone: "safety", symbol: "🛡️", art: null, gradient: GRADIENTS.safety, preset: true }),
    define({ challengeId: "one-minute-review", id: "one-minute-time-bottle", name: "一分钟时光瓶", meaning: "把谁、在哪里、做了什么说成一句完整的旅行回顾。", tone: "memory", symbol: "⌛", art: null, gradient: GRADIENTS.memory, preset: false })
  ];

  const REWARDS = Object.freeze(Object.fromEntries(
    rewardList.map((reward) => [reward.challengeId, reward])
  ));

  const EXPECTED_CHALLENGE_IDS = Object.freeze([
    "ticket-manager", "tengwang-pavilion-climb", "wanshou-palace-meal",
    "changsha-ordering", "animal-carriage", "stinky-tofu-first-bite",
    "safari-drive", "animal-feet", "dream-island-treehouse",
    "animal-breakfast", "ice-snow-experience", "time-manager", "safe-report-call",
    "broken-bridge-baidi", "gushan-museum", "west-lake-cruise",
    "station-name-puzzle", "porcelain-birth", "ceramic-pattern",
    "pottery-wheel", "sculpture-porcelain-factory", "polite-no-spicy",
    "haihunhou-treasure", "artifact-use", "tengwang-pavilion-night",
    "crayfish-feast", "photo-organizer", "home-announcement",
    "change-making", "sharing-count", "changsha-flavor-review",
    "want-or-need", "daily-character", "menu-character", "signpost-word-hunt", "menu-word-hunt", "trip-role-model", "ticket-information",
    "same-character", "schedule-order", "seat-map", "luggage-sort",
    "pattern-sequence", "polite-request", "family-interview", "emotion-checkin",
    "family-roles", "daily-math", "character-blocks", "route-three-steps",
    "little-bookkeeper", "asking-directions", "safety-choice", "one-minute-review"
  ]);

  function challengeIdentity(challenge) {
    if (typeof challenge === "string") return { id: challenge, title: challenge };
    if (challenge && typeof challenge === "object") {
      return {
        id: String(challenge.challengeId || challenge.id || ""),
        title: String(challenge.title || challenge.name || challenge.id || "")
      };
    }
    return { id: "", title: "" };
  }

  function safeId(value, fallback) {
    const cleaned = String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80);
    return cleaned || fallback;
  }

  function fallbackFor(challenge) {
    const identity = challengeIdentity(challenge);
    const title = identity.title || "旅行";
    const accents = TONE_ACCENTS.journey;
    return Object.freeze({
      challengeId: identity.id || "unknown-challenge",
      id: `fallback-${safeId(identity.id, "journey-memory")}`,
      name: `${title}记忆`,
      meaning: `保存这一次${title}的旅行体验。`,
      tone: "journey",
      symbol: "✦",
      art: null,
      gradient: GRADIENTS.journey,
      accent: accents[0],
      glow: accents[1],
      preset: false,
      explicit: false
    });
  }

  function get(challenge) {
    const identity = challengeIdentity(challenge);
    return REWARDS[identity.id] || fallbackFor(challenge);
  }

  function payloadFor(challenge) {
    const reward = get(challenge);
    return {
      fragmentRewardVersion: VERSION,
      challengeId: reward.challengeId,
      fragmentId: reward.id,
      fragmentName: reward.name,
      fragmentMeaning: reward.meaning,
      fragmentTone: reward.tone,
      fragmentSymbol: reward.symbol,
      fragmentArt: reward.art,
      fragmentGradient: reward.gradient,
      fragmentExplicit: reward.explicit
    };
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fragmentLabel(reward) {
    return /(碎片|勋章)$/.test(reward.name) ? reward.name : `${reward.name}碎片`;
  }

  const JFR_TONE_MAP = Object.freeze({
    rail: "rail",
    time: "rail",
    management: "rail",
    animal: "animal",
    forest: "animal",
    care: "animal",
    safety: "animal",
    ice: "ice",
    lake: "lake",
    porcelain: "porcelain",
    kiln: "porcelain",
    pattern: "porcelain",
    craft: "porcelain",
    logic: "porcelain",
    heritage: "han",
    han: "han",
    discovery: "han",
    museum: "han",
    feast: "food",
    finance: "food",
    courage: "food",
    communication: "memory",
    memory: "memory",
    math: "memory",
    literacy: "memory",
    emotion: "memory",
    journey: "memory"
  });

  function toneClass(reward) {
    return JFR_TONE_MAP[reward.tone] || "memory";
  }

  function styleVariables(reward) {
    return `--jfr-accent:${reward.accent};--jfr-glow:${reward.glow};--jfr-gradient:${reward.gradient};--jfr-symbol-color:#fff8d9;--jfr-art-fit:contain;--jfr-art-position:50% 50%;--jfr-fragment-shape:polygon(15% 3%,72% 7%,96% 25%,91% 73%,69% 96%,24% 91%,3% 68%,8% 27%)`;
  }

  function renderFragmentMedia(reward) {
    const art = reward.art
      ? `<img class="jfr-fragment-art" src="${escapeHtml(reward.art)}" alt="" draggable="false" decoding="async">`
      : "";
    return `${art}<span class="jfr-fragment-symbol" aria-hidden="true">${escapeHtml(reward.symbol)}</span>`;
  }

  function renderAward(challenge, options) {
    const reward = get(challenge);
    const config = options || {};
    const collected = Boolean(config.collected);
    const packing = Boolean(config.packing);
    const rewardedThisRun = Boolean(config.rewardedThisRun);
    const classes = [
      "jfr-layer",
      `jfr-tone-${toneClass(reward)}`,
      rewardedThisRun ? "jfr-is-new" : "",
      packing ? "jfr-is-packing" : "",
      collected ? "jfr-is-packed" : ""
    ].filter(Boolean).join(" ");
    const label = fragmentLabel(reward);
    const packDisabled = collected || packing;
    const packLabel = collected
      ? `${label}已收入行囊`
      : packing ? `${label}正在收入行囊` : `把${label}收入行囊`;
    const packText = collected ? "已收入行囊" : packing ? "正在收入" : "收入行囊";
    const fragmentClass = `jfr-fragment${reward.art ? " jfr-has-art" : ""}`;
    const particles = Array.from({ length: 6 }, () => '<i class="jfr-particle"></i>').join("");
    const completion = config.completionCopy
      ? `<p class="jfr-completion">${escapeHtml(config.completionCopy)}</p>`
      : "";
    return `<section class="${classes}" data-fragment-id="${escapeHtml(reward.id)}" data-challenge-id="${escapeHtml(reward.challengeId)}" style="${escapeHtml(styleVariables(reward))}" aria-label="${escapeHtml(label)}"><div class="jfr-reward"><div class="jfr-reward-stage"><span class="jfr-halo" aria-hidden="true"></span><span class="jfr-particles" aria-hidden="true">${particles}</span><div class="${fragmentClass}">${renderFragmentMedia(reward)}</div></div><div class="jfr-copy"><strong class="jfr-name">${escapeHtml(label)}</strong>${completion}<p class="jfr-meaning">${escapeHtml(reward.meaning)}</p></div><button type="button" class="jfr-pack-button" data-collect-fragment data-fragment-id="${escapeHtml(reward.id)}"${packDisabled ? " disabled" : ""} aria-label="${escapeHtml(packLabel)}"><span class="jfr-bag" aria-hidden="true"></span><b>${escapeHtml(packText)}</b></button></div></section>`;
  }

  function renderStart(challenge) {
    const reward = get(challenge);
    const identity = challengeIdentity(challenge);
    const challengeTitle = identity.title || "旅行互动";
    const label = fragmentLabel(reward);
    return `<section class="jfr-layer jfr-tone-${toneClass(reward)}" data-challenge-id="${escapeHtml(reward.challengeId)}" style="${escapeHtml(styleVariables(reward))}" aria-label="${escapeHtml(challengeTitle)}"><div class="jfr-start-screen"><button type="button" class="jfr-start-button" data-simple-complete data-challenge-id="${escapeHtml(reward.challengeId)}" aria-label="${escapeHtml(`开始${challengeTitle}，完成后获得${label}`)}"><span class="jfr-start-mark" aria-hidden="true">▶</span><b>开始</b></button></div></section>`;
  }

  function createMapBadge(challenge) {
    const reward = get(challenge);
    const label = fragmentLabel(reward);
    const classes = `jfr-node-badge jfr-tone-${toneClass(reward)}${reward.art ? " jfr-has-art" : ""}`;
    const art = reward.art
      ? `<img class="jfr-node-badge-art" src="${escapeHtml(reward.art)}" alt="" draggable="false" decoding="async">`
      : "";
    return `<span class="${classes}" data-fragment-id="${escapeHtml(reward.id)}" data-challenge-id="${escapeHtml(reward.challengeId)}" style="${escapeHtml(styleVariables(reward))}" role="img" aria-label="${escapeHtml(`已获得${label}，${reward.meaning}`)}">${art}<span class="jfr-node-badge-symbol" aria-hidden="true">${escapeHtml(reward.symbol)}</span></span>`;
  }

  function catalogIdsFrom(catalog) {
    if (Array.isArray(catalog)) {
      return catalog.map((item) => typeof item === "string" ? item : item && (item.id || item.challengeId));
    }
    if (catalog && typeof catalog.getCatalog === "function") {
      return catalogIdsFrom(catalog.getCatalog());
    }
    if (catalog && typeof catalog === "object") {
      return Object.values(catalog).map((item) => typeof item === "string" ? item : item && (item.id || item.challengeId));
    }
    return [];
  }

  function audit(catalog) {
    let source = "provided";
    let catalogIds;
    if (catalog) {
      catalogIds = catalogIdsFrom(catalog);
    } else if (window.JourneyChallengeSystem && typeof window.JourneyChallengeSystem.getCatalog === "function") {
      source = "JourneyChallengeSystem";
      catalogIds = catalogIdsFrom(window.JourneyChallengeSystem.getCatalog());
    } else {
      source = "expected-id-list";
      catalogIds = [...EXPECTED_CHALLENGE_IDS];
    }

    const normalizedCatalogIds = catalogIds.filter((id) => typeof id === "string" && id);
    const catalogSet = new Set(normalizedCatalogIds);
    const explicitIds = Object.keys(REWARDS);
    const explicitSet = new Set(explicitIds);
    const missing = [...catalogSet].filter((id) => !explicitSet.has(id));
    const extra = explicitIds.filter((id) => !catalogSet.has(id));
    const malformed = rewardList
      .filter((reward) => !reward.challengeId || !reward.id || !reward.name || !reward.meaning || !reward.tone || !reward.symbol || !reward.gradient || (reward.art !== null && typeof reward.art !== "string") || reward.explicit !== true)
      .map((reward) => reward.challengeId || "unknown");
    const rewardIds = rewardList.map((reward) => reward.id);
    const names = rewardList.map((reward) => reward.name);
    const duplicateRewardIds = rewardIds.filter((id, index) => rewardIds.indexOf(id) !== index);
    const duplicateNames = names.filter((name, index) => names.indexOf(name) !== index);
    const duplicateCatalogIds = normalizedCatalogIds.filter((id, index) => normalizedCatalogIds.indexOf(id) !== index);
    const presetWithArt = rewardList.filter((reward) => reward.preset && Boolean(reward.art)).length;
    const candidateWithOwnName = rewardList.filter((reward) => !reward.preset && Boolean(reward.name && reward.symbol)).length;
    const valid = normalizedCatalogIds.length === EXPECTED_COUNT
      && catalogSet.size === EXPECTED_COUNT
      && explicitIds.length === EXPECTED_COUNT
      && missing.length === 0
      && extra.length === 0
      && malformed.length === 0
      && duplicateRewardIds.length === 0
      && duplicateNames.length === 0
      && duplicateCatalogIds.length === 0
      && presetWithArt === 27
      && candidateWithOwnName === 26;

    return Object.freeze({
      valid,
      source,
      expectedCount: EXPECTED_COUNT,
      catalogCount: normalizedCatalogIds.length,
      explicitCount: explicitIds.length,
      presetWithArt,
      candidateWithOwnName,
      missing: Object.freeze(missing),
      extra: Object.freeze(extra),
      malformed: Object.freeze(malformed),
      duplicateRewardIds: Object.freeze([...new Set(duplicateRewardIds)]),
      duplicateNames: Object.freeze([...new Set(duplicateNames)]),
      duplicateCatalogIds: Object.freeze([...new Set(duplicateCatalogIds)])
    });
  }

  window.JourneyFragmentRewards = Object.freeze({
    VERSION,
    EXPECTED_COUNT,
    definitions: REWARDS,
    get,
    payloadFor,
    renderAward,
    renderStart,
    createMapBadge,
    audit,
    all() {
      return rewardList.slice();
    }
  });
}());
