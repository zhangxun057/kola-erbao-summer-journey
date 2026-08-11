(function () {
  "use strict";

  const TEMPLATE_BY_CHALLENGE = Object.freeze({
    "ticket-manager": "memory-ticket",
    "porcelain-birth": "memory-pages",
    "haihunhou-treasure": "memory-pages",
    "artifact-use": "memory-pages",
    "animal-breakfast": "memory-photo-sets",
    "tengwang-pavilion-climb": "memory-photo-sets",
    "wanshou-palace-meal": "memory-photo-sets",
    "broken-bridge-baidi": "memory-photo-sets",
    "gushan-museum": "memory-photo-sets",
    "ceramic-pattern": "memory-photo-sets",
    "pottery-wheel": "memory-photo-sets",
    "sculpture-porcelain-factory": "memory-photo-sets",
    "photo-organizer": "memory-photo-sets",
    "changsha-flavor-review": "memory-photo-sets",
    "ice-snow-experience": "memory-ice",
    "time-manager": "memory-order",
    "polite-no-spicy": "memory-grid-quiz",
    "changsha-ordering": "memory-grid-quiz",
    "stinky-tofu-first-bite": "memory-grid-quiz",
    "crayfish-feast": "memory-grid-quiz",
    "safety-choice": "memory-grid-quiz",
    "signpost-word-hunt": "memory-lexicon-hunt",
    "menu-word-hunt": "memory-lexicon-hunt",
    "trip-role-model": "memory-lexicon-hunt",
    "safe-report-call": "memory-lexicon-hunt",
    "animal-carriage": "memory-interview",
    "animal-feet": "memory-interview",
    "station-name-puzzle": "memory-interview",
    "home-announcement": "memory-interview"
  });

  const GUIDE_AUDIO = Object.freeze({
    "memory-ticket": "ticket-step-ticket",
    "memory-photo": "memory-animal-guide",
    "memory-ice": "memory-ice-guide",
    "memory-order": "memory-time-guide",
    "memory-photo-sets": "west-lake-photo-intro",
    "memory-simple": "guide"
  });

  const GRID_QUIZ_FLOWS = Object.freeze({
    "polite-no-spicy": Object.freeze({
      rewardLabel: "礼物章",
      intro: Object.freeze({
        audio: "grid-v4-gift-intro",
        eyebrow: "景德镇 · 礼物计划",
        title: "礼物计划",
        body: "妈妈说一路表现很好，批准500元预算。先想送给谁，再看价格和大小。",
        image: "./assets/challenges/choice-grid-v3/gift-plan/intro-v3.webp?v=20260809-grid3",
        alt: "可乐和二宝拿着五百元预算卡和礼物名单，妈妈在旁边陪同"
      }),
      rounds: Object.freeze([
        Object.freeze({
          id: "recipients",
          cue: "先想送给谁",
          title: "把五份礼物都选出来",
          audio: "grid-v3-gift-recipients",
          correctAudio: "grid-v3-gift-correct",
          wrongAudio: "grid-v3-gift-wrong",
          multi: true,
          targetValue: 5,
          answers: Object.freeze(["a", "b", "c", "d"]),
          shuffle: false,
          options: Object.freeze([
            Object.freeze({ id: "a", value: 1, image: "./assets/challenges/choice-grid-v4/gift-plan/round-1/a.webp?v=20260809-grid4", caption: "爷爷奶奶 · 1份", label: "爷爷奶奶一组，一份礼物" }),
            Object.freeze({ id: "b", value: 1, image: "./assets/challenges/choice-grid-v4/gift-plan/round-1/b.webp?v=20260809-grid4", caption: "外公外婆 · 1份", label: "外公外婆一组，一份礼物" }),
            Object.freeze({ id: "c", value: 1, image: "./assets/challenges/choice-grid-v4/gift-plan/round-1/c.webp?v=20260809-grid4", caption: "夏天啾妹 · 1份", label: "夏天和啾妹一组，一份礼物；夏天是男孩，啾妹是幼女" }),
            Object.freeze({ id: "d", value: 2, image: "./assets/challenges/choice-grid-v4/gift-plan/round-1/d.webp?v=20260809-grid4", caption: "可乐二宝 · 2份", label: "可乐和二宝各一份，共两份礼物" })
          ])
        }),
        Object.freeze({
          id: "price-tag",
          cue: "500元 ÷ 5份 = 每份100元",
          title: "哪张价签没有超过100元？",
          audio: "grid-v3-gift-price",
          correctAudio: "grid-v3-gift-correct",
          wrongAudio: "grid-v3-gift-wrong",
          answer: "a",
          options: Object.freeze([
            Object.freeze({ id: "a", image: "./assets/challenges/choice-grid-v3/gift-plan/round-2/a.webp?v=20260809-grid3", imageLabel: "¥88.00", caption: "看图认价签", label: "价签八十八元" }),
            Object.freeze({ id: "b", image: "./assets/challenges/choice-grid-v3/gift-plan/round-2/b.webp?v=20260809-grid3", imageLabel: "¥118.00", caption: "看图认价签", label: "价签一百一十八元" }),
            Object.freeze({ id: "c", image: "./assets/challenges/choice-grid-v3/gift-plan/round-2/c.webp?v=20260809-grid3", imageLabel: "¥168.00", caption: "看图认价签", label: "价签一百六十八元" }),
            Object.freeze({ id: "d", image: "./assets/challenges/choice-grid-v3/gift-plan/round-2/d.webp?v=20260809-grid3", imageLabel: "¥288.00", caption: "看图认价签", label: "价签二百八十八元" })
          ])
        }),
        Object.freeze({
          id: "portable-size",
          cue: "只比较礼物本身的大小",
          title: "五份礼物，哪一种最便携？",
          audio: "grid-v4-gift-size",
          correctAudio: "grid-v3-gift-correct",
          wrongAudio: "grid-v3-gift-wrong",
          answer: "a",
          options: Object.freeze([
            Object.freeze({ id: "a", image: "./assets/challenges/choice-grid-v4/gift-plan/round-3/a.webp?v=20260809-grid4", caption: "一只手能拿住", label: "手掌大小，一只手可以拿住" }),
            Object.freeze({ id: "b", image: "./assets/challenges/choice-grid-v4/gift-plan/round-3/b.webp?v=20260809-grid4", caption: "需要两只手抱", label: "中等大小，需要两只手抱住" }),
            Object.freeze({ id: "c", image: "./assets/challenges/choice-grid-v4/gift-plan/round-3/c.webp?v=20260809-grid4", caption: "占半个行李箱", label: "大型礼物，会占掉半个行李箱" }),
            Object.freeze({ id: "d", image: "./assets/challenges/choice-grid-v4/gift-plan/round-3/d.webp?v=20260809-grid4", caption: "和二宝差不多高", label: "巨大礼物，和二宝差不多高" })
          ])
        })
      ])
    }),
    "changsha-ordering": Object.freeze({
      rewardLabel: "点餐章",
      intro: Object.freeze({
        audio: "grid-v3-order-intro",
        eyebrow: "杭州 · 抵达晚餐",
        title: "今晚我来点",
        body: "两位大人、两个孩子。先定菜量，再问大家，最后从杭州推荐菜里搭出一桌。",
        image: "./assets/challenges/choice-grid-v4/family-ordering/intro-v4.webp?v=20260809-grid4",
        alt: "可乐、二宝、妈妈和五十三岁的随行长辈在杭州餐厅准备点菜"
      }),
      rounds: Object.freeze([
        Object.freeze({
          id: "dish-count",
          cue: "两大两小 · 普通正餐",
          title: "哪桌是3道热菜＋1道小菜？",
          audio: "grid-v3-order-count",
          correctAudio: "grid-v3-order-correct",
          wrongAudio: "grid-v3-order-wrong",
          answer: "b",
          options: Object.freeze([
            Object.freeze({ id: "a", image: "./assets/challenges/choice-grid-v3/family-ordering/round-1/a.webp?v=20260809-grid3", imageLabel: "1热", caption: "只点1道热菜", label: "一桌只有一道热菜" }),
            Object.freeze({ id: "b", image: "./assets/challenges/choice-grid-v3/family-ordering/round-1/b.webp?v=20260809-grid3", imageLabel: "3热＋1小", caption: "3道热菜＋1道小菜", label: "三道热菜加一道小菜" }),
            Object.freeze({ id: "c", image: "./assets/challenges/choice-grid-v3/family-ordering/round-1/c.webp?v=20260809-grid3", imageLabel: "6热＋3小", caption: "6道热菜＋3道小菜", label: "六道热菜加三道小菜" }),
            Object.freeze({ id: "d", image: "./assets/challenges/choice-grid-v3/family-ordering/round-1/d.webp?v=20260809-grid3", imageLabel: "2热＋4小", caption: "2道热菜＋4道小菜", label: "两道热菜加四道小菜" })
          ])
        }),
        Object.freeze({
          id: "ask-family",
          cue: "菜量定好，再听全桌需要",
          title: "拿到菜单后，怎么做更合适？",
          audio: "grid-v5-order-ask",
          correctAudio: "grid-v3-order-correct",
          wrongAudio: "grid-v5-order-ask-wrong",
          answer: "b",
          shuffle: false,
          options: Object.freeze([
            Object.freeze({ id: "a", image: "./assets/challenges/choice-grid-v4/family-ordering/round-2/a.webp?v=20260809-grid4", caption: "只问可乐和二宝", label: "只问可乐和二宝想吃什么" }),
            Object.freeze({ id: "b", image: "./assets/challenges/choice-grid-v4/family-ordering/round-2/b.webp?v=20260809-grid4", caption: "先问长辈，再问大家", label: "先问随行长辈和妈妈，再问大家有没有不吃的、有没有想吃的" }),
            Object.freeze({ id: "c", image: "./assets/challenges/choice-grid-v4/family-ordering/round-3/c.webp?v=20260809-grid4", caption: "推荐菜全都来一份", label: "把菜单上好吃的都来一份" }),
            Object.freeze({ id: "d", image: "./assets/challenges/choice-grid-v4/family-ordering/round-3/d.webp?v=20260809-grid4", caption: "请服务员随便点", label: "我们不知道，请服务员随便点" })
          ])
        }),
        Object.freeze({
          id: "balanced-table",
          cue: "杭州推荐菜 · 两大两小",
          title: "哪一桌搭配得更好？",
          audio: "grid-v5-order-balance",
          correctAudio: "grid-v5-order-balance-correct",
          wrongAudio: "grid-v5-order-balance-wrong",
          answer: "d",
          shuffle: false,
          options: Object.freeze([
            Object.freeze({ id: "a", image: "./assets/challenges/choice-grid-v5/family-ordering/round-3/a.webp?v=20260809-grid5", caption: "东坡肉＋鸡＋酱鸭＋虾仁", label: "东坡肉、叫花鸡、杭州酱鸭和龙井虾仁" }),
            Object.freeze({ id: "b", image: "./assets/challenges/choice-grid-v5/family-ordering/round-3/b.webp?v=20260809-grid5", caption: "青菜＋西兰花＋藕＋丝瓜", label: "香菇青菜、彩椒西兰花、凉拌藕片和丝瓜毛豆" }),
            Object.freeze({ id: "c", image: "./assets/challenges/choice-grid-v5/family-ordering/round-3/c.webp?v=20260809-grid5", caption: "面＋葱包烩＋糕＋炒饭", label: "片儿川、葱包烩、定胜糕和炒饭" }),
            Object.freeze({ id: "d", image: "./assets/challenges/choice-grid-v5/family-ordering/round-3/d.webp?v=20260809-grid5", caption: "肉＋虾仁＋时蔬＋莼菜汤", label: "东坡肉、龙井虾仁、时令蔬菜和西湖莼菜汤" })
          ])
        })
      ])
    }),
    "stinky-tofu-first-bite": Object.freeze({
      rewardLabel: "勇气章",
      intro: Object.freeze({
        audio: "",
        eyebrow: "长沙 · 第一口",
        title: "想尝，也可以慢慢来",
        body: "先看温度和分量；不想吃，也能好好说出来。",
        image: "./assets/challenges/remaining-photo-guides/stinky-choice/slot-1.webp?v=20260809-final1",
        alt: "小朋友把放凉的一小块臭豆腐送到嘴边"
      }),
      rounds: Object.freeze([
        Object.freeze({
          id: "safe-bite",
          cue: "想尝第一口",
          title: "哪一种最稳妥？",
          audio: "",
          answer: "a",
          shuffle: false,
          options: Object.freeze([
            Object.freeze({ id: "a", image: "./assets/challenges/remaining-photo-guides/stinky-choice/slot-1.webp?v=20260809-final1", caption: "放凉 · 小小一口", label: "等食物放凉后尝一小口" }),
            Object.freeze({ id: "b", image: "./assets/challenges/remaining-photo-guides/stinky-choice/slot-2.webp?v=20260809-final1", caption: "硬塞一大口", label: "勉强自己一次吃很大一口" }),
            Object.freeze({ id: "c", image: "./assets/challenges/remaining-photo-guides/stinky-choice/slot-3.webp?v=20260809-final1", caption: "伸手碰热锅", label: "用手直接碰热锅" }),
            Object.freeze({ id: "d", image: "./assets/challenges/remaining-photo-guides/stinky-choice/slot-4.webp?v=20260809-final1", caption: "我先不吃", label: "平静地说我先不吃" })
          ])
        }),
        Object.freeze({
          id: "polite-decline",
          cue: "今天不想尝",
          title: "哪一种也算好选择？",
          audio: "",
          answer: "d",
          shuffle: false,
          options: Object.freeze([
            Object.freeze({ id: "a", image: "./assets/challenges/remaining-photo-guides/stinky-choice/slot-1.webp?v=20260809-final1", caption: "继续试一口", label: "还是继续尝一小口" }),
            Object.freeze({ id: "b", image: "./assets/challenges/remaining-photo-guides/stinky-choice/slot-2.webp?v=20260809-final1", caption: "被迫吃下去", label: "不愿意但被迫吃下去" }),
            Object.freeze({ id: "c", image: "./assets/challenges/remaining-photo-guides/stinky-choice/slot-3.webp?v=20260809-final1", caption: "伸手碰热锅", label: "用手直接碰热锅" }),
            Object.freeze({ id: "d", image: "./assets/challenges/remaining-photo-guides/stinky-choice/slot-4.webp?v=20260809-final1", caption: "谢谢，我先不吃", label: "礼貌地说谢谢，我先不吃" })
          ])
        })
      ])
    }),
    "crayfish-feast": Object.freeze({
      rewardLabel: "安全章",
      intro: Object.freeze({
        audio: "grid-v6-crayfish-intro",
        eyebrow: "长沙 · 聚味瞿记",
        title: "小龙虾开席",
        body: "先选想了解的做法，再认出虾肉，最后判断哪些动作需要避开。",
        image: "./assets/challenges/crayfish-feast-v2/round-1/a.webp?v=20260809-crayfish6",
        alt: "聚味瞿记餐桌上一盆做好的小龙虾"
      }),
      rounds: Object.freeze([
        Object.freeze({
          id: "flavor-choice",
          cue: "聚味瞿记 · 以现场菜单为准",
          title: "你最想先了解哪种做法？",
          audio: "grid-v6-crayfish-flavor",
          correctAudio: "grid-v6-crayfish-flavor-picked",
          acceptAny: true,
          shuffle: false,
          options: Object.freeze([
            Object.freeze({ id: "a", image: "./assets/challenges/crayfish-feast-v2/round-1/a.webp?v=20260809-crayfish6", caption: "口味虾", label: "汤汁浓郁的口味虾" }),
            Object.freeze({ id: "b", image: "./assets/challenges/crayfish-feast-v2/round-1/b.webp?v=20260809-crayfish6", caption: "蒜蓉虾", label: "铺满金黄蒜蓉的小龙虾" }),
            Object.freeze({ id: "c", image: "./assets/challenges/crayfish-feast-v2/round-1/c.webp?v=20260809-crayfish6", caption: "油爆虾", label: "外壳油亮、汤汁较少的油爆虾" }),
            Object.freeze({ id: "d", image: "./assets/challenges/crayfish-feast-v2/round-1/d.webp?v=20260809-crayfish6", caption: "卤虾", label: "颜色更深、带卤香的小龙虾" })
          ])
        }),
        Object.freeze({
          id: "tail-meat",
          cue: "大人剥好以后",
          title: "哪一碗是要吃的虾肉？",
          audio: "grid-v6-crayfish-meat",
          correctAudio: "grid-v6-crayfish-meat-correct",
          wrongAudio: "grid-v6-crayfish-meat-wrong",
          answer: "a",
          shuffle: false,
          options: Object.freeze([
            Object.freeze({ id: "a", image: "./assets/challenges/crayfish-feast-v2/round-2/a.webp?v=20260809-crayfish6", caption: "剥好的尾部虾肉", label: "干净剥出的白色尾部虾肉" }),
            Object.freeze({ id: "b", image: "./assets/challenges/crayfish-feast-v2/round-2/b.webp?v=20260809-crayfish6", caption: "小龙虾头部", label: "完整的小龙虾头部" }),
            Object.freeze({ id: "c", image: "./assets/challenges/crayfish-feast-v2/round-2/c.webp?v=20260809-crayfish6", caption: "硬壳和大钳子", label: "剥下来的硬壳和大钳子" }),
            Object.freeze({ id: "d", image: "./assets/challenges/crayfish-feast-v2/round-2/d.webp?v=20260809-crayfish6", caption: "还没剥的整只虾", label: "外壳还没有剥开的整只小龙虾" })
          ])
        }),
        Object.freeze({
          id: "danger-all",
          cue: "仔细看图，自己判断",
          title: "哪些动作不能做？",
          audio: "grid-v6-crayfish-danger",
          correctAudio: "grid-v6-crayfish-danger-correct",
          multi: true,
          targetValue: 4,
          answers: Object.freeze(["a", "b", "c", "d"]),
          progressVerb: "已判断",
          countUnit: "个",
          hideTarget: true,
          shuffle: false,
          options: Object.freeze([
            Object.freeze({ id: "a", value: 1, selectAudio: "grid-v6-crayfish-danger-shell", image: "./assets/challenges/crayfish-feast-v2/round-3/a.webp?v=20260809-crayfish6", caption: "用牙咬硬壳", label: "用牙咬小龙虾的硬壳和大钳子" }),
            Object.freeze({ id: "b", value: 1, selectAudio: "grid-v6-crayfish-danger-fragment", image: "./assets/challenges/crayfish-feast-v2/round-3/b.webp?v=20260809-crayfish6", caption: "把碎壳放进口", label: "把碎虾壳和虾肉一起放进嘴里" }),
            Object.freeze({ id: "c", value: 1, selectAudio: "grid-v6-crayfish-danger-eye", image: "./assets/challenges/crayfish-feast-v2/round-3/c.webp?v=20260809-crayfish6", caption: "辣手揉眼睛", label: "用沾着辣汁的手揉眼睛" }),
            Object.freeze({ id: "d", value: 1, selectAudio: "grid-v6-crayfish-danger-unwell", image: "./assets/challenges/crayfish-feast-v2/round-3/d.webp?v=20260809-crayfish6", caption: "不舒服还继续吃", label: "身体已经不舒服，却不告诉大人继续吃" })
          ])
        })
      ])
    }),
    "safety-choice": Object.freeze({
      rewardLabel: "守护章",
      intro: Object.freeze({
        audio: "grid-v7-safety-intro",
        eyebrow: "动物园 · 安全任务",
        title: "动物园安全官",
        body: "三次看图判断：守住护栏、不追赶、只按园区规则投喂。",
        image: "./assets/challenges/remaining-photo-guides/safari-safety/slot-1.webp?v=20260809-safety2",
        alt: "孩子和大人站在护栏后安静看长颈鹿"
      }),
      rounds: Object.freeze([
        Object.freeze({
          id: "stay-behind",
          cue: "长颈鹿就在护栏另一边",
          title: "站在哪里看才安全？",
          audio: "grid-v7-safety-boundary",
          correctAudio: "grid-v7-safety-boundary-correct",
          wrongAudio: "grid-v7-safety-boundary-wrong",
          answer: "a",
          shuffle: false,
          options: Object.freeze([
            Object.freeze({ id: "a", image: "./assets/challenges/remaining-photo-guides/safari-safety/slot-1.webp?v=20260809-safety2", caption: "站在护栏外", label: "和家人站在护栏外观察长颈鹿" }),
            Object.freeze({ id: "b", image: "./assets/challenges/remaining-photo-guides/safari-safety/slot-2.webp?v=20260809-safety2", caption: "翻过护栏", label: "翻过护栏靠近长颈鹿" }),
            Object.freeze({ id: "c", image: "./assets/challenges/remaining-photo-guides/safari-safety/boundary-c-v2.webp?v=20260810-safety4", caption: "坐上护栏", label: "坐在护栏顶上看长颈鹿" }),
            Object.freeze({ id: "d", image: "./assets/challenges/remaining-photo-guides/safari-safety/boundary-d-v2.webp?v=20260810-safety4", caption: "探身越过护栏", label: "把头和手伸过护栏靠近长颈鹿" })
          ])
        }),
        Object.freeze({
          id: "do-not-chase",
          cue: "动物休息或从身边走过",
          title: "哪一种做法不打扰它？",
          audio: "grid-v7-safety-chase",
          correctAudio: "grid-v7-safety-chase-correct",
          wrongAudio: "grid-v7-safety-chase-wrong",
          answer: "a",
          shuffle: false,
          options: Object.freeze([
            Object.freeze({ id: "a", image: "./assets/challenges/remaining-photo-guides/safari-safety/slot-4.webp?v=20260809-safety2", caption: "安静看，轻轻走", label: "和动物保持距离，安静看一眼后轻轻离开" }),
            Object.freeze({ id: "b", image: "./assets/challenges/remaining-photo-guides/safari-safety/slot-chase.webp?v=20260809-safety2", caption: "追着孔雀跑", label: "在园区道路上追赶孔雀" }),
            Object.freeze({ id: "c", image: "./assets/challenges/remaining-photo-guides/safari-safety/chase-c-v2.webp?v=20260810-safety4", caption: "大声吵醒狮子", label: "靠近休息的狮子大声拍手叫喊" }),
            Object.freeze({ id: "d", image: "./assets/challenges/remaining-photo-guides/safari-safety/chase-d-v2.webp?v=20260810-safety4", caption: "拍打观景玻璃", label: "拍打观景玻璃叫醒休息的老虎" })
          ])
        }),
        Object.freeze({
          id: "no-own-food",
          cue: "想体验投喂羊驼",
          title: "哪一种食物可以拿来喂？",
          audio: "grid-v7-safety-feeding",
          correctAudio: "grid-v7-safety-feeding-correct",
          wrongAudio: "grid-v7-safety-feeding-wrong",
          answer: "a",
          shuffle: false,
          options: Object.freeze([
            Object.freeze({ id: "a", image: "./assets/challenges/remaining-photo-guides/safari-safety/feeding-a-v3.webp?v=20260810-safety4", caption: "园区提供的食物", label: "工作人员给的园区食物" }),
            Object.freeze({ id: "b", image: "./assets/challenges/remaining-photo-guides/safari-safety/feeding-b-v3.webp?v=20260810-safety4", caption: "自己的饼干", label: "从自己背包里拿出的饼干" }),
            Object.freeze({ id: "c", image: "./assets/challenges/remaining-photo-guides/safari-safety/feeding-c-v3.webp?v=20260810-safety4", caption: "自己的薯片", label: "自己带进园区的薯片" }),
            Object.freeze({ id: "d", image: "./assets/challenges/remaining-photo-guides/safari-safety/feeding-d-v3.webp?v=20260810-safety4", caption: "路边摘的叶子", label: "从园区路边植物上摘下的叶子" })
          ])
        })
      ])
    })
  });

  // 线下识字寻宝：任务本身在线下完成，页面只负责播报、留痕和家长确认。
  const LEXICON_HUNT_FLOWS = Object.freeze({
    "signpost-word-hunt": Object.freeze({
      eyebrow: "8月11日 · 高铁去南昌",
      title: "沿途认字记",
      audio: "lexicon-route-intro",
      body: "高铁站里先找“站”，抵达以后再留意南昌的路牌和沿江标识。每组找到3处以上，就算完成挑战！",
      tasks: Object.freeze([
        Object.freeze({ word: "站", description: "在进站口、出站口、站台或车站大屏中，找到“站”3处以上。", verify: "独立认出“站”，找到3处以上" }),
        Object.freeze({ word: "南昌", description: "在路牌或门店招牌中，找到“南昌”3处以上。", verify: "独立认出“南昌”，找到3处以上" }),
        Object.freeze({ word: "江", description: "在江河、滨江或沿江标识中，找到“江”3处以上。", verify: "独立认出“江”，找到3处以上" })
      ]),
      rewardLabel: "沿途字印",
      rewardCopy: "把高铁站和南昌沿途认出的站、南昌、江，盖成一枚沿途字印。"
    }),
    "menu-word-hunt": Object.freeze({
      eyebrow: "8月18日 · 长沙",
      title: "菜单寻字记",
      audio: "lexicon-menu-intro",
      body: "把菜单当成一张美食地图。下面三组字词，每种找到3处以上，以后自己点餐就能看懂啦！",
      tasks: Object.freeze([
        Object.freeze({ word: "长沙", description: "在门店门头或菜单抬头中，找到“长沙”3处以上。", verify: "认出“长沙”门头文字3处以上" }),
        Object.freeze({ word: "虾", description: "在小龙虾菜品名称中，找到带“虾”的菜名3份以上。", verify: "菜单找到带“虾”的菜品3份以上" }),
        Object.freeze({ word: "豆", description: "在臭豆腐或豆制品菜名中，找到带“豆”的菜名3份以上。", verify: "菜单找到带“豆”的菜品3份以上" })
      ]),
      rewardLabel: "菜单字勺",
      rewardCopy: "把菜单里认出的长沙、虾、豆，收进一把菜单字勺。"
    }),
    "trip-role-model": Object.freeze({
      eyebrow: "全天 · 旅行成长",
      title: "旅途小标兵",
      audio: "trip-role-model-intro",
      body: "今天练习三项旅行本领。全部完成，就能获得专属小标兵勋章！",
      tasks: Object.freeze([
        Object.freeze({ word: "勇敢开口", description: "主动向店员或工作人员问路、咨询；记得说“麻烦您”“谢谢”。", verify: "主动礼貌地向工作人员问路或咨询" }),
        Object.freeze({ word: "兄弟齐心", description: "主动分享零食和观景座位；有争执时愿意轮流，不哭闹。", verify: "主动分享，发生争执时愿意轮流" }),
        Object.freeze({ word: "行囊自理", description: "自己背小包；离开前检查水杯、帽子，用餐后整理桌面。", verify: "照看好随身物品并保持桌面整洁" })
      ]),
      rewardLabel: "小标兵勋章",
      rewardCopy: "把勇敢开口、兄弟齐心和行囊自理，收进一枚旅途小标兵勋章。"
    }),
    "safe-report-call": Object.freeze({
      eyebrow: "8月19日 · 给家人报平安",
      title: "遥报旅途安",
      audio: "safe-report-call-intro",
      body: "两个小旅行家一起给四位长辈打电话：问好、分享见闻，再礼貌道别。三项都完成，就能收下平安家书。",
      tasks: Object.freeze([
        Object.freeze({ word: "一起问好", description: "两个小朋友轮流向爷爷奶奶、外公外婆四位长辈问好，并告诉大家正在平安旅行。", verify: "四位长辈都收到两个小朋友的问候和平安" }),
        Object.freeze({ word: "分享见闻", description: "两个小朋友各自挑选1到2件当天的旅行见闻，轮流讲给电话里的长辈听。", verify: "两个小朋友都各自分享了1到2件旅途见闻" }),
        Object.freeze({ word: "礼貌收尾", description: "确认四位长辈都问候到，认真说再见，等大家回应后再挂断电话。", verify: "四位长辈都问候到，并礼貌说再见后再挂断" })
      ]),
      rewardLabel: "平安家书",
      rewardCopy: "把两个小旅行家给家人的问候和旅途见闻，收进一封平安家书。"
    })
  });
  const LEXICON_GUARDIAN = Object.freeze({ first: "王", middle: "小", last: "二" });

  const ICE_ROUNDS = Object.freeze([
    {
      kind: "gear",
      variants: [
        { audio: "ice-round-1a", sequence: ["earmuffs", "gloves", "coat"] },
        { audio: "ice-round-1b", sequence: ["gloves", "coat", "earmuffs"] },
        { audio: "ice-round-1c", sequence: ["coat", "earmuffs", "gloves"] }
      ],
      options: ["earmuffs", "coat", "gloves", "slippers", "swimring", "fan"]
    },
    { kind: "timing", audio: "ice-round-2", holdMs: 620 },
    {
      kind: "sequence",
      audio: "ice-round-3",
      correct: ["stop", "parent", "warm"],
      options: ["stop", "parent", "warm", "slide", "snowman"]
    }
  ]);

  const LABELS = Object.freeze({
    earmuffs: "保暖耳罩",
    coat: "雪服",
    gloves: "手套",
    slippers: "拖鞋",
    swimring: "游泳圈",
    fan: "扇子",
    stop: "先停下来",
    parent: "告诉大人",
    warm: "去暖屋",
    slide: "继续滑行",
    snowman: "去找雪人",
    dress: "换好衣服",
    bag: "拿上行李",
    exit: "找到出口",
    toy: "继续玩玩具"
  });

  const TIME_ORDER = Object.freeze(["dress", "bag", "exit"]);
  const TIME_OPTIONS = Object.freeze(["dress", "bag", "exit", "toy"]);
  const TICKET_DRAFT_VERSION = 3;
  const TICKET_MEDIA = Object.freeze({
    boardClip: "./assets/rail-teaching/cctv-board-gate.mp4",
    platformClip: "./assets/rail-teaching/cctv-marker-colors.mp4",
    seatClip: "./assets/rail-teaching/cctv-seat-abc-df.mp4",
    stationScreen: "./assets/rail-teaching/cctv-station-board-screen.webp",
    platformMarker: "./assets/rail-teaching/cctv-platform-car-marker-focus.webp",
    seatPhoto: "./assets/rail-teaching/commons-cr400bf-second-class.jpg",
    cctvBoardSource: "https://tv.cctv.com/2026/02/05/VIDE87eE2aPD8PBZgjIYxBao260205.shtml",
    cctvSource: "https://news.cctv.com/2025/08/06/ARTIuTZVshZdRoeDigGuWV3Q250806.shtml",
    cctvSeatSource: "https://news.cctv.com/2025/01/25/ARTICBIIQtwDbpWAA5nBzehG250125.shtml",
    seatSource: "https://commons.wikimedia.org/wiki/File:Car_8_second_class_interior_of_CR400BF-GS-5316_(20250101110924).jpg"
  });
  const TICKET_AUDIO = Object.freeze([
    "ticket-step-ticket",
    "ticket-step-board",
    "ticket-step-platform",
    "ticket-step-seat",
    "ticket-step-practice"
  ]);
  const TICKET_TARGETS = Object.freeze([
    Object.freeze(["train", "seat"]),
    Object.freeze(["train-row", "gate-cell"]),
    Object.freeze(["platform-carriage", "platform-arrow"]),
    Object.freeze(["row", "seat-group"])
  ]);

  const PAGE_FLOW_DRAFT_VERSION = 1;
  const PHOTO_SET_DRAFT_VERSION = 6;
  const PORCELAIN_QUIZ_ART_PACKS = Object.freeze({
    real: Object.freeze({
      clay: "./assets/challenges/clay-to-porcelain/quiz-real-v2/clay-640.jpg?v=20260808-3",
      shape: "./assets/challenges/clay-to-porcelain/quiz-real-v2/shape-640.jpg?v=20260808-3",
      trim: "./assets/challenges/clay-to-porcelain/quiz-real-v2/trim-640.jpg?v=20260808-3",
      painting: "./assets/challenges/clay-to-porcelain/quiz-real-v2/painting-640.jpg?v=20260808-3",
      glazing: "./assets/challenges/clay-to-porcelain/quiz-real-v2/glazing-640.jpg?v=20260808-3",
      "paint-glaze": "./assets/challenges/clay-to-porcelain/quiz-real-v2/paint-glaze-640.jpg?v=20260808-3",
      fire: "./assets/challenges/clay-to-porcelain/quiz-real-v2/fire-640.jpg?v=20260808-3"
    }),
    cartoon: Object.freeze({
      clay: "./assets/challenges/clay-to-porcelain/quiz-cartoon-v1/clay-640.jpg?v=20260808-3",
      shape: "./assets/challenges/clay-to-porcelain/quiz-cartoon-v1/shape-640.jpg?v=20260808-3",
      trim: "./assets/challenges/clay-to-porcelain/quiz-cartoon-v1/trim-640.jpg?v=20260808-3",
      painting: "./assets/challenges/clay-to-porcelain/quiz-cartoon-v1/painting-640.jpg?v=20260808-3",
      glazing: "./assets/challenges/clay-to-porcelain/quiz-cartoon-v1/glazing-640.jpg?v=20260808-3",
      "paint-glaze": "./assets/challenges/clay-to-porcelain/quiz-cartoon-v1/paint-glaze-640.jpg?v=20260808-3",
      fire: "./assets/challenges/clay-to-porcelain/quiz-cartoon-v1/fire-640.jpg?v=20260808-3"
    })
  });
  const PORCELAIN_QUIZ_ART = (() => {
    const requested = new URLSearchParams(window.location.search).get("quizArt");
    return requested === "real" ? "real" : "cartoon";
  })();
  const PAGE_FLOWS = Object.freeze({
    "porcelain-birth": Object.freeze({
      theme: "porcelain",
      interaction: "porcelain-process-lesson",
      chapters: Object.freeze([
        Object.freeze({
          id: "clay",
          mark: "泥",
          audio: "porcelain-step-clay",
          image: "./assets/challenges/clay-to-porcelain/01-clay-prep.jpg",
          clip: "./assets/challenges/clay-to-porcelain/01-clay-prep.mp4",
          source: "https://local.cctv.com/2025/12/01/VIDEwt1KuNu0wRbvr98DN8hU251201.shtml",
          label: "瓷石变成细泥"
        }),
        Object.freeze({
          id: "shape",
          mark: "形",
          audio: "porcelain-step-shape",
          image: "./assets/challenges/clay-to-porcelain/02-forming.jpg?v=2",
          clip: "./assets/challenges/clay-to-porcelain/02-forming.mp4",
          source: "https://local.cctv.com/2025/12/01/VIDEwt1KuNu0wRbvr98DN8hU251201.shtml",
          label: "拉坯做出器形"
        }),
        Object.freeze({
          id: "trim",
          mark: "修",
          audio: "porcelain-step-trim",
          image: "./assets/challenges/clay-to-porcelain/03-trimming.jpg",
          clip: "./assets/challenges/clay-to-porcelain/03-trimming.mp4",
          source: "https://local.cctv.com/2025/12/01/VIDEwt1KuNu0wRbvr98DN8hU251201.shtml",
          label: "半干后修薄修圆"
        }),
        Object.freeze({
          id: "paint-glaze",
          mark: "彩",
          audio: "porcelain-step-paint",
          image: "./assets/challenges/clay-to-porcelain/image2-v1/04-paint-glaze-640.jpg",
          clip: "./assets/challenges/clay-to-porcelain/04-decorate-glaze.mp4",
          source: "https://local.cctv.com/2025/12/01/VIDEwt1KuNu0wRbvr98DN8hU251201.shtml",
          label: "画纹样再施釉"
        }),
        Object.freeze({
          id: "fire",
          mark: "火",
          audio: "porcelain-step-fire",
          image: "./assets/challenges/clay-to-porcelain/06-kiln-firing.jpg",
          clip: "./assets/challenges/clay-to-porcelain/05-kiln-firing.mp4",
          source: "https://local.cctv.com/2025/12/01/VIDEwt1KuNu0wRbvr98DN8hU251201.shtml",
          label: "入窑烧成瓷器"
        })
      ]),
      choiceAssets: Object.freeze([
        Object.freeze({ id: "painting", mark: "画", image: "./assets/challenges/clay-to-porcelain/04-painting.jpg", label: "画坯" }),
        Object.freeze({ id: "glazing", mark: "釉", image: "./assets/challenges/clay-to-porcelain/05-glazing.jpg", label: "施釉" })
      ]),
      questions: Object.freeze([
        Object.freeze({
          id: "clay-next",
          audio: "porcelain-quiz-forming",
          answer: "shape",
          choices: Object.freeze(["trim", "shape", "fire"])
        }),
        Object.freeze({
          id: "shape-next",
          audio: "porcelain-quiz-trim",
          answer: "trim",
          choices: Object.freeze(["painting", "trim", "clay"])
        }),
        Object.freeze({
          id: "trim-next",
          audio: "porcelain-quiz-decorate",
          answer: "paint-glaze",
          choices: Object.freeze(["fire", "paint-glaze", "trim"])
        }),
        Object.freeze({
          id: "glaze-next",
          audio: "porcelain-quiz-fire",
          answer: "fire",
          choices: Object.freeze(["clay", "shape", "fire"])
        })
      ])
    }),
    "haihunhou-treasure": Object.freeze({
      theme: "han",
      interaction: "han-day-artifact-lesson",
      chapters: Object.freeze([
        Object.freeze({
          id: "mirror",
          mark: "晨",
          audio: "museum-step-mirror",
          image: "./assets/challenges/jiangxi-museum/01-han-mirror-web.webp",
          source: "https://www.jxmuseum.cn/collection/hdjp/2ec08ed731ff2072efe43e80fb98552b/8aa4326c752a46c2839127c182b1a372",
          label: "西汉重圈铭铜镜"
        }),
        Object.freeze({
          id: "stove",
          mark: "食",
          audio: "museum-step-stove",
          image: "./assets/challenges/jiangxi-museum/02-han-stove-web.webp",
          source: "https://www.jxmuseum.cn/collection/hdjp/514d32c31bc0e2564bf5be39c4d0d4a3/ec422570770c4e5191305017540ddab1",
          label: "东汉绿釉陶灶"
        }),
        Object.freeze({
          id: "horse",
          mark: "行",
          audio: "museum-step-horse",
          image: "./assets/challenges/jiangxi-museum/03-haihun-horse-forehead-ornament-web.webp",
          source: "https://www.jxmuseum.cn/collection/hdjp/5e0bb739ba5f65707b8548bede32fcaf/435d051918aa4c8283e3c0aa425ad6a4",
          label: "西汉错金青铜当卢"
        }),
        Object.freeze({
          id: "lamp",
          mark: "夜",
          audio: "museum-step-lamp",
          image: "./assets/challenges/jiangxi-museum/04-han-lamp-web.webp",
          source: "https://www.jxmuseum.cn/collection/hdjp/42d3386b807d1b1fba2b4ded5a9f43f8/87ae72fe47be44098e7d8fe6361525b4",
          label: "东汉盘托高柱灰陶灯"
        })
      ]),
      questions: Object.freeze([
        Object.freeze({
          id: "morning",
          audio: "museum-quiz-morning",
          answer: "mirror",
          choices: Object.freeze(["lamp", "mirror", "horse"])
        }),
        Object.freeze({
          id: "travel",
          audio: "museum-quiz-travel",
          answer: "horse",
          choices: Object.freeze(["stove", "horse", "mirror"])
        }),
        Object.freeze({
          id: "night",
          audio: "museum-quiz-night",
          answer: "lamp",
          choices: Object.freeze(["lamp", "stove", "horse"])
        })
      ])
    }),
    "artifact-use": Object.freeze({
      theme: "han",
      interaction: "han-lamp-mystery",
      chapters: Object.freeze([
        Object.freeze({
          id: "lamp-missing",
          mark: "案",
          audio: "han-lamp-case-missing",
          image: "./assets/challenges/jiangxi-museum/04-han-lamp-web.webp",
          label: "汉灯的影子不见了",
          badge: "！"
        }),
        Object.freeze({
          id: "sky-clue",
          mark: "追",
          audio: "han-lamp-case-clue",
          image: "./assets/challenges/jiangxi-museum/03-haihun-horse-forehead-ornament-web.webp",
          label: "太阳与月亮留下了线索",
          badge: "⌁"
        }),
        Object.freeze({
          id: "lamp-return",
          mark: "灯",
          audio: "han-lamp-case-restore",
          image: "./assets/challenges/jiangxi-museum/04-han-lamp-web.webp",
          label: "上圆盘 · 中高柱 · 下底座",
          badge: "✦"
        })
      ]),
      choiceAssets: Object.freeze([
        Object.freeze({ id: "mirror", image: "./assets/challenges/jiangxi-museum/01-han-mirror-web.webp", label: "西汉重圈铭铜镜" }),
        Object.freeze({ id: "stove", image: "./assets/challenges/jiangxi-museum/02-han-stove-web.webp", label: "东汉绿釉陶灶" }),
        Object.freeze({ id: "horse", image: "./assets/challenges/jiangxi-museum/03-haihun-horse-forehead-ornament-web.webp", label: "西汉错金青铜当卢" }),
        Object.freeze({ id: "lamp", image: "./assets/challenges/jiangxi-museum/04-han-lamp-web.webp", label: "东汉盘托高柱灰陶灯" }),
        Object.freeze({ id: "granary", image: "./assets/challenges/jiangxi-museum/bonus-han-granary-web.webp", label: "东汉绿釉陶仓" })
      ]),
      questions: Object.freeze([
        Object.freeze({
          id: "find-lamp",
          audio: "han-lamp-quiz-night",
          answer: "lamp",
          choices: Object.freeze(["granary", "lamp", "stove"])
        }),
        Object.freeze({
          id: "follow-sky",
          audio: "han-lamp-quiz-horse",
          answer: "horse",
          choices: Object.freeze(["mirror", "horse", "stove"])
        }),
        Object.freeze({
          id: "restore-day",
          audio: "han-lamp-quiz-sequence",
          answer: Object.freeze(["mirror", "stove", "lamp"]),
          ordered: true,
          choices: Object.freeze(["lamp", "mirror", "stove"])
        })
      ])
    })
  });

  const PAGE_NAV_LABELS = Object.freeze({
    "porcelain-birth": Object.freeze(["练泥", "成形", "修坯", "彩釉", "入窑", "互动"]),
    "haihunhou-treasure": Object.freeze(["晨镜", "陶灶", "当卢", "夜灯", "互动"]),
    "artifact-use": Object.freeze(["案发", "追踪", "归灯", "破案"])
  });
  const TICKET_NAV_LABELS = Object.freeze(["车票", "大屏", "站台", "座位", "实战"]);

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffle(items) {
    const list = [...items];
    for (let index = list.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [list[index], list[swapIndex]] = [list[swapIndex], list[index]];
    }
    return list;
  }

  function templateFor(challenge) {
    return TEMPLATE_BY_CHALLENGE[challenge.id] || "memory-simple";
  }

  function themeFor(challenge, template) {
    if (challenge.id === "porcelain-birth") return "porcelain";
    if (challenge.id === "haihunhou-treasure" || challenge.id === "artifact-use") return "han";
    if (challenge.id === "safe-report-call") return "communication";
    if (template === "memory-photo") return "animal";
    if (template === "memory-photo-sets") return PHOTO_SET_FLOWS[challenge.id]?.theme || "journey";
    if (template === "memory-ice") return "ice";
    if (template === "memory-order") return "time";
    if (template === "memory-grid-quiz") return "food";
    if (template === "memory-lexicon-hunt") return "literacy";
    const text = `${challenge.title || ""} ${challenge.category || ""} ${challenge.scene || ""}`;
    if (/动物|草坪|树屋|森林/.test(text)) return "animal";
    if (/冰|雪/.test(text)) return "ice";
    if (/车|站|时间|行李|返程/.test(text)) return "time";
    return "journey";
  }

  function art(id, extraClass) {
    return `<span class="object-art art-${escapeHtml(id)}${extraClass ? ` ${extraClass}` : ""}" aria-hidden="true"><i></i><b></b><em></em></span>`;
  }

  const CROSSWORLD_PHOTO_SET_FLOWS = window.JourneyCrossworldCreativeLevels?.flows || {};

  const PHOTO_SET_FLOWS = Object.freeze({
    "broken-bridge-baidi": Object.freeze({
      theme: "lake",
      eyebrow: "8月15日 · 西湖",
      title: "西湖留影册",
      introAudio: "west-lake-photo-intro",
      deferSelectionDuringIntro: true,
      items: Object.freeze([
        Object.freeze({ id: "family", title: "我们四个在西湖", brief: "妈妈、随行长辈、可乐、二宝。", audio: "west-lake-photo-family", guideImage: "./assets/challenges/west-lake-photo/v3/slot-1.webp?v=20260809-grid3" }),
        Object.freeze({ id: "mother", title: "妈妈在西湖", brief: "请妈妈做一次画面主角。", audio: "west-lake-photo-mother", guideImage: "./assets/challenges/west-lake-photo/v3/slot-2.webp?v=20260809-grid3" }),
        Object.freeze({ id: "grandmother", title: "随行长辈在西湖", brief: "留下随行长辈今天的样子。", audio: "west-lake-photo-grandmother", guideImage: "./assets/challenges/west-lake-photo/v3/slot-3.webp?v=20260809-grid3" }),
        Object.freeze({ id: "bridge", title: "留下一座桥", brief: "让完整桥身和湖水入镜。", audio: "west-lake-photo-bridge", guideImage: "./assets/challenges/west-lake-photo/v3/slot-4.webp?v=20260809-grid3" })
      ])
    }),
    "animal-breakfast": Object.freeze({
      theme: "animal",
      eyebrow: "8月14日 · 梦幻岛",
      title: "梦幻岛早安册",
      introAudio: "dream-island-morning-intro",
      items: Object.freeze([
        Object.freeze({ id: "treehouse", title: "我住的树屋", brief: "让整座树屋进入画面。", audio: "dream-island-morning-treehouse", guideImage: "./assets/challenges/dream-island-morning-photo/v1/slot-1.webp?v=20260809-open1" }),
        Object.freeze({ id: "forest", title: "窗外的树林", brief: "带一点窗框，拍下外面的树。", audio: "dream-island-morning-forest", guideImage: "./assets/challenges/dream-island-morning-photo/v1/slot-2.webp?v=20260809-open1" }),
        Object.freeze({ id: "breakfast", title: "早餐开始啦", brief: "食物、餐桌或早餐动作都可以。", audio: "dream-island-morning-breakfast", guideImage: "./assets/challenges/dream-island-morning-photo/v1/slot-3.webp?v=20260809-open1" }),
        Object.freeze({ id: "animal", title: "今天遇见谁", brief: "任意动物或房间动物图案。", audio: "dream-island-morning-animal", guideImage: "./assets/challenges/dream-island-morning-photo/v1/slot-4.webp?v=20260809-open1" })
      ])
    }),
    "ceramic-pattern": Object.freeze({
      theme: "porcelain",
      eyebrow: "8月16日 · 景德镇",
      title: "瓷器花纹册",
      introAudio: "porcelain-pattern-photo-intro",
      items: Object.freeze([
        Object.freeze({ id: "plants", title: "花和叶子", brief: "拍一件带植物花纹的瓷器。", audio: "porcelain-pattern-photo-plants", guideImage: "./assets/challenges/porcelain-pattern-photo/v1/slot-1.webp?v=20260809-pattern1" }),
        Object.freeze({ id: "animals", title: "鱼鸟动物", brief: "真实动物或想象动物都可以。", audio: "porcelain-pattern-photo-animals", guideImage: "./assets/challenges/porcelain-pattern-photo/v1/slot-2.webp?v=20260809-pattern1" }),
        Object.freeze({ id: "repeat", title: "重复花边", brief: "找一圈反复出现的线和形状。", audio: "porcelain-pattern-photo-repeat", guideImage: "./assets/challenges/porcelain-pattern-photo/v1/slot-3.webp?v=20260809-pattern1" }),
        Object.freeze({ id: "favorite", title: "我最喜欢", brief: "完整拍下最想记住的一件瓷器。", audio: "porcelain-pattern-photo-favorite", guideImage: "./assets/challenges/porcelain-pattern-photo/v1/slot-4.webp?v=20260809-pattern1" })
      ])
    }),
    "wanshou-palace-meal": Object.freeze({
      theme: "food",
      eyebrow: "8月11日 · 南昌",
      title: "今晚这一桌",
      audioEnabled: false,
      itemLabel: "饭桌记忆",
      helperText: "三张可以分开拍；人多时不必等完美构图",
      items: Object.freeze([
        Object.freeze({ id: "whole-table", title: "开席前的一桌", brief: "让桌面和几道菜一起入镜。", audio: "", guideImage: "./assets/challenges/remaining-photo-guides/food-memory/slot-1.webp?v=20260809-final1" }),
        Object.freeze({ id: "special-dish", title: "今天最特别", brief: "拍一道大家都想记住的菜。", audio: "", guideImage: "./assets/challenges/remaining-photo-guides/food-memory/slot-2.webp?v=20260809-final1" }),
        Object.freeze({ id: "family-table", title: "一起吃饭的人", brief: "不必全员看镜头，留下此刻就好。", audio: "", guideImage: "./assets/challenges/remaining-photo-guides/food-memory/slot-3.webp?v=20260809-final1" })
      ])
    }),
    "gushan-museum": Object.freeze({
      theme: "lake",
      eyebrow: "8月15日 · 孤山",
      title: "一件文物，两种看法",
      layout: "creative-two-up",
      audioEnabled: false,
      itemLabel: "观察照",
      helperText: "先拍完整样子，再拍一个让你停下来的细节",
      items: Object.freeze([
        Object.freeze({ id: "whole-artifact", title: "它完整的样子", brief: "把一件真正感兴趣的展品拍完整。", audio: "", guideImage: "./assets/challenges/remaining-photo-guides/museum-memory/slot-1.webp?v=20260809-final1" }),
        Object.freeze({ id: "artifact-detail", title: "我发现的小地方", brief: "纹样、颜色、手势或材料，选一个细节。", audio: "", guideImage: "./assets/challenges/remaining-photo-guides/museum-memory/slot-2.webp?v=20260809-final1" })
      ])
    }),
    "pottery-wheel": Object.freeze({
      theme: "porcelain",
      eyebrow: "8月17日 · 景德镇",
      title: "手心里的泥",
      layout: "creative-two-up",
      audioEnabled: false,
      itemLabel: "制作照",
      helperText: "制作中和完成后各留一张；作品塌了也算真实记录",
      items: Object.freeze([
        Object.freeze({ id: "working-hands", title: "双手正在做", brief: "手、泥和转盘一起入镜。", audio: "", guideImage: "./assets/challenges/remaining-photo-guides/ceramic-craft/slot-1.webp?v=20260809-final1" }),
        Object.freeze({ id: "finished-shape", title: "我做出的形状", brief: "高、矮、圆、歪都可以，留下结果。", audio: "", guideImage: "./assets/challenges/remaining-photo-guides/ceramic-craft/slot-2.webp?v=20260809-final1" })
      ])
    }),
    "sculpture-porcelain-factory": Object.freeze({
      theme: "lake",
      eyebrow: "8月17日 · 景德镇",
      title: "泥人逛街",
      introAudio: "clay-stroll-intro",
      deferSelectionDuringIntro: true,
      helperText: "拉坯和逛街时都可以多拍，最后从相册里挑四张放进来",
      items: Object.freeze([
        Object.freeze({ id: "children", title: "小朋友逛街", brief: "可乐、二宝或同行的小朋友，拍到谁都可以。", audio: "clay-stroll-children", guideImage: "./assets/challenges/clay-stroll/slot-1-v2.webp?v=20260809-v2" }),
        Object.freeze({ id: "together", title: "亲手拉坯", brief: "高、矮、圆、歪都可以，留下结果。", audio: "clay-stroll-together", guideImage: "./assets/challenges/remaining-photo-guides/ceramic-craft/slot-2.webp?v=20260810-jdz1" }),
        Object.freeze({ id: "street", title: "街景酷姿势", brief: "选一处喜欢的街景，让小朋友自己设计动作。", audio: "clay-stroll-street", guideImage: "./assets/challenges/clay-stroll/slot-3-v2.webp?v=20260809-v2" }),
        Object.freeze({ id: "favorite", title: "今天最喜欢", brief: "人、泥人或街景都行，由小朋友自己选。", audio: "clay-stroll-favorite", guideImage: "./assets/challenges/clay-stroll/slot-4.webp?v=20260809-v1" })
      ])
    }),
    "photo-organizer": Object.freeze({
      theme: "journey",
      eyebrow: "8月19日 · 返程",
      title: "三张照片讲九天",
      audioEnabled: false,
      itemLabel: "回忆照片",
      helperText: "从系统相册各选一张；三张不需要发生在同一天",
      items: Object.freeze([
        Object.freeze({ id: "happiest", title: "最开心的一刻", brief: "选一张看到就会笑的照片。", audio: "", guideImage: "./assets/challenges/remaining-photo-guides/museum-memory/slot-3.webp?v=20260809-final1" }),
        Object.freeze({ id: "surprise", title: "最意外的发现", brief: "选一张出发前没想到会拍到的。", audio: "", guideImage: "./assets/challenges/remaining-photo-guides/food-memory/slot-4.webp?v=20260809-final1" }),
        Object.freeze({ id: "treasure", title: "最舍不得删", brief: "最后一张，交给你自己决定。", audio: "", guideImage: "./assets/challenges/remaining-photo-guides/museum-memory/slot-4.webp?v=20260809-final1" })
      ])
    }),
    "changsha-flavor-review": Object.freeze({
      theme: "food",
      eyebrow: "8月18日 · 长沙",
      title: "今晚的长沙味道",
      layout: "creative-two-up",
      audioEnabled: false,
      itemLabel: "味道记忆",
      helperText: "一张记住食物，一张记住和谁一起吃",
      items: Object.freeze([
        Object.freeze({ id: "favorite-food", title: "最想记住的一口", brief: "臭豆腐、小龙虾、米粉，选今天最有记忆的一样。", audio: "", guideImage: "./assets/challenges/remaining-photo-guides/food-memory/slot-2.webp?v=20260809-final1" }),
        Object.freeze({ id: "table-memory", title: "一起开吃的人", brief: "不要求摆拍，留下桌边真实的一刻。", audio: "", guideImage: "./assets/challenges/remaining-photo-guides/food-memory/slot-3.webp?v=20260809-final1" })
      ])
    }),
    ...CROSSWORLD_PHOTO_SET_FLOWS
  });

  function create(options) {
    const stage = options.stage;
    const photoInput = options.photoInput;
    const onStateChange = options.onStateChange || function () {};
    const onComplete = options.onComplete || (async function () { return { rewarded: false, amount: 0 }; });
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
    const delegatedOptions = {
      stage,
      photoInput,
      onStateChange,
      onComplete,
      onToast,
      onReward,
      onPlayHint,
      onStopAudio,
      onSaveDraft,
      onExit
    };
    const interviewController = window.JourneyInterviewFlow?.create(delegatedOptions) || null;
    const hanLampController = window.JourneyHanLampCaseV2?.create(delegatedOptions) || null;
    const gushanSilkController = window.JourneyGushanSilkRoadCase?.create(delegatedOptions) || null;
    const jingdezhenPorcelainController = window.JourneyJingdezhenPorcelainLightCase?.create(delegatedOptions) || null;

    let current = null;
    let session = null;
    let delegatedController = null;
    let photoUrl = "";
    let photoSetUrls = [];
    let transitionTimer = null;
    let roundTimer = null;
    let holdTimer = null;
    let exitTimer = null;
    let flowSwipe = null;
    let suppressFlowClickUntil = 0;

    function clearTimers() {
      clearTimeout(transitionTimer);
      clearTimeout(roundTimer);
      clearTimeout(holdTimer);
      clearTimeout(exitTimer);
      transitionTimer = null;
      roundTimer = null;
      holdTimer = null;
      exitTimer = null;
      flowSwipe = null;
    }

    function releasePhoto() {
      if (photoUrl) URL.revokeObjectURL(photoUrl);
      photoUrl = "";
      photoSetUrls.forEach((url) => {
        if (url) URL.revokeObjectURL(url);
      });
      photoSetUrls = [];
    }

    function setAudioProgress(value) {
      if (!stage) return;
      const progress = Math.max(0, Math.min(1, Number(value) || 0));
      stage.style.setProperty("--stage-audio-progress", String(progress));
    }

    function stopAudio() {
      onStopAudio();
      setAudioProgress(0);
    }

    function notify() {
      render();
      onStateChange(getView());
    }

    function open(context) {
      close();
      const template = templateFor(context.challenge);
      if (window.JourneyHanLampCaseV2?.isEnabled(context.challenge) && hanLampController) {
        delegatedController = hanLampController;
        delegatedController.open(context);
        return;
      }
      if (window.JourneyGushanSilkRoadCase?.isEnabled(context.challenge) && gushanSilkController) {
        delegatedController = gushanSilkController;
        delegatedController.open(context);
        return;
      }
      if (window.JourneyJingdezhenPorcelainLightCase?.isEnabled(context.challenge) && jingdezhenPorcelainController) {
        delegatedController = jingdezhenPorcelainController;
        delegatedController.open(context);
        return;
      }
      if (template === "memory-interview" && interviewController) {
        delegatedController = interviewController;
        delegatedController.open(context);
        return;
      }
      const savedTicketDraft = context.progress?.draft?.type === "ticket-manager"
        ? context.progress.draft
        : null;
      const savedTicketStep = savedTicketDraft?.version === 1
        ? savedTicketDraft.readyForFieldCheck
          ? 4
          : ({ 0: 0, 1: 1, 2: 3, 3: 4 }[Number(savedTicketDraft.ticketStep)] ?? 0)
        : savedTicketDraft?.version === 2
          ? ({ 0: 0, 1: 0, 2: 1, 3: 2, 4: 3, 5: 4 }[Number(savedTicketDraft.ticketStep)] ?? 0)
          : savedTicketDraft?.version === TICKET_DRAFT_VERSION
            ? Math.max(0, Math.min(4, Number(savedTicketDraft.ticketStep) || 0))
            : 0;
      const savedTicketCompletedSteps = context.rewarded || savedTicketDraft?.readyForFieldCheck
        ? [0, 1, 2, 3]
        : [
            savedTicketDraft?.ticketDone ? 0 : null,
            savedTicketDraft?.boardDone ? 1 : null,
            savedTicketDraft?.platformDone ? 2 : null,
            savedTicketDraft?.seatDone ? 3 : null
          ].filter(Number.isInteger);
      const savedTicketVisitedSteps = context.rewarded
        ? [0, 1, 2, 3, 4]
        : Array.isArray(savedTicketDraft?.visitedSteps)
          ? [...new Set(savedTicketDraft.visitedSteps
              .map(Number)
              .filter((step) => Number.isInteger(step) && step >= 0 && step <= 4))].sort((a, b) => a - b)
          : savedTicketDraft
            ? Array.from({ length: savedTicketStep + 1 }, (_, index) => index)
            : [];
      const pageFlow = PAGE_FLOWS[context.challenge.id] || null;
      const photoSetFlow = PHOTO_SET_FLOWS[context.challenge.id] || null;
      const savedPhotoSetDraft = context.progress?.draft?.type === "photo-set-flow"
        && context.progress.draft.challengeId === context.challenge.id
        && context.progress.draft.contentVersion === PHOTO_SET_DRAFT_VERSION
        ? context.progress.draft
        : null;
      const savedPageDraft = pageFlow && context.progress?.draft?.type === "page-flow"
        && context.progress.draft.challengeId === context.challenge.id
        && context.progress.draft.contentVersion === PAGE_FLOW_DRAFT_VERSION
        ? context.progress.draft
        : null;
      const pageVisitedSteps = Array.isArray(savedPageDraft?.visitedPages)
        ? [...new Set(savedPageDraft.visitedPages
            .map(Number)
            .filter((step) => Number.isInteger(step) && step >= 0 && step <= pageFlow.chapters.length))].sort((a, b) => a - b)
        : [];
      const pageAnswers = context.rewarded || !Array.isArray(savedPageDraft?.answers)
        ? []
        : savedPageDraft.answers
            .filter((answer) => pageFlow.questions.some((question) => question.id === answer.questionId))
            .slice(0, pageFlow.questions.length);
      current = {
        challenge: context.challenge,
        assignmentId: context.assignmentId,
        slotIndex: context.slotIndex,
        activeDate: context.activeDate,
        dayTitle: context.dayTitle || "",
        city: context.city || "",
        transport: context.transport || {},
        ticket: context.ticket || context.transport?.ticket || {},
        pageFlow,
        photoSetFlow,
        gridQuiz: GRID_QUIZ_FLOWS[context.challenge.id] || null,
        lexiconHunt: LEXICON_HUNT_FLOWS[context.challenge.id] || null
      };
      session = {
        template,
        theme: themeFor(context.challenge, template),
        phase: "listen",
        stageIndex: 0,
        maxUnlocked: context.rewarded ? 2 : 0,
        runState: "active",
        rewarded: Boolean(context.rewarded),
        rewardedThisRun: false,
        saving: false,
        collected: false,
        packing: false,
        rewardPayload: null,
        payload: null,
        photo: null,
        attempt: Math.floor(Math.random() * 3),
        iceRound: 0,
        icePicked: [],
        gearSequence: [],
        gearOptions: [],
        gearAudio: "ice-round-1a",
        sequenceOptions: [],
        lastWrong: "",
        transitioning: false,
        slideAttempt: 0,
        slideStatus: "idle",
        slideStartedAt: 0,
        slideDuration: 2900,
        slideHolding: false,
        slidePointerId: null,
        slideHoldStartedAt: 0,
        orderPicked: [],
        orderOptions: shuffle(TIME_OPTIONS),
        gridIntro: false,
        gridRound: 0,
        gridCoins: 0,
        gridAnswers: [],
        gridOptions: [],
        gridSelected: [],
        gridWrong: "",
        gridCorrect: "",
        gridTransitioning: false,
        huntChecks: [false, false, false],
        huntGuardianName: "",
        huntConfirmOpen: false,
        huntNameWrong: false,
        ticketStep: 0,
        ticketReady: Boolean(context.rewarded || savedTicketDraft?.readyForFieldCheck),
        ticketCompletedSteps: savedTicketCompletedSteps,
        ticketVisitedSteps: savedTicketVisitedSteps,
        ticketFound: [],
        ticketWrong: "",
        ticketTransitioning: false,
        ticketRehearsal: false,
        pageStep: 0,
        pageVisitedSteps,
        pageAnswers,
        pageQuestionIndex: Math.min(pageAnswers.length, pageFlow?.questions?.length - 1 || 0),
        pageWrong: "",
        pageCorrect: [],
        pageTransitioning: false,
        photoSetIntroActive: false,
        photoSetIndex: Math.max(0, Math.min((photoSetFlow?.items.length || 1) - 1, Number(savedPhotoSetDraft?.activeSet) || 0)),
        photoSets: (photoSetFlow?.items || []).map((definition) => {
          const saved = savedPhotoSetDraft?.sets?.find((item) => item.id === definition.id);
          return {
            ...definition,
            status: saved?.status === "ready" ? "ready" : "empty",
            name: saved?.name || "",
            mime: saved?.mime || "",
            size: Number(saved?.size) || 0,
            capturedAt: saved?.capturedAt || null
          };
        })
      };
      setAudioProgress(0);
      notify();
    }

    function close() {
      if (delegatedController) {
        delegatedController.close();
        delegatedController = null;
        return;
      }
      clearTimers();
      stopAudio();
      releasePhoto();
      current = null;
      session = null;
      if (stage) {
        stage.hidden = true;
        stage.replaceChildren();
        stage.removeAttribute("data-template");
        stage.removeAttribute("data-phase");
      }
    }

    function guideAudio() {
      if (session?.template === "memory-photo-sets") return current?.photoSetFlow?.introAudio || "guide";
      return GUIDE_AUDIO[session?.template] || "guide";
    }

    function playHint(id, onEnded) {
      if (!session) return;
      const activeSession = session;
      setAudioProgress(0);
      onPlayHint(id, () => {
        if (session !== activeSession) return;
        setAudioProgress(1);
        if (typeof onEnded === "function") onEnded();
      }, (progress) => {
        if (session !== activeSession) return;
        setAudioProgress(progress);
      });
    }

    function unlock() {
      if (delegatedController) {
        delegatedController.unlock();
        return;
      }
      if (!session || session.phase !== "listen") return;
      if (session.template === "memory-ticket") {
        startTicketLesson();
        return;
      }
      if (session.template === "memory-pages") {
        startPageFlow();
        return;
      }
      if (session.template === "memory-simple") {
        goPlay(true);
        return;
      }
      if (session.template === "memory-grid-quiz") {
        startGridQuiz();
        return;
      }
      if (session.template === "memory-lexicon-hunt") {
        startLexiconHunt();
        return;
      }
      startGuide();
    }

    function ticketDetails() {
      const transport = current?.transport || {};
      const ticket = current?.ticket || {};
      const seats = Array.isArray(ticket.seats) && ticket.seats.length
        ? ticket.seats.map(String)
        : ["11A", "11B", "11C"];
      return {
        date: ticket.date || current?.activeDate || "2026-08-11",
        dateLabel: ticket.date === "2026-08-11" || current?.activeDate === "2026-08-11" ? "8月11日" : String(ticket.date || "8月11日"),
        service: String(transport.service || "G242"),
        origin: String(transport.origin || "贵阳东"),
        destination: String(transport.destination || "南昌西"),
        departure: String(transport.departure || "09:58"),
        arrival: String(transport.arrival || "14:02"),
        carriage: String(ticket.carriage || "16"),
        seats
      };
    }

    function ticketAudio() {
      return TICKET_AUDIO[Math.max(0, Math.min(TICKET_AUDIO.length - 1, session?.ticketStep || 0))];
    }

    function playTicketAudio() {
      if (!session || session.template !== "memory-ticket" || session.phase !== "play") return;
      const audioId = ticketAudio();
      if (!audioId) {
        setAudioProgress(1);
        return;
      }
      playHint(audioId);
    }

    function ticketStepCompleted(step) {
      return Boolean(session?.ticketCompletedSteps?.includes(step));
    }

    function ticketStepVisited(step) {
      return Boolean(session?.ticketVisitedSteps?.includes(step));
    }

    function rememberTicketStep(step) {
      if (!session || ticketStepVisited(step)) return;
      session.ticketVisitedSteps.push(step);
      session.ticketVisitedSteps.sort((a, b) => a - b);
    }

    function saveTicketDraft() {
      if (!session || !current || session.template !== "memory-ticket" || session.rewarded) return;
      try {
        onSaveDraft({
          type: "ticket-manager",
          version: TICKET_DRAFT_VERSION,
          ticketStep: session.ticketStep,
          introDone: ticketStepVisited(0),
          ticketDone: ticketStepCompleted(0),
          boardDone: ticketStepCompleted(1),
          platformDone: ticketStepCompleted(2),
          seatDone: ticketStepCompleted(3),
          visitedSteps: [...session.ticketVisitedSteps],
          readyForFieldCheck: session.ticketReady,
          updatedAt: new Date().toISOString()
        }, current);
      } catch (error) {
        onToast(error.message || "进度还没存好");
      }
    }

    function startTicketLesson(step) {
      if (!session || session.template !== "memory-ticket") return;
      clearTimers();
      stopAudio();
      const targetStep = Number.isInteger(step) ? Math.max(0, Math.min(4, step)) : 0;
      session.phase = "play";
      session.stageIndex = 1;
      session.maxUnlocked = Math.max(session.maxUnlocked, 1);
      session.ticketStep = targetStep;
      session.ticketFound = [];
      session.ticketWrong = "";
      session.ticketTransitioning = false;
      rememberTicketStep(targetStep);
      saveTicketDraft();
      notify();
      playTicketAudio();
    }

    function pageConfig() {
      return current?.pageFlow || null;
    }

    function pageTotal() {
      const config = pageConfig();
      return config ? config.chapters.length + 1 : 0;
    }

    function pageQuizIndex() {
      const config = pageConfig();
      return config ? config.chapters.length : -1;
    }

    function pageIsQuiz() {
      return Boolean(session && session.pageStep === pageQuizIndex());
    }

    function currentPageQuestion() {
      const config = pageConfig();
      if (!config?.questions?.length) return null;
      return config.questions[Math.max(0, Math.min(config.questions.length - 1, session.pageQuestionIndex || 0))];
    }

    function pageAudio() {
      const config = pageConfig();
      if (!config) return "";
      if (pageIsQuiz()) return currentPageQuestion()?.audio || "";
      return config.chapters[session.pageStep]?.audio || "";
    }

    function playPageAudio() {
      if (!session || session.template !== "memory-pages" || session.phase !== "play") return;
      const audioId = pageAudio();
      if (!audioId) {
        setAudioProgress(1);
        return;
      }
      const expectedStep = session.pageStep;
      const opensInteraction = expectedStep === pageQuizIndex() - 1;
      playHint(audioId, () => {
        if (!opensInteraction || !session || session.template !== "memory-pages" || session.pageStep !== expectedStep) return;
        goToPageStep(pageQuizIndex());
      });
    }

    function pageStepVisited(step) {
      return Boolean(session?.pageVisitedSteps?.includes(step));
    }

    function rememberPageStep(step) {
      if (!session || pageStepVisited(step)) return;
      session.pageVisitedSteps.push(step);
      session.pageVisitedSteps.sort((a, b) => a - b);
    }

    function savePageDraft() {
      if (!session || !current || session.template !== "memory-pages" || session.rewarded) return;
      try {
        onSaveDraft({
          type: "page-flow",
          challengeId: current.challenge.id,
          contentVersion: PAGE_FLOW_DRAFT_VERSION,
          pageIndex: session.pageStep,
          visitedPages: [...session.pageVisitedSteps],
          completedPages: [...session.pageVisitedSteps],
          answers: session.pageAnswers.map((answer) => ({ ...answer })),
          updatedAt: new Date().toISOString()
        }, current);
      } catch (error) {
        onToast(error.message || "进度还没存好");
      }
    }

    function startPageFlow(step) {
      if (!session || session.template !== "memory-pages" || !pageConfig()) return;
      clearTimers();
      stopAudio();
      const targetStep = Number.isInteger(step) ? Math.max(0, Math.min(pageTotal() - 1, step)) : 0;
      session.phase = "play";
      session.stageIndex = 1;
      session.maxUnlocked = Math.max(session.maxUnlocked, 1);
      session.pageStep = targetStep;
      session.pageWrong = "";
      session.pageCorrect = [];
      session.pageTransitioning = false;
      rememberPageStep(targetStep);
      savePageDraft();
      notify();
      playPageAudio();
    }

    function goToPageStep(step) {
      if (!session || session.template !== "memory-pages") return;
      const targetStep = Math.max(0, Math.min(pageTotal() - 1, Number(step) || 0));
      if (targetStep === session.pageStep || session.pageTransitioning || session.saving) return;
      clearTimeout(transitionTimer);
      stopAudio();
      session.pageStep = targetStep;
      session.pageWrong = "";
      session.pageCorrect = [];
      rememberPageStep(targetStep);
      savePageDraft();
      notify();
      playPageAudio();
    }

    function previousPageStep() {
      if (!session || session.pageStep <= 0) return;
      goToPageStep(session.pageStep - 1);
    }

    function nextPageStep() {
      if (!session || session.pageStep >= pageTotal() - 1) return;
      goToPageStep(session.pageStep + 1);
    }

    function nudgePageChoice(choiceId) {
      const questionId = currentPageQuestion()?.id;
      stopAudio();
      session.pageWrong = choiceId;
      notify();
      clearTimeout(roundTimer);
      roundTimer = window.setTimeout(() => {
        if (!session || session.template !== "memory-pages" || session.pageTransitioning
          || currentPageQuestion()?.id !== questionId) return;
        session.pageWrong = "";
        notify();
        playPageAudio();
      }, 520);
    }

    function handlePageChoice(choiceId) {
      if (!session || !current || session.template !== "memory-pages" || !pageIsQuiz()
        || session.pageTransitioning || session.saving) return;
      const config = pageConfig();
      const question = currentPageQuestion();
      if (!question || !question.choices.includes(choiceId)) return;
      const correctChoices = Array.isArray(question.answer) ? question.answer : [question.answer];
      const expectedChoice = question.ordered ? correctChoices[session.pageCorrect.length] : null;
      if ((question.ordered && choiceId !== expectedChoice) || (!question.ordered && !correctChoices.includes(choiceId))) {
        return nudgePageChoice(choiceId);
      }
      if (session.pageCorrect.includes(choiceId)) return;

      session.pageWrong = "";
      session.pageCorrect.push(choiceId);
      if (session.pageCorrect.length < correctChoices.length) {
        notify();
        return;
      }
      session.pageTransitioning = true;
      const storedAnswer = correctChoices.length > 1 ? [...session.pageCorrect] : choiceId;
      session.pageAnswers = session.pageAnswers
        .filter((answer) => answer.questionId !== question.id)
        .concat({ questionId: question.id, answerId: storedAnswer });
      savePageDraft();
      notify();

      const answeredIndex = session.pageQuestionIndex;
      transitionTimer = window.setTimeout(() => {
        if (!session || session.template !== "memory-pages" || session.pageQuestionIndex !== answeredIndex) return;
        if (answeredIndex >= config.questions.length - 1) {
          session.pageTransitioning = false;
          completeAndReveal({
            type: "answer",
            interaction: config.interaction,
            challengeId: current.challenge.id,
            answers: session.pageAnswers.map((answer) => ({ ...answer })),
            correct: true,
            sourceMode: "verified-real-materials",
            completedAt: new Date().toISOString()
          });
          return;
        }
        session.pageQuestionIndex += 1;
        session.pageCorrect = [];
        session.pageTransitioning = false;
        savePageDraft();
        notify();
        playPageAudio();
      }, 620);
    }

    function gridConfig() {
      return current?.gridQuiz || null;
    }

    function currentGridRound() {
      const config = gridConfig();
      if (!config?.rounds?.length) return null;
      return config.rounds[Math.max(0, Math.min(config.rounds.length - 1, session.gridRound || 0))];
    }

    function playGridIntroAudio() {
      if (!session || session.template !== "memory-grid-quiz" || session.phase !== "play" || !session.gridIntro) return;
      const intro = gridConfig()?.intro;
      if (!intro?.audio) return prepareGridRound(0);
      playHint(intro.audio, () => {
        if (!session || session.template !== "memory-grid-quiz" || !session.gridIntro) return;
        prepareGridRound(0);
      });
    }

    function playGridRoundAudio() {
      if (!session || session.template !== "memory-grid-quiz" || session.phase !== "play" || session.gridIntro || session.gridTransitioning) return;
      const round = currentGridRound();
      if (!round?.audio) return setAudioProgress(1);
      playHint(round.audio);
    }

    function prepareGridRound(roundIndex) {
      if (!session || session.template !== "memory-grid-quiz" || !gridConfig()) return;
      clearTimeout(roundTimer);
      clearTimeout(transitionTimer);
      stopAudio();
      session.gridIntro = false;
      session.gridRound = Math.max(0, Math.min(gridConfig().rounds.length - 1, Number(roundIndex) || 0));
      const round = currentGridRound();
      session.gridOptions = round.shuffle === false ? [...round.options] : shuffle(round.options);
      session.gridSelected = [];
      session.gridWrong = "";
      session.gridCorrect = "";
      session.gridTransitioning = false;
      notify();
      playGridRoundAudio();
    }

    function startGridQuiz() {
      if (!session || session.template !== "memory-grid-quiz" || !gridConfig()) return;
      clearTimers();
      stopAudio();
      resetPlayState();
      session.phase = "play";
      session.stageIndex = 1;
      session.maxUnlocked = Math.max(session.maxUnlocked, 1);
      session.gridIntro = Boolean(gridConfig().intro);
      if (!session.gridIntro) return prepareGridRound(0);
      notify();
      playGridIntroAudio();
    }

    function lexiconConfig() {
      return current?.lexiconHunt || null;
    }

    function saveLexiconDraft() {
      if (!session || !current || session.template !== "memory-lexicon-hunt" || session.rewarded) return;
      try {
        onSaveDraft({
          type: current.challenge.id === "trip-role-model"
            ? "offline-growth-checklist"
            : current.challenge.id === "safe-report-call"
              ? "offline-family-call"
              : "offline-literacy-hunt",
          challengeId: current.challenge.id,
          checks: [...session.huntChecks],
          updatedAt: new Date().toISOString()
        }, current);
      } catch (error) {
        onToast(error.message || "进度还没存好");
      }
    }

    function startLexiconHunt() {
      if (!session || session.template !== "memory-lexicon-hunt" || !lexiconConfig()) return;
      clearTimers();
      stopAudio();
      resetPlayState();
      session.phase = "play";
      session.stageIndex = 1;
      session.maxUnlocked = Math.max(session.maxUnlocked, 1);
      session.huntChecks = [false, false, false];
      session.huntGuardianName = "";
      session.huntConfirmOpen = false;
      session.huntNameWrong = false;
      notify();
      playHint(lexiconConfig().audio);
    }

    function updateLexiconCheck(index, checked) {
      if (!session || session.template !== "memory-lexicon-hunt" || session.phase !== "play") return;
      const taskIndex = Number(index);
      if (!Number.isInteger(taskIndex) || taskIndex < 0 || taskIndex >= session.huntChecks.length) return;
      session.huntChecks[taskIndex] = Boolean(checked);
      saveLexiconDraft();
      notify();
    }

    function updateLexiconName(value) {
      if (!session || session.template !== "memory-lexicon-hunt" || !session.huntConfirmOpen) return;
      session.huntGuardianName = Array.from(String(value || "").trim()).slice(0, 1).join("");
      session.huntNameWrong = false;
      const submit = stage.querySelector("[data-hunt-submit]");
      if (submit) submit.disabled = !session.huntGuardianName;
    }

    function openLexiconConfirm() {
      if (!session || session.template !== "memory-lexicon-hunt" || !session.huntChecks.every(Boolean)) return;
      session.huntConfirmOpen = true;
      session.huntGuardianName = "";
      session.huntNameWrong = false;
      notify();
      window.requestAnimationFrame(() => stage.querySelector("[data-hunt-name]")?.focus());
    }

    function closeLexiconConfirm() {
      if (!session || session.template !== "memory-lexicon-hunt") return;
      session.huntConfirmOpen = false;
      session.huntGuardianName = "";
      session.huntNameWrong = false;
      notify();
    }

    function submitLexiconHunt() {
      if (!session || !current || session.template !== "memory-lexicon-hunt" || !session.huntConfirmOpen || session.saving) return;
      if (!session.huntChecks.every(Boolean)) {
        onToast("还有任务没有确认");
        return;
      }
      if (session.huntGuardianName !== LEXICON_GUARDIAN.middle) {
        session.huntGuardianName = "";
        session.huntNameWrong = true;
        notify();
        window.requestAnimationFrame(() => stage.querySelector("[data-hunt-name]")?.focus());
        return;
      }
      completeAndReveal({
        type: "guardian-confirmation",
        interaction: current.challenge.id === "safe-report-call" ? "offline-family-call" : "offline-literacy-hunt",
        challengeId: current.challenge.id,
        guardianName: `${LEXICON_GUARDIAN.first}${LEXICON_GUARDIAN.middle}${LEXICON_GUARDIAN.last}`,
        verificationCharacter: LEXICON_GUARDIAN.middle,
        tasks: lexiconConfig().tasks.map((task, index) => ({ word: task.word, confirmed: Boolean(session.huntChecks[index]) })),
        verifiedAt: new Date().toISOString()
      });
    }

    function nudgeGridChoice(choiceId) {
      const round = currentGridRound();
      const roundId = round?.id;
      stopAudio();
      session.gridWrong = choiceId;
      notify();
      const replayQuestion = () => {
        if (!session || session.template !== "memory-grid-quiz" || session.gridTransitioning
          || currentGridRound()?.id !== roundId) return;
        playGridRoundAudio();
      };
      if (round?.wrongAudio) playHint(round.wrongAudio, replayQuestion);
      else window.setTimeout(replayQuestion, 180);
      clearTimeout(roundTimer);
      roundTimer = window.setTimeout(() => {
        if (!session || session.template !== "memory-grid-quiz" || session.gridTransitioning) return;
        session.gridWrong = "";
        notify();
      }, 720);
    }

    function handleGridChoice(choiceId) {
      if (!session || !current || session.template !== "memory-grid-quiz" || session.phase !== "play"
        || session.gridTransitioning || session.saving) return;
      const config = gridConfig();
      const round = currentGridRound();
      if (!config || !round || !round.options.some((option) => option.id === choiceId)) return;
      if (round.multi) {
        if (session.gridSelected.includes(choiceId)) return;
        const selectedOption = round.options.find((option) => option.id === choiceId);
        session.gridSelected.push(choiceId);
        const expected = Array.isArray(round.answers) ? round.answers : [];
        const hasAll = expected.length > 0 && expected.every((answerId) => session.gridSelected.includes(answerId));
        notify();
        if (!hasAll) {
          if (selectedOption?.selectAudio) playHint(selectedOption.selectAudio);
          return;
        }
        const finishMulti = () => {
          if (!session || session.template !== "memory-grid-quiz" || session.gridTransitioning
            || currentGridRound()?.id !== round.id) return;
          const selectedValue = round.options
            .filter((option) => session.gridSelected.includes(option.id))
            .reduce((total, option) => total + (Number(option.value) || 0), 0);
          acceptGridAnswer({ answerIds: [...session.gridSelected], value: selectedValue }, "__multi__");
        };
        if (selectedOption?.selectAudio) playHint(selectedOption.selectAudio, finishMulti);
        else finishMulti();
        return;
      }
      if (round.acceptAny) return acceptGridAnswer({ answerId: choiceId, accepted: true }, choiceId);
      if (choiceId !== round.answer) return nudgeGridChoice(choiceId);

      acceptGridAnswer({ answerId: choiceId }, choiceId);
    }

    function acceptGridAnswer(answerRecord, correctMarker) {
      const config = gridConfig();
      const round = currentGridRound();
      if (!config || !round) return;
      stopAudio();
      clearTimeout(roundTimer);
      session.gridWrong = "";
      session.gridCorrect = correctMarker;
      session.gridCoins += 1;
      session.gridAnswers.push({ roundId: round.id, ...answerRecord });
      session.gridTransitioning = true;
      notify();

      const answeredRound = session.gridRound;
      const advance = () => {
        if (!session || session.template !== "memory-grid-quiz" || session.gridRound !== answeredRound) return;
        transitionTimer = window.setTimeout(() => {
          if (!session || session.template !== "memory-grid-quiz" || session.gridRound !== answeredRound) return;
          if (answeredRound >= config.rounds.length - 1) {
            completeAndReveal({
              type: "answer",
              interaction: "voice-image-grid-quiz",
              challengeId: current.challenge.id,
              answers: session.gridAnswers.map((answer) => ({ ...answer })),
              coins: session.gridCoins,
              correct: true,
              completedAt: new Date().toISOString()
            });
            return;
          }
          prepareGridRound(answeredRound + 1);
        }, 260);
      };
      if (round.correctAudio) playHint(round.correctAudio, advance);
      else advance();
    }

    function startGuide() {
      if (!session) return;
      clearTimeout(transitionTimer);
      clearTimeout(roundTimer);
      clearTimeout(holdTimer);
      stopAudio();
      if (session.template === "memory-photo-sets") {
        session.photoSetIntroActive = Boolean(current.photoSetFlow?.deferSelectionDuringIntro);
        session.phase = "play";
        session.stageIndex = 1;
        session.maxUnlocked = Math.max(session.maxUnlocked, 1);
        session.runState = "active";
        session.saving = false;
        session.collected = false;
        session.packing = false;
        session.rewardPayload = null;
        notify();
        const activeSession = session;
        playHint(guideAudio(), () => {
          if (session !== activeSession || session.phase !== "play") return;
          notify();
        });
        return;
      }
      session.phase = "guide";
      session.stageIndex = 0;
      session.runState = "active";
      session.saving = false;
      session.collected = false;
      session.packing = false;
      session.rewardPayload = null;
      notify();
      playHint(guideAudio(), () => {
        if (!session || session.phase !== "guide") return;
        goPlay(true);
      });
    }

    function resetPlayState() {
      if (!session) return;
      session.payload = null;
      session.collected = false;
      session.packing = false;
      session.rewardPayload = null;
      session.saving = false;
      session.runState = "active";
      session.rewardedThisRun = false;
      session.lastWrong = "";
      session.transitioning = false;
      session.icePicked = [];
      session.orderPicked = [];
      session.orderOptions = shuffle(TIME_OPTIONS);
      session.gridIntro = false;
      session.gridRound = 0;
      session.gridCoins = 0;
      session.gridAnswers = [];
      session.gridOptions = [];
      session.gridSelected = [];
      session.gridWrong = "";
      session.gridCorrect = "";
      session.gridTransitioning = false;
      session.slideAttempt = 0;
      session.slideStatus = "idle";
      session.slideHolding = false;
      session.slidePointerId = null;
    }

    function goPlay(reset) {
      if (!session) return;
      if (session.template === "memory-ticket") {
        startTicketLesson();
        return;
      }
      if (session.template === "memory-pages") {
        startPageFlow();
        return;
      }
      if (session.template === "memory-grid-quiz") {
        startGridQuiz();
        return;
      }
      stopAudio();
      clearTimeout(transitionTimer);
      clearTimeout(roundTimer);
      clearTimeout(holdTimer);
      if (reset) resetPlayState();
      session.phase = "play";
      session.stageIndex = 1;
      session.maxUnlocked = Math.max(session.maxUnlocked, 1);
      if (session.template === "memory-ice") {
        prepareIceRound(0);
        return;
      }
      notify();
      if (session.template === "memory-photo-sets") {
        playHint(photoSetDefinition().audio);
      }
    }

    function showFragment() {
      if (!session || session.maxUnlocked < 2) return;
      stopAudio();
      clearTimeout(transitionTimer);
      clearTimeout(roundTimer);
      clearTimeout(holdTimer);
      session.phase = "fragment";
      session.stageIndex = 2;
      session.transitioning = false;
      notify();
    }

    function navigate(direction) {
      if (!session || session.saving) return;
      if (direction < 0) {
        if (session.stageIndex === 2) {
          stopAudio();
          session.phase = "play";
          session.stageIndex = 1;
          notify();
        }
        else if (session.stageIndex === 1) startGuide();
        return;
      }
      if (session.stageIndex === 0) goPlay(true);
      else if (session.stageIndex === 1 && session.maxUnlocked >= 2) showFragment();
    }

    async function completeAndReveal(payload) {
      if (!session || !current || session.saving || session.runState === "finished") return;
      const activeSession = session;
      const activeCurrent = current;
      session.payload = payload;
      session.saving = true;
      session.runState = "saving";
      notify();
      let result;
      try {
        result = await onComplete({
          ...payload,
          template: "memory-fragment-v1",
          fragmentTheme: session.theme,
          completedAt: payload.completedAt || new Date().toISOString()
        }, current);
      } catch (error) {
        if (session !== activeSession || current !== activeCurrent) return;
        session.saving = false;
        session.runState = "save-error";
        notify();
        onToast(error.message || "没有存好，再点一次");
        return;
      }
      if (session !== activeSession || current !== activeCurrent) return;
      session.rewarded = true;
      session.rewardedThisRun = Boolean(result && result.rewarded);
      session.rewardPayload = result?.reward || fragmentRewards?.payloadFor(current.challenge) || null;
      session.saving = false;
      session.runState = "finished";
      session.maxUnlocked = 2;
      showFragment();
    }

    function retrySave() {
      if (!session || session.runState !== "save-error" || !session.payload) return;
      completeAndReveal(session.payload);
    }

    function collectMemory() {
      if (!session || !current || session.phase !== "fragment" || session.saving || session.collected || session.packing) return;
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

    function choosePhoto(requestedIndex) {
      if (!session || !["memory-photo", "memory-photo-sets"].includes(session.template) || session.phase !== "play") return;
      if (session.template === "memory-photo-sets" && Number.isInteger(requestedIndex)) {
        session.photoSetIndex = Math.max(0, Math.min(session.photoSets.length - 1, requestedIndex));
      }
      photoInput.value = "";
      photoInput.click();
    }

    function handlePhoto(file) {
      if (delegatedController?.handlePhoto) {
        delegatedController.handlePhoto(file);
        return;
      }
      if (!session || session.phase !== "play" || !file) return;
      if (session.template === "memory-photo-sets") {
        handlePhotoSet(file);
        return;
      }
      if (session.template !== "memory-photo") return;
      releasePhoto();
      photoUrl = URL.createObjectURL(file);
      session.photo = {
        name: file.name || "旅行照片.jpg",
        mime: file.type || "image/jpeg",
        size: Number(file.size) || 0,
        capturedAt: new Date().toISOString()
      };
      notify();
      transitionTimer = window.setTimeout(() => {
        if (!session || session.template !== "memory-photo") return;
        completeAndReveal({ type: "photo", ...session.photo });
      }, 650);
    }

    function photoSetDefinition(index = session?.photoSetIndex || 0) {
      const definitions = current?.photoSetFlow?.items || [];
      return definitions[Math.max(0, Math.min(definitions.length - 1, Number(index) || 0))];
    }

    function savePhotoSetDraft() {
      if (!session || !current || session.template !== "memory-photo-sets" || session.rewarded) return;
      try {
        onSaveDraft({
          type: "photo-set-flow",
          challengeId: current.challenge.id,
          contentVersion: PHOTO_SET_DRAFT_VERSION,
          activeSet: session.photoSetIndex,
          sets: session.photoSets.map((item) => ({
            id: item.id,
            status: item.status,
            name: item.name,
            mime: item.mime,
            size: item.size,
            capturedAt: item.capturedAt
          })),
          updatedAt: new Date().toISOString()
        }, current);
      } catch (error) {
        onToast(error.message || "照片进度还没存好");
      }
    }

    function selectPhotoSet(index, play = true) {
      if (!session || session.template !== "memory-photo-sets" || session.phase !== "play") return;
      const nextIndex = Math.max(0, Math.min(session.photoSets.length - 1, Number(index) || 0));
      session.photoSetIntroActive = false;
      session.photoSetIndex = nextIndex;
      notify();
      if (play) playHint(photoSetDefinition(nextIndex).audio);
    }

    async function copyPhotoSetPrompt(index) {
      if (!session || session.template !== "memory-photo-sets" || session.phase !== "play") return;
      const definition = photoSetDefinition(index);
      const prompt = String(definition?.prompt || "").trim();
      if (!prompt) {
        onToast("这张任务暂时没有提示词");
        return;
      }
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(prompt);
        } else {
          const textarea = document.createElement("textarea");
          textarea.value = prompt;
          textarea.setAttribute("readonly", "");
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.select();
          const copied = document.execCommand("copy");
          textarea.remove();
          if (!copied) throw new Error("copy command failed");
        }
        onToast("提示词已复制，去豆包施展魔法吧");
      } catch (_) {
        onToast("复制失败，请再点一次");
      }
    }

    function handlePhotoSet(file) {
      const index = Math.max(0, Math.min(session.photoSets.length - 1, Number(session.photoSetIndex) || 0));
      const previousUrl = photoSetUrls[index];
      if (previousUrl) URL.revokeObjectURL(previousUrl);
      photoSetUrls[index] = URL.createObjectURL(file);
      const definition = photoSetDefinition(index);
      session.photoSets[index] = {
        ...session.photoSets[index],
        ...definition,
        status: "checking",
        name: file.name || "旅行照片.jpg",
        mime: file.type || "image/jpeg",
        size: Number(file.size) || 0,
        capturedAt: new Date().toISOString()
      };
      savePhotoSetDraft();
      notify();
      clearTimeout(transitionTimer);
      transitionTimer = window.setTimeout(() => {
        if (!session || session.template !== "memory-photo-sets" || session.phase !== "play") return;
        session.photoSets[index].status = "ready";
        savePhotoSetDraft();
        const nextIndex = session.photoSets.findIndex((item) => item.status !== "ready");
        if (nextIndex >= 0) {
          session.photoSetIndex = nextIndex;
          session.photoSetIntroActive = Boolean(current.photoSetFlow?.deferSelectionDuringIntro);
          notify();
          return;
        }
        notify();
        completeAndReveal({
          type: "photo-set",
          storyArc: current.photoSetFlow?.title || current.challenge.title,
          completionCopy: current.photoSetFlow?.completionCopy || "",
          medal: current.photoSetFlow?.medal || "",
          verification: "prototype-soft-check",
          sets: session.photoSets.map((item, itemIndex) => ({
            id: item.id,
            name: item.name,
            mime: item.mime,
            size: item.size,
            capturedAt: item.capturedAt,
            source: itemIndex === index ? "camera-or-album" : "camera-or-album"
          })),
          completedAt: new Date().toISOString()
        });
      }, 720);
    }

    function prepareIceRound(roundIndex) {
      if (!session || session.template !== "memory-ice") return;
      clearTimeout(roundTimer);
      clearTimeout(holdTimer);
      session.iceRound = roundIndex;
      session.icePicked = [];
      session.lastWrong = "";
      session.transitioning = false;
      session.slideStatus = "idle";
      session.slideHolding = false;
      session.slidePointerId = null;
      const round = ICE_ROUNDS[roundIndex];
      if (round.kind === "gear") {
        const variant = round.variants[session.attempt % round.variants.length];
        session.gearSequence = [...variant.sequence];
        session.gearOptions = shuffle(round.options);
        session.gearAudio = variant.audio;
      } else if (round.kind === "timing") {
        session.slideAttempt = 0;
        session.slideStatus = "briefing";
      } else {
        session.sequenceOptions = shuffle(round.options);
      }
      notify();
      playCurrentRoundHint();
    }

    function currentRoundAudio() {
      if (!session || session.template !== "memory-ice") return guideAudio();
      const round = ICE_ROUNDS[session.iceRound];
      return round.kind === "gear" ? session.gearAudio : round.audio;
    }

    function playCurrentRoundHint() {
      if (!session || session.phase !== "play" || session.template !== "memory-ice" || session.transitioning) return;
      const round = ICE_ROUNDS[session.iceRound];
      if (round.kind === "timing") {
        clearTimeout(roundTimer);
        clearTimeout(holdTimer);
        session.slideStatus = "briefing";
        session.slideHolding = false;
        session.slidePointerId = null;
        notify();
      }
      playHint(currentRoundAudio(), round.kind === "timing" ? startSlideAttempt : undefined);
    }

    function replayPlayAudio() {
      if (!session || session.phase !== "play" || session.gridTransitioning) return;
      if (session.template === "memory-ticket") playTicketAudio();
      else if (session.template === "memory-pages") playPageAudio();
      else if (session.template === "memory-grid-quiz") {
        if (session.gridIntro) playGridIntroAudio();
        else playGridRoundAudio();
      }
      else if (session.template === "memory-lexicon-hunt") playHint(lexiconConfig()?.audio || "guide");
      else if (session.template === "memory-ice") playCurrentRoundHint();
      else if (session.template === "memory-photo-sets") {
        if (session.photoSetIntroActive) {
          playHint(guideAudio());
        } else playHint(photoSetDefinition().audio);
      }
      else playHint(guideAudio());
    }

    function nudge(optionId) {
      if (!session) return;
      session.lastWrong = optionId;
      notify();
      clearTimeout(roundTimer);
      const activeStage = session.stageIndex;
      roundTimer = window.setTimeout(() => {
        if (!session || session.stageIndex !== activeStage) return;
        session.lastWrong = "";
        notify();
      }, 520);
    }

    function handleIceOption(optionId) {
      if (!session || session.template !== "memory-ice" || session.phase !== "play" || session.transitioning) return;
      const round = ICE_ROUNDS[session.iceRound];
      if (round.kind === "timing") return;
      const expected = round.kind === "gear"
        ? session.gearSequence[session.icePicked.length]
        : round.correct[session.icePicked.length];
      if (optionId !== expected) return nudge(optionId);
      session.icePicked.push(optionId);
      session.lastWrong = "";
      notify();
      const required = round.kind === "gear" ? session.gearSequence.length : round.correct.length;
      if (session.icePicked.length === required) advanceIce();
    }

    function advanceIce() {
      if (!session || session.transitioning) return;
      const roundIndex = session.iceRound;
      session.transitioning = true;
      notify();
      transitionTimer = window.setTimeout(() => {
        if (!session || session.phase !== "play" || session.iceRound !== roundIndex) return;
        session.transitioning = false;
        if (roundIndex >= ICE_ROUNDS.length - 1) {
          completeAndReveal({
            type: "interaction",
            interaction: "ice-three-part",
            correct: true,
            rounds: ICE_ROUNDS.length,
            completedAt: new Date().toISOString()
          });
          return;
        }
        prepareIceRound(roundIndex + 1);
      }, 420);
    }

    function startSlideAttempt() {
      if (!session || session.phase !== "play" || ICE_ROUNDS[session.iceRound]?.kind !== "timing") return;
      clearTimeout(roundTimer);
      clearTimeout(holdTimer);
      session.slideDuration = session.slideAttempt >= 2 ? 3600 : 2900;
      session.slideStatus = "running";
      session.slideStartedAt = performance.now();
      session.slideHolding = false;
      session.slidePointerId = null;
      notify();
      roundTimer = window.setTimeout(() => failSlide("late"), session.slideDuration + 80);
    }

    function failSlide(reason) {
      if (!session || session.phase !== "play" || ICE_ROUNDS[session.iceRound]?.kind !== "timing") return;
      clearTimeout(roundTimer);
      clearTimeout(holdTimer);
      session.slideHolding = false;
      session.slidePointerId = null;
      session.slideStatus = reason;
      session.slideAttempt += 1;
      notify();
      roundTimer = window.setTimeout(startSlideAttempt, 650);
    }

    function handleSlidePointerDown(event) {
      if (!session || session.phase !== "play" || ICE_ROUNDS[session.iceRound]?.kind !== "timing") return;
      const track = event.target.closest("[data-ice-track]");
      if (!track || event.target.closest("button") || session.slideStatus !== "running" || session.slidePointerId !== null) return;
      event.preventDefault();
      try { track.setPointerCapture(event.pointerId); } catch (_) { /* best effort */ }
      session.slidePointerId = event.pointerId;
      const ratio = (performance.now() - session.slideStartedAt) / session.slideDuration;
      const zoneStart = session.slideAttempt >= 2 ? .43 : .49;
      const zoneEnd = session.slideAttempt >= 2 ? .76 : .69;
      if (ratio < zoneStart) return failSlide("early");
      if (ratio > zoneEnd) return failSlide("late");
      clearTimeout(roundTimer);
      if (session.slideAttempt >= 2) {
        session.slidePointerId = null;
        session.slideStatus = "success";
        notify();
        advanceIce();
        return;
      }
      session.slideHolding = true;
      session.slideHoldStartedAt = performance.now();
      session.slideStatus = "holding";
      track.classList.add("is-holding");
      holdTimer = window.setTimeout(() => {
        if (!session || !session.slideHolding || session.slideStatus !== "holding") return;
        session.slideHolding = false;
        session.slidePointerId = null;
        session.slideStatus = "success";
        notify();
        advanceIce();
      }, ICE_ROUNDS[1].holdMs);
    }

    function handleSlidePointerUp(event) {
      if (!session || event.pointerId !== session.slidePointerId || !session.slideHolding || session.slideStatus !== "holding") return;
      event.preventDefault();
      if (performance.now() - session.slideHoldStartedAt < ICE_ROUNDS[1].holdMs) failSlide("short");
    }

    function handleSlidePointerCancel(event) {
      if (!session || event.pointerId !== session.slidePointerId || !session.slideHolding || session.slideStatus !== "holding") return;
      event.preventDefault();
      failSlide("short");
    }

    function handleOrderOption(optionId) {
      if (!session || session.template !== "memory-order" || session.phase !== "play" || session.transitioning) return;
      const expected = TIME_ORDER[session.orderPicked.length];
      if (optionId !== expected) return nudge(optionId);
      session.orderPicked.push(optionId);
      session.lastWrong = "";
      notify();
      if (session.orderPicked.length === TIME_ORDER.length) {
        session.transitioning = true;
        notify();
        transitionTimer = window.setTimeout(() => {
          if (!session || session.template !== "memory-order") return;
          completeAndReveal({
            type: "interaction",
            interaction: "departure-order",
            sequence: [...TIME_ORDER],
            correct: true,
            completedAt: new Date().toISOString()
          });
        }, 480);
      }
    }

    function ticketTargetAccepted(targetId) {
      const required = TICKET_TARGETS[session.ticketStep] || [];
      if (!required.length) return false;
      return required[session.ticketFound.length] === targetId;
    }

    function ticketTargetDone(targetId) {
      return session.ticketFound.includes(targetId);
    }

    function ticketTargetExpected(targetId) {
      if (!session || session.ticketStep >= TICKET_TARGETS.length) return false;
      const required = TICKET_TARGETS[session.ticketStep];
      return required[session.ticketFound.length] === targetId;
    }

    function nudgeTicket(targetId) {
      session.ticketWrong = targetId;
      notify();
      clearTimeout(roundTimer);
      roundTimer = window.setTimeout(() => {
        if (!session || session.template !== "memory-ticket") return;
        session.ticketWrong = "";
        notify();
      }, 520);
    }

    function handleTicketTarget(targetId) {
      if (!session || session.template !== "memory-ticket" || session.phase !== "play" || session.ticketStep >= 4 || session.ticketTransitioning) return;
      if (!ticketTargetAccepted(targetId)) return nudgeTicket(targetId);
      session.ticketFound.push(targetId);
      session.ticketWrong = "";
      notify();
      const required = TICKET_TARGETS[session.ticketStep];
      if (session.ticketFound.length < required.length) return;
      const completedStep = session.ticketStep;
      session.ticketTransitioning = true;
      notify();
      transitionTimer = window.setTimeout(() => {
        if (!session || session.template !== "memory-ticket" || session.ticketStep !== completedStep) return;
        session.ticketTransitioning = false;
        session.ticketFound = [];
        if (!ticketStepCompleted(completedStep)) {
          session.ticketCompletedSteps.push(completedStep);
          session.ticketCompletedSteps.sort((a, b) => a - b);
        }
        session.ticketReady = [0, 1, 2, 3].every(ticketStepCompleted);
        const nextStep = Math.min(4, completedStep + 1);
        session.ticketStep = nextStep;
        rememberTicketStep(nextStep);
        saveTicketDraft();
        notify();
        playTicketAudio();
      }, 520);
    }

    function goToTicketStep(step) {
      if (!session || session.template !== "memory-ticket") return;
      const targetStep = Math.max(0, Math.min(4, Number(step) || 0));
      if (targetStep === session.ticketStep) return;
      clearTimeout(transitionTimer);
      stopAudio();
      session.ticketTransitioning = false;
      session.ticketStep = targetStep;
      session.ticketFound = [];
      session.ticketWrong = "";
      rememberTicketStep(targetStep);
      saveTicketDraft();
      notify();
      playTicketAudio();
    }

    function previousTicketStep() {
      if (!session || session.ticketStep <= 0) return;
      goToTicketStep(session.ticketStep - 1);
    }

    function nextTicketStep() {
      if (!session || session.ticketStep >= 4) return;
      goToTicketStep(session.ticketStep + 1);
    }

    function restartTicketLesson() {
      if (!session || session.template !== "memory-ticket") return;
      session.ticketRehearsal = true;
      startTicketLesson(0);
    }

    function verifyTicketFieldPractice() {
      if (!session || !current || session.template !== "memory-ticket" || session.ticketStep !== 4 || session.rewarded || session.saving) return;
      const ticket = ticketDetails();
      completeAndReveal({
        type: "guardian-confirmation",
        interaction: "ticket-manager-field-practice",
        service: ticket.service,
        carriage: ticket.carriage,
        seats: ticket.seats,
        lesson: {
          ticket: ticketStepCompleted(0),
          board: ticketStepCompleted(1),
          platform: ticketStepCompleted(2),
          seat: ticketStepCompleted(3)
        },
        verifiedAt: new Date().toISOString()
      });
    }

    function renderChrome(body) {
      const stageIndex = session.stageIndex;
      const templateClass = session.template === "memory-photo-sets"
        ? " photo-set-flow"
        : session.template === "memory-grid-quiz"
          ? " grid-quiz-flow"
          : session.template === "memory-lexicon-hunt"
            ? " lexicon-hunt-flow"
            : "";
      const progress = [0, 1, 2].map((index) => `<i class="${index < stageIndex ? "is-done" : index === stageIndex ? "is-current" : ""}" aria-hidden="true"></i>`).join("");
      const nextDisabled = stageIndex === 2 || (stageIndex === 1 && session.maxUnlocked < 2);
      const savingLayer = session.runState === "saving"
        ? '<div class="save-layer is-saving" role="status" aria-label="正在保存"><i aria-hidden="true"></i></div>'
        : session.runState === "save-error"
          ? '<div class="save-layer is-error"><button type="button" data-retry-save aria-label="重新保存"><i aria-hidden="true"></i><b>再试</b></button></div>'
          : "";
      return `<div class="memory-flow memory-theme-${escapeHtml(session.theme)}${templateClass}" data-stage="${stageIndex}"><div class="flow-top"><div class="flow-nav"><button type="button" class="flow-arrow is-prev" data-flow-prev aria-label="上一个环节"${stageIndex === 0 ? " disabled" : ""}><span aria-hidden="true"></span></button><button type="button" class="flow-arrow is-next" data-flow-next aria-label="下一个环节"${nextDisabled ? " disabled" : ""}><span aria-hidden="true"></span></button></div><div class="flow-progress" aria-label="关卡进度">${progress}</div></div><div class="flow-body">${body}</div>${savingLayer}</div>`;
    }

    function audioControl() {
      return '<button type="button" class="audio-control" data-replay-audio aria-label="重播当前语音"><span class="speaker-mark" aria-hidden="true"><i></i><b></b></span></button>';
    }

    function ticketTargetState(targetId) {
      return `${ticketTargetDone(targetId) ? " is-done" : ""}${ticketTargetExpected(targetId) ? " is-next" : ""}${session.ticketWrong === targetId ? " is-wrong" : ""}`;
    }

    function renderTicketChrome(body) {
      const chapterNav = TICKET_NAV_LABELS.map((label, index) => {
        const isDone = index < 4 ? ticketStepCompleted(index) : session.rewarded;
        const isCurrent = index === session.ticketStep;
        return `<button type="button" class="flow-chapter${isDone ? " is-done" : ""}${isCurrent ? " is-current" : ""}" data-ticket-jump="${index}" aria-label="前往${escapeHtml(label)}"${isCurrent ? ' aria-current="step"' : ""}>${escapeHtml(label)}</button>`;
      }).join("");
      return `<div class="memory-flow memory-theme-time ticket-flow" data-ticket-step="${session.ticketStep}"><div class="flow-top"><nav class="flow-chapters" aria-label="车票教学章节">${chapterNav}</nav></div><div class="flow-body">${body}</div></div>`;
    }

    function mediaSourceLink(url, label) {
      return `<a class="ticket-media-source" href="${escapeHtml(url)}" target="_blank" rel="noreferrer noopener" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}">ⓘ</a>`;
    }

    function renderPageChrome(body) {
      const total = pageTotal();
      const navLabels = PAGE_NAV_LABELS[current.challenge.id] || [];
      const chapterNav = Array.from({ length: total }, (_, index) => {
        const isDone = pageStepVisited(index) || (index === total - 1 && session.rewarded);
        const isCurrent = index === session.pageStep;
        const label = navLabels[index] || (index === total - 1 ? "辨认" : pageConfig()?.chapters?.[index]?.mark || `第${index + 1}章`);
        return `<button type="button" class="flow-chapter${isDone ? " is-done" : ""}${isCurrent ? " is-current" : ""}" data-page-jump="${index}" aria-label="前往${escapeHtml(label)}"${isCurrent ? ' aria-current="step"' : ""}>${escapeHtml(label)}</button>`;
      }).join("");
      const savingLayer = session.runState === "saving"
        ? '<div class="save-layer is-saving" role="status" aria-label="正在保存"><i aria-hidden="true"></i></div>'
        : session.runState === "save-error"
          ? '<div class="save-layer is-error"><button type="button" data-retry-save aria-label="重新保存"><i aria-hidden="true"></i><b>再试</b></button></div>'
          : "";
      const quizArt = current.challenge.id === "porcelain-birth" ? ` data-quiz-art="${PORCELAIN_QUIZ_ART}"` : "";
      return `<div class="memory-flow memory-theme-${escapeHtml(session.theme)} page-flow" data-page-flow="${escapeHtml(current.challenge.id)}" data-page-step="${session.pageStep}"${quizArt}><div class="flow-top"><nav class="flow-chapters" aria-label="教学章节">${chapterNav}</nav></div><div class="flow-body">${body}</div>${savingLayer}</div>`;
    }

    function renderPageChapter() {
      const chapter = pageConfig()?.chapters?.[session.pageStep];
      if (!chapter) return "";
      const media = chapter.clip
        ? `<video src="${escapeHtml(chapter.clip)}" poster="${escapeHtml(chapter.image)}" autoplay muted loop playsinline preload="metadata" data-page-media aria-label="${escapeHtml(chapter.label)}"></video>`
        : `<img src="${escapeHtml(chapter.image)}" alt="${escapeHtml(chapter.label)}" data-page-media>`;
      const badge = chapter.badge ? `<span class="page-case-badge" aria-hidden="true">${escapeHtml(chapter.badge)}</span>` : "";
      return `<article class="page-lesson page-chapter page-chapter-${escapeHtml(chapter.id)}"><figure class="page-media">${media}${badge}<figcaption>${escapeHtml(chapter.label)}</figcaption><span class="page-media-fallback" aria-label="素材未加载，可以听语音继续"><i aria-hidden="true"></i></span></figure><div class="page-audio-dock">${audioControl()}<div class="audio-progress" aria-label="语音播放进度"><i></i></div></div></article>`;
    }

    function renderPageQuiz() {
      const config = pageConfig();
      const question = currentPageQuestion();
      if (!config || !question) return "";
      const choices = question.choices.map((choiceId) => {
        const chapter = config.chapters.find((item) => item.id === choiceId)
          || config.choiceAssets?.find((item) => item.id === choiceId);
        if (!chapter) return "";
        const isCorrect = session.pageCorrect.includes(choiceId);
        const state = `${session.pageWrong === choiceId ? " is-wrong" : ""}${isCorrect ? " is-correct" : ""}`;
        const quizImage = current.challenge.id === "porcelain-birth"
          ? PORCELAIN_QUIZ_ART_PACKS[PORCELAIN_QUIZ_ART]?.[choiceId] || chapter.image
          : chapter.image;
        return `<button type="button" class="page-choice${state}" data-page-choice="${escapeHtml(choiceId)}" aria-label="${escapeHtml(chapter.label)}"${session.pageTransitioning || isCorrect ? " disabled" : ""}><img src="${escapeHtml(quizImage)}" alt=""></button>`;
      }).join("");
      return `<article class="page-lesson page-quiz" aria-label="听完题目后点击一张图片"><div class="page-quiz-head">${audioControl()}</div><div class="page-choices">${choices}</div></article>`;
    }

    function renderPagePlay() {
      const body = pageIsQuiz() ? renderPageQuiz() : renderPageChapter();
      stage.innerHTML = renderPageChrome(body);
      stage.querySelectorAll("video[data-page-media]").forEach((video) => video.play().catch(() => {}));
    }

    function renderTicketCardStep() {
      const ticket = ticketDetails();
      const seats = ticket.seats.join(" · ");
      return `<div class="ticket-lesson ticket-card-lesson"><div class="ticket-phone"><div class="ticket-app-head"><span aria-hidden="true"><i></i></span><strong>我们的票</strong><small>${escapeHtml(ticket.dateLabel)}</small></div><div class="ticket-order-card"><button type="button" class="ticket-train-number${ticketTargetState("train")}" data-ticket-target="train" aria-label="找到车次 ${escapeHtml(ticket.service)}"><small>车次</small><b>${escapeHtml(ticket.service)}</b><em>${escapeHtml(ticket.departure)}</em></button><div class="ticket-date"><small>日期</small><b>${escapeHtml(ticket.dateLabel)}</b></div><div class="ticket-route"><span><b>${escapeHtml(ticket.origin)}</b><small>${escapeHtml(ticket.departure)}</small></span><i aria-hidden="true"></i><span><b>${escapeHtml(ticket.destination)}</b><small>${escapeHtml(ticket.arrival)}</small></span></div><button type="button" class="ticket-seat-line${ticketTargetState("seat")}" data-ticket-target="seat" aria-label="找到 ${escapeHtml(ticket.carriage)}车 ${escapeHtml(seats)}"><span><small>车厢</small><b>${escapeHtml(ticket.carriage)}车</b></span><span><small>座位</small><b>${escapeHtml(seats)}</b></span></button></div></div><div class="ticket-audio-dock">${audioControl()}</div></div>`;
    }

    function renderBoardStep() {
      return `<div class="ticket-lesson ticket-real-lesson board-lesson"><figure class="ticket-real-media station-screen-media"><img src="${escapeHtml(TICKET_MEDIA.stationScreen)}" alt="真实车站大屏，显示车次、终到站、开点和按车厢划分的检票口" data-ticket-media><button type="button" class="ticket-image-hotspot hotspot-train${ticketTargetState("train-row")}" data-ticket-target="train-row" aria-label="先找到车次这一列"></button><button type="button" class="ticket-image-hotspot hotspot-gate${ticketTargetState("gate-cell")}" data-ticket-target="gate-cell" aria-label="再找到同一行的检票口"></button><span class="ticket-media-fallback" aria-label="图片未加载，可以听语音继续"><i aria-hidden="true"></i></span>${mediaSourceLink(TICKET_MEDIA.cctvBoardSource, "央视真实车站大屏教程来源")}<figcaption><b>车站大屏</b><small>先车次，再入口</small></figcaption></figure><div class="ticket-audio-dock">${audioControl()}</div></div>`;
    }

    function renderPlatformStep() {
      const ticket = ticketDetails();
      return `<div class="ticket-lesson ticket-real-lesson platform-lesson"><figure class="ticket-real-media platform-marker-media"><img src="${escapeHtml(TICKET_MEDIA.platformMarker)}" alt="真实站台地标，显示16车方向和箭头" data-ticket-media><button type="button" class="ticket-image-hotspot hotspot-carriage${ticketTargetState("platform-carriage")}" data-ticket-target="platform-carriage" aria-label="找到 ${escapeHtml(ticket.carriage)}车"></button><button type="button" class="ticket-image-hotspot hotspot-arrow${ticketTargetState("platform-arrow")}" data-ticket-target="platform-arrow" aria-label="沿箭头方向走"></button><span class="ticket-media-fallback" aria-label="图片未加载，可以听语音继续"><i aria-hidden="true"></i></span>${mediaSourceLink(TICKET_MEDIA.cctvSource, "央视真实站台教程来源")}<figcaption><b>先找 ${escapeHtml(ticket.carriage)}车</b><small>再看箭头</small></figcaption></figure><div class="ticket-audio-dock">${audioControl()}</div></div>`;
    }

    function renderSeatStep() {
      const ticket = ticketDetails();
      const rowNumber = ticket.seats[0].replace(/\D/g, "") || "11";
      return `<div class="ticket-lesson ticket-real-lesson seat-lesson"><figure class="ticket-real-media seat-photo-media"><img src="${escapeHtml(TICKET_MEDIA.seatPhoto)}" alt="复兴号二等座真实车厢，左侧两座、右侧三座" data-ticket-media><div class="ticket-seat-overlay"><button type="button" class="ticket-row-target${ticketTargetState("row")}" data-ticket-target="row" aria-label="先找到 ${escapeHtml(rowNumber)}排"><small>排</small><b>${escapeHtml(rowNumber)}</b></button><div class="ticket-seat-layout"><span class="seat-pair"><i>D</i><i>F</i></span><em aria-hidden="true"></em><button type="button" class="seat-trio${ticketTargetState("seat-group")}" data-ticket-target="seat-group" aria-label="再找到 A B C 三个座位"><i>A</i><i>B</i><i>C</i></button></div></div><span class="ticket-media-fallback" aria-label="图片未加载，可以听语音继续"><i aria-hidden="true"></i></span>${mediaSourceLink(TICKET_MEDIA.seatSource, "二等座实拍图片来源与许可")}<figcaption><b>二等座 3 + 2</b><small>A B C 在三座一边</small></figcaption></figure><div class="ticket-audio-dock">${audioControl()}</div></div>`;
    }

    function renderTicketPracticeStep() {
      const ticket = ticketDetails();
      const earned = session.rewarded
        ? '<div class="ticket-earned" aria-label="已获得旅途记忆碎片"><span aria-hidden="true"><i></i></span><b>旅途碎片</b></div>'
        : '<button type="button" class="guardian-confirm" data-ticket-verify><span class="guardian-mark" aria-hidden="true"><i></i><b></b></span><strong>家长确认</strong><small>到座位后</small></button>';
      return `<div class="ticket-lesson practice-lesson"><div class="ticket-practice-photo" style="--practice-photo:url('${escapeHtml(TICKET_MEDIA.seatPhoto)}')"><span aria-hidden="true"></span><b>${escapeHtml(ticket.service)}</b><em>${escapeHtml(ticket.carriage)}车</em></div><div class="practice-ticket"><span><small>车次</small><b>${escapeHtml(ticket.service)}</b></span><span><small>车厢</small><b>${escapeHtml(ticket.carriage)}车</b></span><span><small>座位</small><b>${escapeHtml(ticket.seats.join(" / "))}</b></span></div><div class="practice-actions"><button type="button" class="ticket-rehearse" data-ticket-restart aria-label="再练一次" title="再练一次"><span aria-hidden="true"></span></button>${earned}</div><p>现场信息以当天大屏、广播和工作人员为准</p><div class="ticket-audio-dock">${audioControl()}</div></div>`;
    }

    function mountTicketClip({ src, poster, source, label, duration }) {
      const lesson = stage.querySelector(".ticket-real-lesson");
      const media = lesson?.querySelector(".ticket-real-media");
      if (!lesson || !media) return;
      lesson.classList.add("has-hyperframe");

      const frame = document.createElement("div");
      frame.className = "ticket-hyperframe";

      const video = document.createElement("video");
      video.src = src;
      video.poster = poster;
      video.preload = "metadata";
      video.autoplay = true;
      video.muted = true;
      video.playsInline = true;
      video.dataset.ticketClip = "";
      video.setAttribute("aria-label", label);

      const state = document.createElement("span");
      state.className = "ticket-clip-state";
      state.setAttribute("aria-hidden", "true");
      state.innerHTML = `<i></i><b>${escapeHtml(duration)}</b>`;

      const sourceLink = document.createElement("a");
      sourceLink.className = "ticket-media-source ticket-clip-source";
      sourceLink.href = source;
      sourceLink.target = "_blank";
      sourceLink.rel = "noreferrer noopener";
      sourceLink.setAttribute("aria-label", `${label}来源`);
      sourceLink.title = `${label}来源`;
      sourceLink.textContent = "↗";

      frame.append(video, state, sourceLink);
      lesson.insertBefore(frame, media);
      video.play().catch(() => {});
    }

    function renderTicketPlay() {
      const body = session.ticketStep === 0
        ? renderTicketCardStep()
        : session.ticketStep === 1
          ? renderBoardStep()
          : session.ticketStep === 2
            ? renderPlatformStep()
            : session.ticketStep === 3
              ? renderSeatStep()
              : renderTicketPracticeStep();
      stage.innerHTML = renderTicketChrome(body);
      if (session.ticketStep === 1) {
        mountTicketClip({
          src: TICKET_MEDIA.boardClip,
          poster: TICKET_MEDIA.stationScreen,
          source: TICKET_MEDIA.cctvBoardSource,
          label: "央视实拍：车站大屏按车次找检票口",
          duration: "15s"
        });
      } else if (session.ticketStep === 2) {
        mountTicketClip({
          src: TICKET_MEDIA.platformClip,
          poster: TICKET_MEDIA.platformMarker,
          source: TICKET_MEDIA.cctvSource,
          label: "央视实拍：看颜色地标和车厢方向",
          duration: "18s"
        });
      } else if (session.ticketStep === 3) {
        mountTicketClip({
          src: TICKET_MEDIA.seatClip,
          poster: TICKET_MEDIA.seatPhoto,
          source: TICKET_MEDIA.cctvSeatSource,
          label: "央视实拍：二等座 ABC 和 DF",
          duration: "10s"
        });
      }
    }

    function renderGuide() {
      const body = `<div class="guide-panel"><div class="guide-scene"><div class="guide-halo" aria-hidden="true"></div><div class="guide-landmark" aria-hidden="true"></div><div class="voice-orbit" aria-hidden="true"><i></i><i></i><i></i><i></i></div></div><div class="guide-audio">${audioControl()}<div class="audio-progress" aria-label="语音播放进度"><i></i></div></div></div>`;
      stage.innerHTML = renderChrome(body);
    }

    function renderPhotoPlay() {
      const preview = photoUrl
        ? `<img class="captured-photo" src="${escapeHtml(photoUrl)}" alt="刚拍下的动物早餐">`
        : '<div class="photo-scene" aria-hidden="true"><div class="guide-landmark"></div><i></i><i></i><i></i><i></i></div>';
      const body = `<div class="photo-play">${preview}<button type="button" class="camera-shutter" data-photo-capture aria-label="拍下动物早餐"><span aria-hidden="true"><i></i></span></button></div>`;
      stage.innerHTML = renderChrome(body);
    }

    function renderPhotoSetPlay() {
      const flow = current.photoSetFlow;
      const activeIndex = session.photoSetIntroActive
        ? -1
        : Math.max(0, Math.min(session.photoSets.length - 1, Number(session.photoSetIndex) || 0));
      const total = session.photoSets.length;
      const creative = flow.layout === "creative-two-up";
      const readyCount = session.photoSets.filter((item) => item.status === "ready").length;
      const tiles = session.photoSets.map((item, index) => {
        const checking = item.status === "checking";
        const ready = item.status === "ready";
        const selected = index === activeIndex;
        const state = `${selected ? " is-selected" : ""}${ready ? " is-ready" : checking ? " is-checking" : ""}`;
        const guideImages = Array.isArray(item.guideImages) ? item.guideImages.filter(Boolean) : [];
        const guide = guideImages.length
          ? `<span class="photo-set-tile-guide-pair" aria-hidden="true">${guideImages.map((source) => `<img src="${escapeHtml(source)}" alt="">`).join("")}</span>`
          : `<img class="photo-set-tile-guide" src="${escapeHtml(item.guideImage)}" alt="" aria-hidden="true">`;
        const image = photoSetUrls[index]
          ? `<img class="photo-set-tile-image" src="${escapeHtml(photoSetUrls[index])}" alt="${escapeHtml(item.title)}照片预览">`
          : guide;
        const selectLabel = `${item.title}，${selected ? "已选中" : "选择后听任务"}${ready ? "，已有照片" : ""}`;
        const status = checking ? '<i class="photo-set-tile-state" aria-hidden="true">···</i>' : ready ? '<i class="photo-set-tile-state" aria-hidden="true">◆</i>' : "";
        const upload = selected
          ? `<button type="button" class="photo-set-upload" data-photo-set-upload="${index}" aria-label="${ready ? "重拍或重选" : "上传"}${escapeHtml(item.title)}"${checking ? " disabled" : ""}><span aria-hidden="true">${checking ? "···" : "+"}</span></button>`
          : "";
        const copyPrompt = item.prompt
          ? `<button type="button" class="photo-set-copy-prompt" data-photo-set-copy-prompt="${index}" aria-label="复制${escapeHtml(item.title)}的参考提示词">复制提示词</button>`
          : "";
        return `<article class="photo-set-tile photo-set-${escapeHtml(item.id)}${state}"><button type="button" class="photo-set-select" data-photo-set="${index}" aria-label="${escapeHtml(selectLabel)}" aria-pressed="${selected ? "true" : "false"}"${checking ? " disabled" : ""}>${image}<span class="photo-set-tile-shade" aria-hidden="true"></span><span class="photo-set-tile-copy"><b>${escapeHtml(item.title)}</b><small>${escapeHtml(item.brief)}</small></span>${status}</button>${copyPrompt}${upload}</article>`;
      }).join("");
      const itemLabel = flow.itemLabel || "照片";
      const helperText = flow.helperText || `${total}格可以分开完成，离开后再回来继续`;
      const audioButton = flow.audioEnabled === false
        ? ""
        : '<button type="button" class="photo-set-audio" data-replay-audio aria-label="重听当前拍照任务"><span aria-hidden="true">▶</span></button>';
      const body = `<div class="photo-set-play${creative ? " is-creative" : ""}">
        <header class="photo-set-head${flow.audioEnabled === false ? " is-text-only" : ""}"><div><small>${escapeHtml(flow.eyebrow)}</small><strong>${escapeHtml(flow.title)}</strong></div>${audioButton}<span class="photo-set-count">${readyCount}/${session.photoSets.length}</span></header>
        <section class="photo-set-grid${total === 2 ? " is-two-up" : ""}" aria-label="${total}组${escapeHtml(itemLabel)}任务" aria-live="polite">${tiles}</section>
        <small class="photo-set-soft-check">${escapeHtml(helperText)}</small>
      </div>`;
      stage.innerHTML = renderChrome(body);
    }

    function renderGearRound(roundMeter) {
      const filled = session.gearSequence.map((id, index) => `<span class="equipment-slot${index < session.icePicked.length ? " is-filled" : ""}">${index < session.icePicked.length ? art(id, "is-small") : ""}</span>`).join("");
      const optionsHtml = session.gearOptions.map((id) => {
        const picked = session.icePicked.includes(id);
        const wrong = session.lastWrong === id;
        return `<button type="button" class="object-option${picked ? " is-picked" : ""}${wrong ? " is-wrong" : ""}" data-ice-option="${id}" aria-label="${escapeHtml(LABELS[id])}"${picked ? " disabled" : ""}>${art(id)}</button>`;
      }).join("");
      return `<div class="ice-play">${roundMeter}<div class="gear-scene-v2"><div class="winter-child" aria-hidden="true"><i></i><b></b><em></em></div><div class="equipment-slots">${filled}</div></div><div class="object-grid gear-grid-v2">${optionsHtml}</div></div>`;
    }

    function renderTimingRound(roundMeter) {
      const assisted = session.slideAttempt >= 2 ? " is-assisted" : "";
      return `<div class="ice-play">${roundMeter}<div class="ice-track-v2 is-${session.slideStatus}${assisted}" data-ice-track style="--slide-duration:${session.slideDuration}ms"><i class="ice-stop-zone-v2" aria-hidden="true"></i><span class="skater-figure" aria-hidden="true"><i></i><b></b><em></em></span><span class="snow-bank-v2" aria-hidden="true"></span><span class="press-ripple" aria-hidden="true"></span></div><div class="hold-meter-v2" aria-hidden="true"><i></i></div></div>`;
    }

    function renderSequenceRound(roundMeter) {
      const round = ICE_ROUNDS[2];
      const routeSlots = round.correct.map((id, index) => `<span class="sequence-slot${index < session.icePicked.length ? " is-filled" : ""}">${index < session.icePicked.length ? art(id, "is-small") : ""}</span>`).join("");
      const optionsHtml = session.sequenceOptions.map((id) => {
        const picked = session.icePicked.includes(id);
        const wrong = session.lastWrong === id;
        return `<button type="button" class="object-option${picked ? " is-picked" : ""}${wrong ? " is-wrong" : ""}" data-ice-option="${id}" aria-label="${escapeHtml(LABELS[id])}"${picked ? " disabled" : ""}>${art(id)}</button>`;
      }).join("");
      return `<div class="ice-play">${roundMeter}<div class="warm-route-v2" aria-hidden="true"><span class="cold-child"><i></i><b></b></span><i class="route-line"></i>${routeSlots}<i class="route-line"></i><span class="warm-cabin"><i></i><b></b></span></div><div class="object-grid situation-grid-v2">${optionsHtml}</div></div>`;
    }

    function renderIcePlay() {
      const meter = ICE_ROUNDS.map((_, index) => `<i class="${index < session.iceRound ? "is-done" : index === session.iceRound ? "is-current" : ""}" aria-hidden="true"></i>`).join("");
      const roundMeter = `<div class="round-tools"><div class="round-meter" aria-label="互动进度">${meter}</div>${audioControl()}</div>`;
      const round = ICE_ROUNDS[session.iceRound];
      const body = round.kind === "gear"
        ? renderGearRound(roundMeter)
        : round.kind === "timing"
          ? renderTimingRound(roundMeter)
          : renderSequenceRound(roundMeter);
      stage.innerHTML = renderChrome(body);
    }

    function renderOrderPlay() {
      const slots = TIME_ORDER.map((id, index) => `<span class="order-slot${index < session.orderPicked.length ? " is-filled" : ""}">${index < session.orderPicked.length ? art(id, "is-small") : ""}</span>`).join("");
      const optionsHtml = session.orderOptions.map((id) => {
        const picked = session.orderPicked.includes(id);
        const wrong = session.lastWrong === id;
        return `<button type="button" class="object-option${picked ? " is-picked" : ""}${wrong ? " is-wrong" : ""}" data-order-option="${id}" aria-label="${escapeHtml(LABELS[id])}"${picked ? " disabled" : ""}>${art(id)}</button>`;
      }).join("");
      const body = `<div class="order-play"><div class="round-tools"><div class="order-clock" aria-hidden="true"><i></i><b></b></div>${audioControl()}</div><div class="order-route">${slots}</div><div class="object-grid order-grid">${optionsHtml}</div></div>`;
      stage.innerHTML = renderChrome(body);
    }

    function renderGridIntro() {
      const intro = gridConfig()?.intro;
      if (!intro) return prepareGridRound(0);
      const body = `<article class="grid-quiz-intro">
        <figure class="grid-quiz-intro-art"><img src="${escapeHtml(intro.image)}" alt="${escapeHtml(intro.alt || "可乐、二宝、妈妈和随行长辈一起准备任务")}"></figure>
        <div class="grid-quiz-intro-copy"><small>${escapeHtml(intro.eyebrow)}</small><h2>${escapeHtml(intro.title)}</h2><p>${escapeHtml(intro.body)}</p></div>
        <div class="grid-quiz-intro-actions">${audioControl()}<button type="button" class="grid-quiz-start" data-grid-start><span aria-hidden="true"></span><b>开始选择</b></button></div>
      </article>`;
      stage.innerHTML = renderChrome(body);
    }

    function renderGridQuiz() {
      const config = gridConfig();
      if (session.gridIntro) return renderGridIntro();
      const round = currentGridRound();
      if (!config || !round) return;
      const roundDots = config.rounds.map((_, index) => `<i class="${index < session.gridRound ? "is-done" : index === session.gridRound ? "is-current" : ""}" aria-hidden="true"></i>`).join("");
      const coins = Array.from({ length: config.rounds.length }, (_, index) => `<span class="grid-quiz-coin${index < session.gridCoins ? " is-earned" : ""}" aria-hidden="true"><i></i></span>`).join("");
      const selectedValue = round.multi
        ? round.options.filter((option) => session.gridSelected.includes(option.id)).reduce((total, option) => total + (Number(option.value) || 0), 0)
        : 0;
      const cue = round.multi
        ? round.hideTarget
          ? `${round.cue || "自己判断"} · ${round.progressVerb || "已选"}${selectedValue}${round.countUnit || "个"}`
          : `${round.cue || "选择全部对象"} · ${round.progressVerb || "已选"}${selectedValue}/${Number(round.targetValue) || 0}${round.countUnit || "份"}`
        : round.cue || "听清题目";
      const optionsHtml = session.gridOptions.map((option, index) => {
        const selected = round.multi && session.gridSelected.includes(option.id);
        const state = session.gridWrong === option.id
          ? " is-wrong"
          : session.gridCorrect === option.id || (session.gridCorrect === "__multi__" && selected)
            ? " is-correct"
            : selected ? " is-selected" : "";
        const disabled = session.gridTransitioning || selected ? " disabled" : "";
        const pressed = round.multi ? ` aria-pressed="${selected ? "true" : "false"}"` : "";
        const imageLabel = option.imageLabel ? `<em class="grid-quiz-image-label">${escapeHtml(option.imageLabel)}</em>` : "";
        return `<button type="button" class="grid-quiz-option${state}" data-grid-choice="${escapeHtml(option.id)}" aria-label="${escapeHtml(option.label)}"${pressed}${disabled}><span class="grid-quiz-image"><img src="${escapeHtml(option.image)}" alt="">${imageLabel}</span><span class="grid-quiz-mark" aria-hidden="true">${String.fromCharCode(65 + index)}</span><b class="grid-quiz-caption">${escapeHtml(option.caption || option.label)}</b></button>`;
      }).join("");
      const body = `<div class="grid-quiz-play">
        <header class="grid-quiz-head">
          <div class="grid-quiz-rounds" aria-label="第${session.gridRound + 1}题，共${config.rounds.length}题">${roundDots}</div>
          <div class="grid-quiz-reward" aria-label="已获得${session.gridCoins}枚${escapeHtml(config.rewardLabel)}">${coins}</div>
          ${audioControl()}
        </header>
        <div class="grid-quiz-question"><small>${escapeHtml(cue)}</small><h2>${escapeHtml(round.title || "选一张图")}</h2></div>
        <div class="grid-quiz-options" aria-live="polite">${optionsHtml}</div>
        <div class="grid-quiz-feedback${session.gridCorrect ? " is-correct" : session.gridWrong ? " is-wrong" : ""}" aria-hidden="true"><i></i></div>
      </div>`;
      stage.innerHTML = renderChrome(body);
    }

    function renderLexiconHunt() {
      const config = lexiconConfig();
      if (!config) return;
      const allChecked = session.huntChecks.every(Boolean);
      const checkedCount = session.huntChecks.filter(Boolean).length;
      const cards = config.tasks.map((task, index) => {
        const checked = Boolean(session.huntChecks[index]);
        return `<label class="lexicon-word-card${checked ? " is-checked" : ""}" style="--hunt-index:${index}"><input type="checkbox" data-hunt-check="${index}" aria-label="完成任务：${escapeHtml(task.verify)}"${checked ? " checked" : ""}><div class="lexicon-word" aria-hidden="true">${escapeHtml(task.word)}</div><div class="lexicon-task-copy"><span>任务 ${index + 1}</span><p>${escapeHtml(task.description)}</p></div><span class="lexicon-card-check" aria-hidden="true"><i></i></span></label>`;
      }).join("");
      const confirmLayer = session.huntConfirmOpen
        ? `<div class="lexicon-guardian-layer" role="presentation"><section class="lexicon-guardian-card${session.huntNameWrong ? " is-wrong" : ""}" role="dialog" aria-modal="true" aria-labelledby="lexiconGuardianTitle"><button type="button" class="lexicon-guardian-close" data-hunt-close-confirm aria-label="关闭妈妈确认">×</button><span class="lexicon-guardian-mark" aria-hidden="true">✓</span><small>妈妈确认</small><h3 id="lexiconGuardianTitle">补上名字里的一个字</h3><div class="lexicon-name-boxes" aria-label="妈妈姓名"><span>${LEXICON_GUARDIAN.first}</span><input type="text" inputmode="text" maxlength="1" autocomplete="off" data-hunt-name aria-label="填写妈妈名字中间的字" value="${escapeHtml(session.huntGuardianName)}"><span>${LEXICON_GUARDIAN.last}</span></div><p class="lexicon-name-hint" aria-live="polite">${session.huntNameWrong ? "这个字不对，再想想" : "只需要填写中间一格"}</p><button type="button" class="lexicon-submit" data-hunt-submit${session.huntGuardianName ? "" : " disabled"}>确认提交</button></section></div>`
        : "";
      const body = `<div class="lexicon-hunt lexicon-${escapeHtml(current.challenge.id)}">
        <header class="lexicon-hunt-head"><div><small>${escapeHtml(config.eyebrow)}</small><h2>${escapeHtml(config.title)}</h2></div><span class="lexicon-count" aria-label="已完成${checkedCount}项，共3项"><b>${checkedCount}</b>/3</span>${audioControl()}</header>
        <p class="lexicon-hunt-lead">${escapeHtml(config.body)}</p>
        <div class="lexicon-word-list">${cards}</div>
        <div class="lexicon-hunt-foot"><div class="lexicon-progress-track" aria-hidden="true"><i style="--hunt-progress:${checkedCount / 3}"></i></div><button type="button" class="lexicon-confirm-start" data-hunt-open-confirm${allChecked ? "" : " disabled"}>${allChecked ? "妈妈确认" : "完成三项后提交"}</button></div>
        ${confirmLayer}
      </div>`;
      stage.innerHTML = renderChrome(body);
    }

    function renderSimplePlay() {
      if (fragmentRewards) {
        stage.innerHTML = fragmentRewards.renderStart(current.challenge);
        return;
      }
      const body = `<div class="simple-memory-play"><button type="button" class="simple-memory-button" data-simple-complete aria-label="完成这个旅行互动"><span class="compass-art" aria-hidden="true"><i></i><b></b></span></button>${audioControl()}</div>`;
      stage.innerHTML = renderChrome(body);
    }

    function renderFragment() {
      if (fragmentRewards) {
        stage.innerHTML = fragmentRewards.renderAward(current.challenge, {
          collected: session.collected,
          packing: session.packing,
          rewardedThisRun: session.rewardedThisRun,
          completionCopy: current.photoSetFlow?.completionCopy || current.lexiconHunt?.rewardCopy || ""
        });
        return;
      }
      const buttonState = session.collected ? "is-packed" : "";
      const body = `<div class="fragment-stage${session.collected ? " is-packed" : ""}${session.rewardedThisRun ? " is-new" : ""}"><div class="fragment-aura" aria-hidden="true"><i></i><i></i><i></i></div><div class="memory-fragment fragment-${escapeHtml(session.theme)}" aria-label="${escapeHtml(current.challenge.title)}记忆碎片"><span class="fragment-shine" aria-hidden="true"></span><span class="fragment-symbol" aria-hidden="true"><i></i><b></b><em></em></span></div><button type="button" class="pack-button ${buttonState}" data-collect-fragment${session.collected ? " disabled" : ""}><span class="bag-mark" aria-hidden="true"><i></i></span><b>收入行囊</b></button></div>`;
      stage.innerHTML = renderChrome(body);
    }

    function render() {
      if (!stage || !session) return;
      const visible = session.phase !== "listen";
      stage.hidden = !visible;
      if (!visible) {
        stage.replaceChildren();
        return;
      }
      stage.dataset.template = session.template;
      stage.dataset.phase = session.phase;
      if (session.phase === "guide") renderGuide();
      else if (session.phase === "fragment") renderFragment();
      else if (session.template === "memory-ticket") renderTicketPlay();
      else if (session.template === "memory-pages") renderPagePlay();
      else if (session.template === "memory-photo-sets") renderPhotoSetPlay();
      else if (session.template === "memory-photo") renderPhotoPlay();
      else if (session.template === "memory-ice") renderIcePlay();
      else if (session.template === "memory-order") renderOrderPlay();
      else if (session.template === "memory-grid-quiz") renderGridQuiz();
      else if (session.template === "memory-lexicon-hunt") renderLexiconHunt();
      else renderSimplePlay();
    }

    function handleFlowPointerDown(event) {
      if (!session || session.phase !== "play" || (session.template !== "memory-pages" && session.template !== "memory-ticket")) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      const flow = event.target.closest(".page-flow, .ticket-flow");
      if (!flow) return;
      flowSwipe = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        lastX: event.clientX,
        lastY: event.clientY,
        startedAt: performance.now(),
        body: flow,
        captured: false
      };
    }

    function handleFlowPointerMove(event) {
      if (!flowSwipe || event.pointerId !== flowSwipe.pointerId) return;
      flowSwipe.lastX = event.clientX;
      flowSwipe.lastY = event.clientY;
      const dx = event.clientX - flowSwipe.startX;
      const dy = event.clientY - flowSwipe.startY;
      if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        if (!flowSwipe.captured) {
          flowSwipe.captured = true;
          try { flowSwipe.body.setPointerCapture(event.pointerId); } catch (_) { /* best effort */ }
        }
        event.preventDefault();
      }
    }

    function finishFlowSwipe(event, cancelled) {
      if (!flowSwipe || event.pointerId !== flowSwipe.pointerId) return;
      const swipe = flowSwipe;
      flowSwipe = null;
      if (cancelled || !session) return;
      const dx = (Number.isFinite(event.clientX) ? event.clientX : swipe.lastX) - swipe.startX;
      const dy = (Number.isFinite(event.clientY) ? event.clientY : swipe.lastY) - swipe.startY;
      const elapsed = performance.now() - swipe.startedAt;
      if (Math.abs(dx) < 48 || Math.abs(dx) <= Math.abs(dy) * 1.2 || elapsed > 900) return;
      event.preventDefault();
      suppressFlowClickUntil = performance.now() + 360;
      const goNext = dx < 0;
      if (session.template === "memory-pages") {
        if ((goNext && session.pageStep >= pageTotal() - 1) || (!goNext && session.pageStep <= 0)) return;
        if (goNext) nextPageStep();
        else previousPageStep();
      } else {
        if ((goNext && session.ticketStep >= 4) || (!goNext && session.ticketStep <= 0)) return;
        if (goNext) nextTicketStep();
        else previousTicketStep();
      }
      stage.querySelector(".page-flow, .ticket-flow")?.classList.add(goNext ? "is-swipe-next" : "is-swipe-prev");
    }

    function handleStageClick(event) {
      if (!session) return;
      if (performance.now() < suppressFlowClickUntil) {
        event.preventDefault();
        return;
      }
      const pageJump = event.target.closest("[data-page-jump]");
      if (pageJump) return goToPageStep(Number(pageJump.dataset.pageJump));
      const ticketJump = event.target.closest("[data-ticket-jump]");
      if (ticketJump) return goToTicketStep(Number(ticketJump.dataset.ticketJump));
      if (event.target.closest("[data-page-prev]")) return previousPageStep();
      if (event.target.closest("[data-page-next]")) return nextPageStep();
      const pageChoice = event.target.closest("[data-page-choice]");
      if (pageChoice) return handlePageChoice(pageChoice.dataset.pageChoice);
      if (event.target.closest("[data-ticket-prev]")) return previousTicketStep();
      if (event.target.closest("[data-ticket-next]")) return nextTicketStep();
      if (event.target.closest("[data-ticket-restart]")) return restartTicketLesson();
      if (event.target.closest("[data-ticket-verify]")) return verifyTicketFieldPractice();
      const ticketClip = event.target.closest("[data-ticket-clip]");
      if (ticketClip) {
        if (ticketClip.ended || ticketClip.currentTime >= ticketClip.duration - 0.15) ticketClip.currentTime = 0;
        if (ticketClip.paused) ticketClip.play().catch(() => {});
        else ticketClip.pause();
        return;
      }
      const ticketTarget = event.target.closest("[data-ticket-target]");
      if (ticketTarget) return handleTicketTarget(ticketTarget.dataset.ticketTarget);
      if (event.target.closest("[data-flow-prev]")) return navigate(-1);
      if (event.target.closest("[data-flow-next]")) return navigate(1);
      if (event.target.closest("[data-retry-save]")) return retrySave();
      if (event.target.closest("[data-replay-audio]")) {
        if (session.phase === "guide") return startGuide();
        return replayPlayAudio();
      }
      const photoSetCopyPrompt = event.target.closest("[data-photo-set-copy-prompt]");
      if (photoSetCopyPrompt) return copyPhotoSetPrompt(Number(photoSetCopyPrompt.dataset.photoSetCopyPrompt));
      const photoSetUpload = event.target.closest("[data-photo-set-upload]");
      if (photoSetUpload) return choosePhoto(Number(photoSetUpload.dataset.photoSetUpload));
      const photoSetTab = event.target.closest("[data-photo-set]");
      if (photoSetTab) return selectPhotoSet(Number(photoSetTab.dataset.photoSet));
      if (event.target.closest("[data-photo-set-capture]")) return choosePhoto();
      if (event.target.closest("[data-photo-capture]")) return choosePhoto();
      if (event.target.closest("[data-collect-fragment]")) return collectMemory();
      const iceOption = event.target.closest("[data-ice-option]");
      if (iceOption) return handleIceOption(iceOption.dataset.iceOption);
      const orderOption = event.target.closest("[data-order-option]");
      if (orderOption) return handleOrderOption(orderOption.dataset.orderOption);
      if (event.target.closest("[data-grid-start]")) return prepareGridRound(0);
      const gridChoice = event.target.closest("[data-grid-choice]");
      if (gridChoice) return handleGridChoice(gridChoice.dataset.gridChoice);
      if (event.target.closest("[data-hunt-open-confirm]")) return openLexiconConfirm();
      if (event.target.closest("[data-hunt-close-confirm]")) return closeLexiconConfirm();
      if (event.target.closest("[data-hunt-submit]")) return submitLexiconHunt();
      if (event.target.closest("[data-simple-complete]")) {
        completeAndReveal({ type: "interaction", interaction: "simple-memory", completedAt: new Date().toISOString() });
      }
    }

    function handleStageChange(event) {
      const check = event.target.closest?.("[data-hunt-check]");
      if (check) updateLexiconCheck(check.dataset.huntCheck, check.checked);
    }

    function handleStageInput(event) {
      const input = event.target.closest?.("[data-hunt-name]");
      if (input) updateLexiconName(input.value);
    }

    function handleStageMediaError(event) {
      if (event.target.matches?.("[data-page-media]")) {
        event.target.closest(".page-media")?.classList.add("is-media-error");
        return;
      }
      if (event.target.matches?.("[data-ticket-clip]")) {
        event.target.closest(".ticket-hyperframe")?.classList.add("is-media-error");
        return;
      }
      if (!event.target.matches?.("[data-ticket-media]")) return;
      event.target.closest(".ticket-real-media")?.classList.add("is-media-error");
    }

    function restart() {
      if (delegatedController) {
        delegatedController.restart?.();
        return;
      }
      if (!session) return;
      session.attempt += 1;
      startGuide();
    }

    function getView() {
      if (delegatedController) return delegatedController.getView();
      if (!session) return { taskVisible: false, tip: "", managedFlow: true, phase: "closed" };
      return {
        template: session.template,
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

    stage.addEventListener("click", handleStageClick);
    stage.addEventListener("change", handleStageChange);
    stage.addEventListener("input", handleStageInput);
    stage.addEventListener("error", handleStageMediaError, true);
    stage.addEventListener("pointerdown", handleFlowPointerDown);
    stage.addEventListener("pointermove", handleFlowPointerMove);
    stage.addEventListener("pointerup", (event) => finishFlowSwipe(event, false));
    stage.addEventListener("pointercancel", (event) => finishFlowSwipe(event, true));
    stage.addEventListener("pointerdown", handleSlidePointerDown);
    stage.addEventListener("pointerup", handleSlidePointerUp);
    stage.addEventListener("pointercancel", handleSlidePointerCancel);

    return {
      open,
      close,
      unlock,
      restart,
      handlePrimary() {},
      handlePhoto,
      getView
    };
  }

  window.JourneyChallengeTemplates = Object.freeze({
    create,
    templateForChallenge(challenge) {
      const item = typeof challenge === "string" ? { id: challenge } : challenge;
      return TEMPLATE_BY_CHALLENGE[item?.id] || "memory-simple";
    }
  });
}());
