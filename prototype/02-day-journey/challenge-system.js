/**
 * 每日三关的本地状态层。
 *
 * 后端替换边界：页面（例如 route-map.js）只应调用
 * window.JourneyChallengeSystem，不直接读取 localStorage。未来接后端时，
 * 保留本文件公开 API 与返回结构，仅把 readState / persistState / mutate
 * 替换为带 expectedRevision 和 clientMutationId 的接口即可。照片、录音等
 * Blob 不写入 localStorage；completeChallenge 的 payload 只保存可序列化元数据。
 */
(function () {
  "use strict";

  const STORAGE_KEY = "journey:summer-trip-2026:challenge-state:v2";
  const SCHEMA_VERSION = 1;
  const CATALOG_VERSION = "2026-08-01-v2";
  const PLAN_VERSION = "2026-summer-three-slots-v2";
  const ASSIGNMENT_LAYOUT_VERSION = "2026-08-10-food-finale-day19-fixed1";
  const JOURNEY_ID = "summer-trip-2026";
  const SLOT_IDS = Object.freeze(["slot-1", "slot-2", "slot-3"]);

  const challengeList = [
    // 当前预设：9 天 × 3 关。
    challenge("ticket-manager", "车票小管家", true, "management", "guardian-confirmation", "用 G242 真实班次练习认票、查检票口、找车厢和座位", "完成分步教学后，由家长现场验收", false),
    challenge("tengwang-pavilion-climb", "传送奇遇", false, "creation", "photo-set", "切斯特大饭店启动虫洞，小队在滕王阁共赏落霞", "根据剧情旁白和参考提示词完成两张创作图"),
    challenge("wanshou-palace-meal", "万寿宫开饭", false, "expression", "photo-or-voice", "从颜色、形状和香味观察一桌食物", "拍全桌或说出最想尝的食物"),

    challenge("changsha-ordering", "今晚我来点", false, "finance", "answer", "两大两小先定菜量，再询问长辈与家人，最后从杭州推荐菜里搭出一桌", "完成菜量识数、全桌沟通和菜品搭配三轮选择"),
    challenge("animal-carriage", "旅途悄悄话", true, "communication", "voice", "可乐和二宝分别秘密听取一个关于本次旅行的采访主题", "两人各主持一段不超过两分钟、可自由追问的家庭对话"),
    challenge("stinky-tofu-first-bite", "臭豆腐第一口", false, "experience", "answer", "闻起来和吃起来可能不同，也可以选择不吃", "选择香、特别或我先不吃"),

    challenge("safari-drive", "投喂巡游车", false, "game", "game", "看懂动物想吃什么，选对食物并完成投喂", "装入食物、反向瞄准，把正确食物送给动物"),
    challenge("animal-feet", "动物观察录", false, "reflection", "voice", "用六个启发式问题回想动物的动作、身体语言和相处方式", "六段录音可回听和重录，统一提交动物记忆"),
    challenge("dream-island-treehouse", "梦幻岛树屋", false, "experience", "guardian-confirmation", "到达后认识树屋房间、窗外和安全边界", "该体验已合并进梦幻岛早安册", false),

    challenge("animal-breakfast", "南通森迪梦幻岛树屋", false, "creation", "photo-set", "虫洞抵达森林树屋，现实动物与饥荒生灵开启跨次元派对", "根据剧情旁白和参考提示词完成两张创作图"),
    challenge("ice-snow-experience", "一起堆雪人", false, "game", "game", "可乐和二宝轮流接材料，做出两个不一样的雪人", "移动雪橇接住需要的材料，躲开干扰物"),
    challenge("time-manager", "返程时间小管家", true, "management", "answer", "返程前把换衣、行李和出门顺序排好", "按稳妥顺序完成三步出发准备"),
    challenge("safe-report-call", "遥报旅途安", true, "communication", "guardian-confirmation", "兄弟两人共同向爷爷奶奶、外公外婆问好，报告平安并分享旅途见闻", "完成四位长辈问候、两人分享见闻和礼貌道别三项任务"),

    challenge("broken-bridge-baidi", "西湖留影册", false, "family", "photo-set", "提前看清四格：四人合照、妈妈、随行长辈和西湖桥影", "四格照片可分开完成，支持宽松识别或家长确认"),
    challenge("gushan-museum", "丝路印记案", false, "culture", "photo-or-answer", "在孤山馆区现场找回三枚丝路印记", "金人武士拍照、双头山羊观察选择、腰带残片故事选择"),
    challenge("west-lake-cruise", "晴雨诗境", false, "culture", "game", "在眼前的晴雨变化中理解《饮湖上初晴后雨》的诗词意象", "拨动晴雨舵，让水光、山色与苏轼的诗句在现场相遇"),

    challenge("station-name-puzzle", "瓷都发现册", false, "reflection", "voice", "用六个启发式问题回想瓷器的形状、颜色、工序和用途", "六段录音可回听和重录，统一提交瓷都发现"),
    challenge("porcelain-birth", "瓷器诞生", false, "sequence", "answer", "用真实工艺视频认识练泥、拉坯、修坯、彩釉和烧窑", "听完五段讲解后完成四轮卡通工序判断"),
    challenge("ceramic-pattern", "千年瓷光案", false, "culture", "photo-or-answer", "沿景德镇中国陶瓷博物馆基本陈列，找回青花、天蓝釉和瓷塑的三处瓷光坐标", "元青花梅瓶拍照、云耳细节与瓷塑表达两道 A/B/C"),

    challenge("pottery-wheel", "瓷都奇遇", false, "creation", "photo-set", "探险小队游览瓷巷并在作坊合作制作纪念瓷器", "根据剧情旁白和参考提示词完成两张创作图"),
    challenge("sculpture-porcelain-factory", "泥人逛街", false, "observation", "photo-set", "一路多拍景德镇街巷里的人、泥人和小朋友的酷姿势", "从旅途中选出四张不同内容的照片，组成一组街巷记忆"),
    challenge("polite-no-spicy", "礼物计划", false, "management", "answer", "妈妈奖励500元共同预算，为5份礼物做计划", "选择收礼人、识读价签并选择便携的礼物大小"),

    challenge("haihunhou-treasure", "汉代的一天", false, "culture", "answer", "用江西省博物馆四件真实藏品串起汉代人的一天", "听线索识别铜镜、陶灶、车马饰和陶灯"),
    challenge("artifact-use", "虎王失影案", false, "culture", "photo-or-answer", "沿江西省博物馆真实展线调查虎王的假影", "验真虎王、学习前后守望、拍下玉羽人和日光铜镜"),
    challenge("tengwang-pavilion-night", "滕王阁夜景", false, "culture", "photo-or-voice", "滕王阁、王勃和赣江的短故事", "拍楼与江或录一段江风"),

    challenge("crayfish-feast", "小龙虾开席", false, "safety", "answer", "在聚味瞿记先选做法、辨认尾部虾肉，再找齐四个危险行为", "完成口味任选、虾肉识别和危险行为全选"),
    challenge("photo-organizer", "照片整理员", true, "management", "photo-choice", "从旅行记忆中选择三个类别", "选三张照片组成故事"),
    challenge("home-announcement", "九日留声册", true, "reflection", "voice", "六个预设问题轮流记录两位小旅行家的旅行回望", "每题录音可回听和重录，六段统一提交"),

    // 通用候选区：其中“动物园安全官”已提升为正式预设，其余关卡留在候选池。
    challenge("change-making", "找零挑战", true, "finance", "answer", "播放商品价格和支付金额", "选择正确找零"),
    challenge("sharing-count", "够不够分", true, "math", "answer", "给出食物和人数", "判断是否够全家分"),
    challenge("changsha-flavor-review", "美食终章", true, "creation", "photo-set", "五人小队共享长沙美食，并在虫洞关闭前温暖道别", "根据剧情旁白和参考提示词完成两张创作图"),
    challenge("want-or-need", "想要还是需要", true, "finance", "answer", "比较必须带的水和想买的玩具", "选择需要或想要"),
    challenge("daily-character", "今日一字", true, "literacy", "answer-or-photo", "读出一个与当天有关的汉字", "选择或拍下这个字"),
    challenge("menu-character", "菜单认字", true, "literacy", "answer", "读出饭、汤、面、粉中的一个字", "选择对应菜图"),
    challenge("signpost-word-hunt", "沿途认字记", true, "literacy", "guardian-confirmation", "从高铁站到南昌沿途寻找站、南昌、江", "三组字词各找到3处以上后由家长确认"),
    challenge("menu-word-hunt", "菜单寻字记", true, "literacy", "guardian-confirmation", "在长沙门头和菜单中寻找长沙、虾、豆", "三组字词各找到3处以上后由家长确认"),
    challenge("trip-role-model", "旅途小标兵", true, "growth", "guardian-confirmation", "全天练习主动沟通、兄弟合作和行李自理", "完成三项线下成长任务后由妈妈确认"),
    challenge("ticket-information", "票面信息", true, "management", "answer", "认识日期、车次、车厢和座位", "选择正确票面信息"),
    challenge("same-character", "同字配对", true, "literacy", "answer", "展示一个汉字和两个相似字", "选择完全相同的字"),
    challenge("schedule-order", "行程排一排", true, "management", "answer", "播放当天三个动作", "选择正确先后顺序"),
    challenge("seat-map", "座位在哪里", true, "spatial", "answer", "用图形座位表解释排号和字母", "选择虚拟座位"),
    challenge("luggage-sort", "行李怎么分", true, "management", "answer", "说明大行李和随身包分别放什么", "选择物品应放哪边"),
    challenge("pattern-sequence", "图形接龙", true, "logic", "answer", "播放一组颜色或花纹规律", "选择下一个图形"),
    challenge("polite-request", "礼貌怎么说", true, "communication", "answer-or-voice", "演示提出需求的两种说法", "选择更礼貌的一句或跟读"),
    challenge("family-interview", "小小采访员", true, "communication", "voice", "给出一个适合问家人的短问题", "录下一问一答"),
    challenge("emotion-checkin", "情绪报到", true, "emotion", "answer", "介绍兴奋、害怕和累了三种感受", "选择当前表情"),
    challenge("family-roles", "家庭分工", true, "management", "answer", "说明拿水、看票、拍照三项工作", "为家人选择任务"),
    challenge("daily-math", "今日算一算", true, "math", "answer", "出一道十以内的旅行算术题", "选择正确答案"),
    challenge("character-blocks", "汉字积木", true, "literacy", "answer", "把一个常见字拆成简单部件", "选择正确组合"),
    challenge("route-three-steps", "路线三步走", true, "management", "answer", "给出三个日常行动", "排出合理顺序"),
    challenge("little-bookkeeper", "小小记账员", true, "finance", "answer", "展示两笔简单消费", "算出一共花了多少"),
    challenge("asking-directions", "问路练习", true, "communication", "answer-or-voice", "示范向工作人员问路", "选择或跟读清楚的一句"),
    challenge("safety-choice", "动物园安全官", false, "safety", "answer", "用园区场景认识不越线、不追赶和不喂自带食物", "完成三道现场安全判断"),
    challenge("one-minute-review", "一分钟复盘", true, "reflection", "voice", "用谁、哪里、做了什么回想一段经历", "录一句完整回顾")
  ];

  const catalog = Object.freeze(Object.fromEntries(
    challengeList.map((item) => [item.id, Object.freeze(item)])
  ));

  const defaultAssignments = Object.freeze({
    "2026-08-11": Object.freeze(["ticket-manager", "tengwang-pavilion-climb", "signpost-word-hunt"]),
    "2026-08-12": Object.freeze(["haihunhou-treasure", "artifact-use", "animal-carriage"]),
    "2026-08-13": Object.freeze(["safari-drive", "animal-feet", "safety-choice"]),
    "2026-08-14": Object.freeze(["animal-breakfast", "ice-snow-experience", "changsha-ordering"]),
    "2026-08-15": Object.freeze(["broken-bridge-baidi", "gushan-museum", "west-lake-cruise"]),
    "2026-08-16": Object.freeze(["station-name-puzzle", "porcelain-birth", "ceramic-pattern"]),
    "2026-08-17": Object.freeze(["pottery-wheel", "sculpture-porcelain-factory", "polite-no-spicy"]),
    "2026-08-18": Object.freeze(["menu-word-hunt", "crayfish-feast", "trip-role-model"]),
    "2026-08-19": Object.freeze(["safe-report-call", "changsha-flavor-review", "home-announcement"])
  });

  let memoryState = null;
  const subscribers = new Set();

  assertStaticData();
  ensureState();

  function challenge(id, title, filler, category, submitType, prompt, interaction, candidateEligible = true) {
    return {
      id,
      revision: 1,
      title,
      filler,
      type: filler ? "filler" : "scenic",
      category,
      submitType,
      prompt,
      interaction,
      enabled: true,
      candidateEligible
    };
  }

  function assertStaticData() {
    if (challengeList.length !== 54) throw new Error("关卡目录必须恰好包含 54 关");
    if (Object.keys(catalog).length !== 54) throw new Error("关卡 id 必须全局唯一");

    const presetIds = Object.values(defaultAssignments).flat();
    if (Object.keys(defaultAssignments).length !== 9 || presetIds.length !== 27) {
      throw new Error("默认方案必须是 9 天、每天 3 关");
    }
    if (new Set(presetIds).size !== presetIds.length) {
      throw new Error("默认方案内不能重复预设同一关");
    }
    presetIds.forEach((id) => {
      if (!catalog[id]) throw new Error(`默认方案引用了未知关卡：${id}`);
    });
  }

  function createInitialState(assignmentPlan) {
    const now = new Date().toISOString();
    const state = {
      schemaVersion: SCHEMA_VERSION,
      catalogVersion: CATALOG_VERSION,
      planVersion: PLAN_VERSION,
      assignmentLayoutVersion: ASSIGNMENT_LAYOUT_VERSION,
      journeyId: JOURNEY_ID,
      runId: createId("run"),
      revision: 0,
      nextAssignmentSequence: 1,
      assignments: {},
      completion: {},
      submissions: {},
      switchHistory: [],
      createdAt: now,
      updatedAt: now
    };

    Object.entries(assignmentPlan).forEach(([dayId, ids]) => {
      state.assignments[dayId] = {};
      SLOT_IDS.forEach((slotId, slotIndex) => {
        const challengeId = ids[slotIndex];
        const assignmentId = nextAssignmentId(state, dayId, slotId);
        state.assignments[dayId][slotId] = {
          assignmentId,
          challengeId,
          challengeRevision: catalog[challengeId].revision,
          source: "preset",
          assignedAt: now
        };
        state.completion[assignmentId] = emptyProgress();
      });
    });

    return state;
  }

  function emptyProgress() {
    return {
      status: "idle",
      previewedAt: null,
      startedAt: null,
      submittedAt: null,
      replacedAt: null,
      submissionId: null,
      draft: null,
      draftUpdatedAt: null
    };
  }

  function nextAssignmentId(state, dayId, slotId) {
    const sequence = String(state.nextAssignmentSequence).padStart(3, "0");
    state.nextAssignmentSequence += 1;
    return `asg:${state.runId}:${dayId}:${slotId}:${sequence}`;
  }

  function createId(prefix) {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return `${prefix}:${crypto.randomUUID()}`;
    }
    return `${prefix}:${Date.now().toString(36)}:${Math.random().toString(36).slice(2, 10)}`;
  }

  function getStorage() {
    try {
      return window.localStorage || null;
    } catch (_) {
      return null;
    }
  }

  function pruneStateBackups(storage, keepCount) {
    if (!storage) return;
    const prefix = `${STORAGE_KEY}:backup:`;
    const keys = [];
    for (let index = 0; index < storage.length; index += 1) {
      const key = storage.key(index);
      if (key && key.startsWith(prefix)) keys.push(key);
    }
    keys.sort((a, b) => b.localeCompare(a));
    keys.slice(Math.max(0, keepCount)).forEach((key) => {
      try { storage.removeItem(key); } catch (_) {}
    });
  }

  function ensureState() {
    const storage = getStorage();
    if (storage) {
      try {
        const raw = storage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (isUsableState(parsed)) {
            if (migrateAssignmentLayout(parsed)) persistState(parsed);
            else memoryState = parsed;
            return clone(parsed);
          }
          storage.setItem(`${STORAGE_KEY}:invalid:${Date.now()}`, raw);
        }
      } catch (_) {
        // 无法读取、解析或备份时，降级为本次会话内存状态。
      }
    }

    if (!memoryState) {
      memoryState = createInitialState(defaultAssignments);
      persistState(memoryState);
    }
    return clone(memoryState);
  }

  function readState() {
    const storage = getStorage();
    if (storage) {
      try {
        const raw = storage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (isUsableState(parsed)) {
            if (migrateAssignmentLayout(parsed)) persistState(parsed);
            else memoryState = parsed;
            return clone(parsed);
          }
        }
      } catch (_) {
        // 读取失败时继续使用最后一次有效的内存快照。
      }
    }
    return ensureState();
  }

  function persistState(state) {
    memoryState = clone(state);
    const storage = getStorage();
    if (!storage) return;
    const serialized = JSON.stringify(state);
    try {
      storage.setItem(STORAGE_KEY, serialized);
    } catch (_) {
      // 高频原型回归会积累备份；空间不足时只清理由本状态层创建的旧备份。
      pruneStateBackups(storage, 0);
      try { storage.setItem(STORAGE_KEY, serialized); } catch (_) {}
    }
  }

  function migrateAssignmentLayout(state) {
    if (!state || state.assignmentLayoutVersion === ASSIGNMENT_LAYOUT_VERSION) return false;
    const day11 = state.assignments?.["2026-08-11"];
    const day13 = state.assignments?.["2026-08-13"];
    const day14 = state.assignments?.["2026-08-14"];
    const day18 = state.assignments?.["2026-08-18"];
    const day19 = state.assignments?.["2026-08-19"];
    const matchesPreviousPreset = day14?.["slot-3"]?.challengeId === "time-manager"
      && day18?.["slot-1"]?.challengeId === "changsha-ordering"
      && day18?.["slot-2"]?.challengeId === "stinky-tofu-first-bite"
      && day18?.["slot-3"]?.challengeId === "crayfish-feast"
      && day19?.["slot-1"]?.challengeId === "changsha-flavor-review";

    if (matchesPreviousPreset) {
      const timeManager = day14["slot-3"];
      const ordering = day18["slot-1"];
      const stinkyTofu = day18["slot-2"];
      const crayfish = day18["slot-3"];
      const flavorReview = day19["slot-1"];
      day14["slot-3"] = ordering;
      day18["slot-1"] = stinkyTofu;
      day18["slot-2"] = crayfish;
      day18["slot-3"] = flavorReview;
      day19["slot-1"] = timeManager;
      [ordering, stinkyTofu, crayfish, flavorReview, timeManager].forEach((assignment) => {
        assignment.challengeRevision = catalog[assignment.challengeId]?.revision || assignment.challengeRevision;
      });
      state.revision += 1;
      state.updatedAt = new Date().toISOString();
    }
    const oldTreehouse = day13?.["slot-3"];
    const oldTreehouseProgress = oldTreehouse ? state.completion?.[oldTreehouse.assignmentId] : null;
    if (oldTreehouse?.challengeId === "dream-island-treehouse" && oldTreehouseProgress?.status !== "submitted") {
      oldTreehouse.challengeId = "safety-choice";
      oldTreehouse.challengeRevision = catalog["safety-choice"].revision;
      oldTreehouse.source = "preset";
      state.completion[oldTreehouse.assignmentId] = emptyProgress();
      state.revision += 1;
      state.updatedAt = new Date().toISOString();
    }
    [
      { day: day11, slotId: "slot-3", from: "wanshou-palace-meal", to: "signpost-word-hunt" },
      { day: day18, slotId: "slot-1", from: "stinky-tofu-first-bite", to: "menu-word-hunt" }
    ].forEach(({ day, slotId, from, to }) => {
      const assignment = day?.[slotId];
      const progress = assignment ? state.completion?.[assignment.assignmentId] : null;
      if (assignment?.challengeId !== from || progress?.status === "submitted") return;
      assignment.challengeId = to;
      assignment.challengeRevision = catalog[to].revision;
      assignment.source = "preset";
      state.completion[assignment.assignmentId] = emptyProgress();
      state.revision += 1;
      state.updatedAt = new Date().toISOString();
    });
    const day14Third = day14?.["slot-3"];
    const day14ThirdProgress = day14Third ? state.completion?.[day14Third.assignmentId] : null;
    if (day14Third && day14Third.challengeId !== "changsha-ordering" && day14ThirdProgress?.status !== "submitted") {
      day14Third.challengeId = "changsha-ordering";
      day14Third.challengeRevision = catalog["changsha-ordering"].revision;
      day14Third.source = "preset";
      state.completion[day14Third.assignmentId] = emptyProgress();
      state.revision += 1;
      state.updatedAt = new Date().toISOString();
    }
    const day19First = day19?.["slot-1"];
    const day19FirstProgress = day19First ? state.completion?.[day19First.assignmentId] : null;
    if (day19First && day19First.challengeId !== "safe-report-call" && day19FirstProgress?.status !== "submitted") {
      day19First.challengeId = "safe-report-call";
      day19First.challengeRevision = catalog["safe-report-call"].revision;
      day19First.source = "preset";
      state.completion[day19First.assignmentId] = emptyProgress();
      state.revision += 1;
      state.updatedAt = new Date().toISOString();
    }
    [
      { day: day18, slotId: "slot-3", to: "trip-role-model" },
      { day: day19, slotId: "slot-2", to: "changsha-flavor-review" }
    ].forEach(({ day, slotId, to }) => {
      const assignment = day?.[slotId];
      const progress = assignment ? state.completion?.[assignment.assignmentId] : null;
      if (!assignment || assignment.challengeId === to || progress?.status === "submitted") return;
      assignment.challengeId = to;
      assignment.challengeRevision = catalog[to].revision;
      assignment.source = "preset";
      state.completion[assignment.assignmentId] = emptyProgress();
      state.revision += 1;
      state.updatedAt = new Date().toISOString();
    });
    state.assignmentLayoutVersion = ASSIGNMENT_LAYOUT_VERSION;
    return true;
  }

  function isUsableState(state) {
    return Boolean(
      state &&
      state.schemaVersion === SCHEMA_VERSION &&
      state.catalogVersion === CATALOG_VERSION &&
      state.planVersion === PLAN_VERSION &&
      state.journeyId === JOURNEY_ID &&
      typeof state.runId === "string" &&
      Number.isInteger(state.revision) &&
      Number.isInteger(state.nextAssignmentSequence) &&
      state.assignments &&
      state.completion &&
      state.submissions &&
      Array.isArray(state.switchHistory)
    );
  }

  function clone(value) {
    if (value === undefined) return undefined;
    return JSON.parse(JSON.stringify(value));
  }

  function serializablePayload(payload) {
    if (payload === undefined) return null;
    try {
      return clone(payload);
    } catch (_) {
      throw new TypeError("提交内容必须是可序列化数据；照片和录音请只传引用或元数据");
    }
  }

  function normalizeSlotId(slotIndex) {
    if (typeof slotIndex === "string" && SLOT_IDS.includes(slotIndex)) return slotIndex;
    if (Number.isInteger(slotIndex) && slotIndex >= 0 && slotIndex < SLOT_IDS.length) {
      return SLOT_IDS[slotIndex];
    }
    throw new RangeError("slotIndex 必须是 0、1、2，或 slot-1、slot-2、slot-3");
  }

  function requireAssignment(state, dayId, slotIndex) {
    const slotId = normalizeSlotId(slotIndex);
    const assignment = state.assignments[dayId] && state.assignments[dayId][slotId];
    if (!assignment) throw new Error(`找不到关卡位置：${dayId} / ${slotId}`);
    return { slotId, assignment };
  }

  function resolveAssignment(state, dayId, slotId) {
    const assignment = state.assignments[dayId][slotId];
    const progress = state.completion[assignment.assignmentId] || emptyProgress();
    const item = catalog[assignment.challengeId];
    return {
      slotId,
      slotIndex: SLOT_IDS.indexOf(slotId),
      ...clone(assignment),
      title: item ? item.title : assignment.challengeId,
      filler: item ? item.filler : false,
      challenge: item ? clone(item) : null,
      progress: clone(progress),
      locked: progress.status === "submitted"
    };
  }

  function mutate(type, mutator) {
    const state = readState();
    const outcome = mutator(state) || {};
    if (outcome.changed === false) return clone(outcome.value);

    state.revision += 1;
    state.catalogVersion = CATALOG_VERSION;
    state.updatedAt = new Date().toISOString();
    persistState(state);
    emit({ type, revision: state.revision, value: clone(outcome.value) });
    return clone(outcome.value);
  }

  function emit(event) {
    subscribers.forEach((listener) => {
      try {
        listener(clone(event));
      } catch (_) {
        // 一个监听器报错不能中断状态提交。
      }
    });
  }

  function getCatalog() {
    return challengeList.map((item) => clone(item));
  }

  function getChallenge(challengeId) {
    return catalog[challengeId] ? clone(catalog[challengeId]) : null;
  }

  function getDayAssignments(dayId) {
    const state = readState();
    if (!state.assignments[dayId]) return [];
    return SLOT_IDS.map((slotId) => resolveAssignment(state, dayId, slotId));
  }

  function getProgress(dayId, slotIndex) {
    const state = readState();
    const { slotId, assignment } = requireAssignment(state, dayId, slotIndex);
    const progress = state.completion[assignment.assignmentId] || emptyProgress();
    return {
      dayId,
      slotId,
      slotIndex: SLOT_IDS.indexOf(slotId),
      assignmentId: assignment.assignmentId,
      challengeId: assignment.challengeId,
      ...clone(progress),
      locked: progress.status === "submitted"
    };
  }

  function normalizeExcludedIds(excludedIds) {
    if (!excludedIds) return [];
    if (typeof excludedIds === "string") return [excludedIds];
    if (excludedIds instanceof Set) return Array.from(excludedIds);
    if (Array.isArray(excludedIds)) return excludedIds;
    throw new TypeError("excludedIds 必须是数组、Set 或单个关卡 id");
  }

  function candidateIds(state, excludedIds) {
    const assignedIds = new Set();
    Object.values(state.assignments).forEach((day) => {
      Object.values(day).forEach((assignment) => assignedIds.add(assignment.challengeId));
    });

    const submittedIds = new Set(
      Object.values(state.submissions).map((submission) => submission.challengeId)
    );
    const extraIds = new Set(normalizeExcludedIds(excludedIds));

    return challengeList
      .filter((item) =>
        item.enabled &&
        item.candidateEligible !== false &&
        !assignedIds.has(item.id) &&
        !submittedIds.has(item.id) &&
        !extraIds.has(item.id)
      )
      .map((item) => item.id);
  }

  function getCandidates(dayId, slotIndex, excludedIds) {
    const state = readState();
    requireAssignment(state, dayId, slotIndex);
    return candidateIds(state, excludedIds).map((id) => clone(catalog[id]));
  }

  function canSwitch(dayId, slotIndex) {
    const state = readState();
    const { assignment } = requireAssignment(state, dayId, slotIndex);
    return state.completion[assignment.assignmentId]?.status !== "submitted";
  }

  function markPreviewed(dayId, slotIndex) {
    return mutate("previewed", (state) => {
      const { assignment } = requireAssignment(state, dayId, slotIndex);
      const progress = state.completion[assignment.assignmentId];
      if (progress.previewedAt) return { changed: false, value: progress };
      progress.previewedAt = new Date().toISOString();
      return { value: progress };
    });
  }

  function markStarted(dayId, slotIndex) {
    return mutate("started", (state) => {
      const { assignment } = requireAssignment(state, dayId, slotIndex);
      const progress = state.completion[assignment.assignmentId];
      if (progress.status === "submitted" || progress.status === "started") {
        return { changed: false, value: progress };
      }
      if (progress.status !== "idle") throw new Error("当前关卡状态不能开始");
      progress.status = "started";
      progress.startedAt = new Date().toISOString();
      return { value: progress };
    });
  }

  function saveDraft(dayId, slotIndex, assignmentId, draft) {
    return mutate("draft-saved", (state) => {
      const { assignment } = requireAssignment(state, dayId, slotIndex);
      if (assignment.assignmentId !== assignmentId) {
        throw new Error("这一关刚刚换过，请重新打开");
      }
      const progress = state.completion[assignment.assignmentId];
      if (progress.status === "submitted") {
        return { changed: false, value: progress };
      }
      if (progress.status === "replaced") throw new Error("已换下的关卡不能保存进度");

      progress.draft = serializablePayload(draft);
      progress.draftUpdatedAt = new Date().toISOString();
      return { value: progress };
    });
  }

  function completeChallenge(dayId, slotIndex, payload) {
    return mutate("completed", (state) => {
      const { slotId, assignment } = requireAssignment(state, dayId, slotIndex);
      const progress = state.completion[assignment.assignmentId];
      if (progress.status === "submitted") {
        return {
          changed: false,
          value: {
            assignment: resolveAssignment(state, dayId, slotId),
            submission: state.submissions[progress.submissionId]
          }
        };
      }
      if (progress.status === "replaced") throw new Error("已换下的关卡不能提交");

      const now = new Date().toISOString();
      const submissionId = createId("sub");
      const clientMutationId = createId("mutation");
      const submission = {
        submissionId,
        assignmentId: assignment.assignmentId,
        challengeId: assignment.challengeId,
        challengeRevision: assignment.challengeRevision,
        dayId,
        slotId,
        submitType: catalog[assignment.challengeId]?.submitType || "answer",
        payload: serializablePayload(payload),
        submittedAt: now,
        clientMutationId
      };

      state.submissions[submissionId] = submission;
      progress.status = "submitted";
      progress.startedAt = progress.startedAt || now;
      progress.submittedAt = now;
      progress.submissionId = submissionId;

      return {
        value: {
          assignment: resolveAssignment(state, dayId, slotId),
          submission
        }
      };
    });
  }

  function switchChallenge(dayId, slotIndex, newChallengeId, options) {
    const config = typeof options === "string" ? { reason: options } : (options || {});
    return mutate("switched", (state) => {
      const { slotId, assignment: oldAssignment } = requireAssignment(state, dayId, slotIndex);
      const oldProgress = state.completion[oldAssignment.assignmentId];
      if (oldProgress.status === "submitted") throw new Error("已提交的关卡不能切换");
      if (!catalog[newChallengeId]) throw new Error(`未知候选关卡：${newChallengeId}`);

      const availableIds = candidateIds(state, config.excludedIds);
      if (!availableIds.includes(newChallengeId)) {
        throw new Error("该关卡已被预设、已提交或不在当前候选池中");
      }

      const now = new Date().toISOString();
      const newAssignmentId = nextAssignmentId(state, dayId, slotId);
      oldProgress.status = "replaced";
      oldProgress.replacedAt = now;

      const newAssignment = {
        assignmentId: newAssignmentId,
        challengeId: newChallengeId,
        challengeRevision: catalog[newChallengeId].revision,
        source: "switch",
        assignedAt: now
      };
      state.assignments[dayId][slotId] = newAssignment;
      state.completion[newAssignmentId] = emptyProgress();

      const historyItem = {
        switchId: createId("switch"),
        dayId,
        slotId,
        slotIndex: SLOT_IDS.indexOf(slotId),
        fromAssignmentId: oldAssignment.assignmentId,
        fromChallengeId: oldAssignment.challengeId,
        toAssignmentId: newAssignmentId,
        toChallengeId: newChallengeId,
        reason: config.reason || "manual",
        switchedAt: now,
        clientMutationId: createId("mutation")
      };
      state.switchHistory.push(historyItem);

      return {
        value: {
          assignment: resolveAssignment(state, dayId, slotId),
          history: historyItem
        }
      };
    });
  }

  function getHistory() {
    return clone(readState().switchHistory);
  }

  function getSubmissionHistory() {
    return Object.values(clone(readState().submissions))
      .sort((a, b) => a.submittedAt.localeCompare(b.submittedAt));
  }

  function getStateSnapshot() {
    return readState();
  }

  function reset(mode) {
    const resetMode = mode || "restore-default-plan";
    const oldState = readState();
    let plan = defaultAssignments;

    if (resetMode === "keep-current-plan") {
      plan = {};
      Object.entries(oldState.assignments).forEach(([dayId, day]) => {
        plan[dayId] = SLOT_IDS.map((slotId) => day[slotId].challengeId);
      });
    } else if (resetMode !== "restore-default-plan") {
      throw new Error("reset mode 只支持 keep-current-plan 或 restore-default-plan");
    }

    const storage = getStorage();
    if (storage) {
      pruneStateBackups(storage, 2);
      try {
        storage.setItem(`${STORAGE_KEY}:backup:${Date.now()}`, JSON.stringify(oldState));
      } catch (_) {
        // 备份失败不阻断用户主动重置。
      }
    }

    const nextState = createInitialState(plan);
    persistState(nextState);
    emit({ type: "reset", revision: nextState.revision, mode: resetMode });
    return getStateSnapshot();
  }

  function subscribe(listener) {
    if (typeof listener !== "function") throw new TypeError("listener 必须是函数");
    subscribers.add(listener);
    return function unsubscribe() {
      subscribers.delete(listener);
    };
  }

  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY || !event.newValue) return;
    try {
      const nextState = JSON.parse(event.newValue);
      if (!isUsableState(nextState)) return;
      memoryState = nextState;
      emit({ type: "external-change", revision: nextState.revision });
    } catch (_) {
      // 忽略其他标签页写入的无效状态。
    }
  });

  window.JourneyChallengeSystem = Object.freeze({
    STORAGE_KEY,
    SCHEMA_VERSION,
    CATALOG_VERSION,
    PLAN_VERSION,
    SLOT_IDS,
    getCatalog,
    getChallenge,
    getDayAssignments,
    getProgress,
    getCandidates,
    canSwitch,
    markPreviewed,
    markStarted,
    saveDraft,
    completeChallenge,
    switchChallenge,
    getHistory,
    getSubmissionHistory,
    getStateSnapshot,
    reset,
    subscribe
  });
}());
