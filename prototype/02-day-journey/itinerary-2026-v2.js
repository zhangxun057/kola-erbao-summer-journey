(function () {
  "use strict";

  const itinerary = {
    version: "2026-08-10-v5-day2-haihunhou",
    title: "可乐和二宝｜2026 暑期旅行",
    range: {
      start: "2026-08-11",
      end: "2026-08-19"
    },
    currentPrototypeDate: "2026-08-14",
    baselineSource: "../../暑期旅行计划-终版.md",
    confirmedChanges: [
      "路线改为贵阳、南昌、南通、杭州、景德镇、长沙、贵阳，取消武汉章节",
      "8 月 11 日滕王阁登阁并在万寿宫逛吃，不去八一广场和八一起义纪念馆",
      "8 月 12 日退房后携带行李前往南昌汉代海昏侯国遗址博物馆，参观后不回酒店，直接去南昌西站",
      "8 月 13 日一早进入南通森林野生动物园并完整游玩",
      "8 月 14 日房间喂小动物后游玩冰雪世界，当天不再进入动物园",
      "8 月 15 日只安排西湖，不去钱江新城",
      "8 月 16 日必须完成景德镇中国陶瓷博物馆",
      "8 月 17 日周一不绑定博物馆开放，安排拉坯与雕塑瓷厂",
      "长沙只安排吃小龙虾、臭豆腐和当地正餐，不安排景点"
    ],
    assumptions: [
      "滕王阁按日游登阁处理，儿童优惠资格以官方购票页和现场证件核验为准。",
      "景德镇中国陶瓷博物馆按 2026 年暑期官方公告开放，并需通过“畅游景德镇”提前预约。",
      "8 月 17 日具体陶艺工作室与雕塑瓷厂店铺需由家长确认周一营业状态。"
    ],
    destinationRules: {
      recommendedPrimaryCount: "3",
      maximumPrimaryCount: 3,
      accommodation: "通常作为出发点或返回点；森迪部落房间喂小动物与树屋体验可成为正式画面。",
      transport: "每天固定三项；交通只有在承载识字、管理、预热或回顾互动时才进入孩子页面。",
      nonSpatialTask: "playableScenes[].filler 标记不依赖固定景点、可跨场景完成的填充内容。"
    },
    days: [
      {
        date: "2026-08-11",
        dayNumber: 1,
        city: "南昌",
        dateLabel: "8月11日",
        mapLabel: "南昌",
        kind: "transfer-experience",
        summary: "贵阳前往南昌，登滕王阁并在万寿宫开饭",
        transport: {
          origin: "贵阳东",
          destination: "南昌西",
          service: "G242",
          departure: "09:58",
          arrival: "14:02",
          status: "购票成功",
          ticket: {
            date: "2026-08-11",
            carriage: "16",
            seats: ["11A", "11B", "11C"],
            layout: "3+2"
          }
        },
        primaryDestinations: [
          { id: "tengwang-pavilion", name: "滕王阁景区", chapter: "滕王阁登楼", activities: ["进入景区", "登阁看赣江"] },
          { id: "wanshou-palace", name: "万寿宫历史文化街区", chapter: "万寿宫开饭", activities: ["当地晚餐", "分享食物"] }
        ],
        pageTitle: "登阁开席",
        storyScenes: ["车票小管家", "南昌传送奇遇", "万寿宫开饭"],
        playableScenes: [
          { title: "车票小管家", filler: true, audio: "分步认识当天票面、候车大屏、车厢和座位", interaction: "完成演练后，在真实乘车时由家长验收" },
          { title: "南昌传送奇遇", filler: false, audio: "切斯特大饭店开启虫洞，小队抵达滕王阁欣赏落霞", interaction: "根据剧情旁白和参考提示词完成两张创作图" },
          { title: "万寿宫开饭", filler: false, audio: "从颜色、形状和香味观察一桌食物", interaction: "拍全桌或说出最想尝的食物" }
        ],
        supportingAnchors: ["贵阳东站", "南昌凯美大酒店"],
        optionalActivities: [],
        deferredActivities: ["八一广场与八一起义纪念馆退出行程"],
        nonSpatialTasks: ["真实车票识读", "高处观察", "食物表达"],
        mapRecommendation: "南昌作为旅程第一站；地图应明确显示滕王阁与万寿宫两个连续节点。"
      },
      {
        date: "2026-08-12",
        dayNumber: 2,
        city: "南昌 → 南通",
        dateLabel: "8月12日",
        mapLabel: "南昌·南通",
        kind: "experience-transfer",
        summary: "海昏侯国遗址博物馆后直接乘夜间高铁前往南通",
        transport: {
          origin: "南昌西",
          destination: "南通",
          service: "G1302",
          departure: "17:50",
          arrival: "23:07",
          status: "购票成功"
        },
        primaryDestinations: [
          { id: "jiangxi-museum", name: "南昌汉代海昏侯国遗址博物馆", chapter: "宝藏换城市", activities: ["海昏侯相关展陈", "文物用途互动"] }
        ],
        pageTitle: "宝藏换城市",
        storyScenes: ["汉代的一天", "文物猜用途", "旅途悄悄话"],
        playableScenes: [
          { title: "汉代的一天", filler: false, audio: "四件真实藏品串起汉代人的一天", interaction: "听线索识别铜镜、陶灶、车马饰和陶灯" },
          { title: "文物猜用途", filler: false, audio: "描述文物形状与使用环境", interaction: "选择吃饭、出行或装饰" },
          { title: "旅途悄悄话", filler: true, audio: "可乐和二宝分别秘密收听一个关于本次旅行的采访主题", interaction: "两人各录一段不超过两分钟、可以自由追问的家庭对话" }
        ],
        supportingAnchors: ["南昌凯美大酒店（退房后不返回）", "南通全季酒店"],
        optionalActivities: [],
        deferredActivities: ["午后不回南昌酒店，直接去南昌西站；23:07 抵达后直接入住，不安排濠河或南通博物苑"],
        nonSpatialTasks: ["文物故事二选一", "文物用途判断", "动物声音预热"],
        mapRecommendation: "上午博物馆两项，车厢预热一项；到站后的住店不新增关卡。"
      },
      {
        date: "2026-08-13",
        dayNumber: 3,
        city: "南通",
        dateLabel: "8月13日",
        mapLabel: "南通",
        kind: "experience",
        summary: "一早进入南通森林野生动物园并完整游玩",
        transport: null,
        primaryDestinations: [
          { id: "nantong-forest-wildlife-park", name: "南通森林野生动物园", chapter: "住进动物园", activities: ["车行观赏", "步行观赏", "动物互动"] },
          { id: "dream-island-treehouse", name: "森迪部落梦幻岛树屋", chapter: "梦幻岛树屋", activities: ["树屋入住", "房间介绍"] }
        ],
        pageTitle: "住进动物园",
        storyScenes: ["投喂巡游车", "动物观察录", "动物园安全官"],
        playableScenes: [
          { title: "投喂巡游车", filler: false, audio: "看懂动物想吃什么，选对食物并瞄准投喂", interaction: "装入食物、反向拉动，把正确食物送给动物" },
          { title: "动物观察录", filler: false, audio: "六个问题回想动物的动作、身体语言和相处方式", interaction: "轮流录下六段动物观察，可回听和重录" },
          { title: "动物园安全官", filler: false, audio: "用真实园区场景认识不越线、不追赶和不喂自带食物", interaction: "完成三道现场安全判断" }
        ],
        supportingAnchors: ["南通全季酒店", "森迪部落"],
        optionalActivities: ["船行观赏按当天开放与体力决定"],
        nonSpatialTasks: ["投喂小游戏", "动物观察录", "动物园安全判断"],
        mapRecommendation: "动物园是完整一日主线，页面不能再表现为中午慢启动。"
      },
      {
        date: "2026-08-14",
        dayNumber: 4,
        city: "南通 → 杭州",
        dateLabel: "8月14日",
        mapLabel: "南通·杭州",
        kind: "experience-transfer",
        summary: "房间喂小动物、冰雪世界，下午前往杭州",
        transport: {
          origin: "南通西",
          destination: "杭州东",
          service: "G7523",
          departure: "16:37",
          arrival: "18:57",
          status: "抢票成功"
        },
        primaryDestinations: [
          { id: "animal-room-breakfast", name: "森迪部落梦幻岛树屋", chapter: "南通森迪梦幻岛树屋", activities: ["虫洞抵达树屋", "双世界动物派对"] },
          { id: "nantong-ice-world", name: "森迪冰雪世界", chapter: "一起堆雪人", activities: ["接雪人材料", "躲开干扰物"] }
        ],
        pageTitle: "动物早餐与冰雪",
        storyScenes: ["南通森迪梦幻岛树屋", "一起堆雪人", "今晚我来点"],
        playableScenes: [
          { title: "南通森迪梦幻岛树屋", filler: false, audio: "虫洞抵达树屋，现实动物与饥荒生灵开启跨次元派对", interaction: "根据剧情旁白和参考提示词完成两张创作图" },
          { title: "一起堆雪人", filler: false, audio: "可乐和二宝轮流接雪人材料", interaction: "移动雪橇接材料并躲开干扰物" },
          { title: "今晚我来点", filler: true, audio: "两大两小先确定菜量，再询问随行长辈、妈妈和每个人的需要", interaction: "完成菜量识数、全桌沟通和杭州推荐菜搭配三轮选择" }
        ],
        supportingAnchors: ["森迪部落", "南通西站", "杭州东海宾馆"],
        optionalActivities: [],
        deferredActivities: ["当天不再进入南通森林野生动物园"],
        nonSpatialTasks: ["完成梦幻岛双图创作", "冰雪游戏", "抵达杭州后的家庭点菜"],
        mapRecommendation: "先房间动物互动，再冰雪世界，最后在抵达杭州后的普通晚餐练习点菜。"
      },
      {
        date: "2026-08-15",
        dayNumber: 5,
        city: "杭州",
        dateLabel: "8月15日",
        mapLabel: "杭州",
        kind: "experience",
        summary: "全天只沿西湖慢游",
        transport: null,
        primaryDestinations: [
          { id: "broken-bridge-baidi", name: "断桥残雪·白堤", chapter: "断桥白堤", activities: ["断桥", "白堤"] },
          { id: "zhejiang-museum-gushan", name: "浙江省博物馆孤山馆", chapter: "孤山博物馆", activities: ["博物馆参观"] },
          { id: "santan-yinyue", name: "西湖游船·三潭印月", chapter: "西湖游船", activities: ["游船", "三潭印月"] }
        ],
        pageTitle: "西湖慢游",
        storyScenes: ["断桥白堤", "孤山博物馆", "西湖游船"],
        playableScenes: [
          { title: "西湖留影册", filler: false, audio: "提前看清四人合照、妈妈、随行长辈和西湖桥影四格照片", interaction: "现场拍摄或从相册选择，四格可以分开完成" },
          { title: "丝路印记案", filler: false, audio: "在孤山馆区找回金人武士、双头山羊和腰带残片的三枚印记", interaction: "金人武士拍照，双头山羊与腰带残片各做一次 A/B/C 观察选择" },
          { title: "西湖游船", filler: false, audio: "三潭印月的三座石塔", interaction: "选择塔数或录八秒湖水声" }
        ],
        supportingAnchors: ["杭州东海宾馆"],
        optionalActivities: ["苏堤、花港观鱼或湖边茶歇按体力择一"],
        deferredActivities: ["钱江新城、城市规划展览馆、观潮与灯光秀退出行程"],
        nonSpatialTasks: ["旅行照片", "馆藏二选一", "石塔数量或湖水声"],
        mapRecommendation: "所有节点保持在西湖范围内，不再跨城切换到钱江新城。"
      },
      {
        date: "2026-08-16",
        dayNumber: 6,
        city: "景德镇",
        dateLabel: "8月16日",
        mapLabel: "景德镇",
        kind: "experience-transfer",
        summary: "杭州西前往景德镇，当天下午必须参观中国陶瓷博物馆",
        transport: {
          origin: "杭州西",
          destination: "景德镇北",
          service: "G3075",
          departure: "09:13",
          arrival: "11:27",
          status: "待最终出票确认"
        },
        primaryDestinations: [
          { id: "ceramics-museum", name: "景德镇中国陶瓷博物馆", chapter: "初到瓷都", activities: ["制瓷过程", "瓷器花纹", "代表器物"] }
        ],
        pageTitle: "初到瓷都",
        storyScenes: ["瓷都发现册", "瓷器诞生", "千年瓷光案"],
        playableScenes: [
          { title: "瓷都发现册", filler: false, audio: "六个问题回想瓷器的形状、颜色、工序和用途", interaction: "轮流录下六段瓷都发现，可回听和重录" },
          { title: "瓷器诞生", filler: false, audio: "泥、成形、上色和烧制的过程", interaction: "选择正确先后顺序" },
          { title: "千年瓷光案", filler: false, audio: "沿中国陶瓷博物馆基本陈列，串起元青花、清代天蓝釉与当代瓷塑", interaction: "梅瓶拍照，云耳细节与瓷塑表达各做一次 A/B/C" }
        ],
        supportingAnchors: ["景德镇北站", "景瀚大酒店"],
        optionalActivities: ["雕塑瓷厂或陶溪川按体力择一"],
        nonSpatialTasks: ["瓷都发现册", "制瓷步骤排序", "元青花拍照与两次现场观察"],
        mapRecommendation: "陶瓷博物馆是当天唯一必须点亮的景点，其他节点只能作为可选分支。"
      },
      {
        date: "2026-08-17",
        dayNumber: 7,
        city: "景德镇",
        dateLabel: "8月17日",
        mapLabel: "景德镇",
        kind: "experience",
        summary: "周一亲手做瓷，下午轻松看瓷塑",
        transport: null,
        primaryDestinations: [
          { id: "pottery-workshop", name: "预约亲子陶艺工作室", chapter: "亲手拉坯", activities: ["亲子拉坯", "彩绘", "烧制邮寄"] },
          { id: "jingdezhen-sculpture-factory", name: "景德镇雕塑瓷厂园区", chapter: "泥人逛街", activities: ["街巷随拍", "街景酷姿势"] }
        ],
        pageTitle: "亲手做瓷",
        storyScenes: ["瓷都奇遇", "泥人逛街", "礼物计划"],
        playableScenes: [
          { title: "瓷都奇遇", filler: false, audio: "探险小队游览瓷巷并在作坊合作制作纪念瓷器", interaction: "根据剧情旁白和参考提示词完成两张创作图" },
          { title: "泥人逛街", filler: false, audio: "一路多拍小朋友、亲手拉坯的作品和陶瓷街景", interaction: "从相册选四张，留下逛街、拉坯、酷姿势和最喜欢的一幕" },
          { title: "礼物计划", filler: false, audio: "妈妈奖励可乐和二宝共同使用五百元，为五份礼物做计划", interaction: "选择收礼人、识读价签并选择便携的礼物大小" }
        ],
        supportingAnchors: ["景瀚大酒店"],
        optionalActivities: ["陶溪川户外街区散步"],
        deferredActivities: ["御窑博物院和陶阳里不作为周一完成条件"],
        nonSpatialTasks: ["拉坯前后照片", "泥人逛街四格照片", "礼物人数、价签与便携大小"],
        mapRecommendation: "用可预约的陶艺工作室承担主体验，页面不要出现周一闭馆后无法完成的博物馆按钮。"
      },
      {
        date: "2026-08-18",
        dayNumber: 8,
        city: "景德镇 → 长沙",
        dateLabel: "8月18日",
        mapLabel: "长沙",
        kind: "transfer-food",
        summary: "抵达长沙后只围绕小龙虾和臭豆腐开吃",
        transport: {
          origin: "景德镇北",
          destination: "长沙南",
          service: "G4311",
          departure: "14:26",
          arrival: "17:21",
          status: "待最终出票确认"
        },
        primaryDestinations: [
          { id: "changsha-food-route", name: "长沙晚餐", chapter: "长沙开吃", activities: ["臭豆腐", "小龙虾", "味道回顾"] }
        ],
        pageTitle: "长沙开吃",
        storyScenes: ["菜单寻字记", "小龙虾开席", "旅途小标兵"],
        playableScenes: [
          { title: "菜单寻字记", filler: false, audio: "在长沙门头和菜单里寻找长沙、虾、豆", interaction: "线下找到三组字词后由家长确认" },
          { title: "小龙虾开席", filler: false, audio: "在聚味瞿记先选做法、辨认尾部虾肉，再找齐四个危险行为", interaction: "完成口味任选、虾肉识别和危险行为全选" },
          { title: "旅途小标兵", filler: false, audio: "全天练习主动沟通、兄弟合作和行李自理", interaction: "完成三项线下成长任务后由妈妈确认" }
        ],
        supportingAnchors: ["长沙南站", "长沙五一广场雅士亚豪生酒店"],
        optionalActivities: [],
        deferredActivities: ["五一广场、太平街和其他长沙景点全部退出"],
        nonSpatialTasks: ["菜单寻字记", "小龙虾安全判断", "旅途小标兵"],
        mapRecommendation: "长沙首页只显示食物与酒店，不创建任何景点节点。"
      },
      {
        date: "2026-08-19",
        dayNumber: 9,
        city: "长沙 → 贵阳",
        dateLabel: "8月19日",
        mapLabel: "返程",
        kind: "food-transfer",
        summary: "继续吃长沙味道，下午返回贵阳",
        transport: {
          origin: "长沙南",
          destination: "贵阳北",
          service: "G319",
          departure: "16:25",
          arrival: "19:24",
          status: "待最终出票确认"
        },
        primaryDestinations: [
          { id: "changsha-breakfast-lunch", name: "长沙早餐与午餐", chapter: "带味道回家", activities: ["当地早餐", "补吃想吃的食物", "味道回顾"] }
        ],
        pageTitle: "带味道回家",
        storyScenes: ["遥报旅途安", "美食终章", "九日留声册"],
        playableScenes: [
          { title: "遥报旅途安", filler: true, audio: "两个小旅行家共同给四位长辈问好、报平安并分享旅途见闻", interaction: "完成问好、分享见闻和礼貌道别三项电话任务" },
          { title: "美食终章", filler: true, audio: "五人小队共享长沙美食，并在虫洞关闭前温暖道别", interaction: "根据剧情旁白和参考提示词完成两张创作图" },
          { title: "九日留声册", filler: true, audio: "轮流提出六个旅行回望问题", interaction: "两位小朋友分别录三段回答，回听后组成九日旅行纪念" }
        ],
        supportingAnchors: ["长沙酒店", "长沙南站返程门"],
        optionalActivities: [],
        deferredActivities: ["橘子洲、太平街及所有长沙景点不安排"],
        nonSpatialTasks: ["向长辈报平安", "美食终章", "盛夏旅行访谈"],
        mapRecommendation: "上午用食物回顾收束，下午以返程门和盛夏访谈结束整段旅程。"
      }
    ]
  };

  window.JOURNEY_ITINERARY_2026 = itinerary;
}());
