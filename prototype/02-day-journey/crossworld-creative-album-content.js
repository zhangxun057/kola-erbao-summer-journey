(function () {
  "use strict";

  const party = Object.freeze(["威尔逊", "伍迪", "猪人", "切斯特", "大力士沃尔夫冈"]);
  const route = Object.freeze(["南昌", "南通", "景德镇", "长沙"]);
  const lineArt = Object.freeze({
    team: "./assets/challenges/crossworld-nanchang/v1/team-line-art.webp?v=20260809-lineart2",
    wilson: "./assets/challenges/crossworld-nanchang/v1/characters/wilson.webp?v=20260809-lineart2",
    woodie: "./assets/challenges/crossworld-nanchang/v1/characters/woodie.webp?v=20260809-lineart2",
    pigman: "./assets/challenges/crossworld-nanchang/v1/characters/pigman.webp?v=20260809-lineart2",
    chester: "./assets/challenges/crossworld-nanchang/v1/characters/chester.webp?v=20260809-lineart2",
    wolfgang: "./assets/challenges/crossworld-nanchang/v1/characters/wolfgang.webp?v=20260809-lineart2"
  });

  function item(definition) {
    return Object.freeze({ ...definition });
  }

  const flows = Object.freeze({
    "tengwang-pavilion-climb": Object.freeze({
      layout: "creative-two-up",
      theme: "lake",
      eyebrow: "跨世界冒险 · 南昌",
      title: "传送奇遇",
      introAudio: "crossworld-nanchang-intro",
      deferSelectionDuringIntro: true,
      itemLabel: "创作图",
      helperText: "先用创作推动故事，再去豆包施展魔法；第二张主角由你选",
      completionCopy: "恭喜完成传送奇遇！你协助小队启动魔法传送门，和伙伴们一同欣赏滕王阁绝美落霞江景。稳定运转的双向虫洞已经准备就绪，下一站，南通森迪梦幻岛树屋，奇妙的动物冒险正在等候大家！",
      medal: "南昌传送勋章",
      items: Object.freeze([
        item({
          id: "chester-hotel",
          title: "切斯特大饭店",
          brief: "月光下集合，启动传送法阵",
          audio: "crossworld-nanchang-hotel",
          guideImage: lineArt.chester,
          narration: "魔法虫洞已经苏醒，可它太小，装不下整支探险小队。只有把切斯特变成一座会走路的大饭店，伙伴们才能坐进饭店，安全穿过虫洞。你的第一幅图就是启动变身魔法的关键：画面完成，传送法阵才会亮起来，冒险才能继续。创作时不必塞进所有伙伴，切斯特是主角，再选择一两位伙伴见证变身就可以。最后再使用豆包施展魔法：复制提示词，搜索并下载切斯特和你选中的伙伴图片，作为参考图上传。",
          prompt: "请结合我上传的角色参考图进行创作。饥荒 Don't Starve 原版手绘速写画风，满月夜空，切斯特正在变形为一座会行走的大饭店，保留宝箱身体、钥匙孔和短腿等标志性特征；从威尔逊、伍迪、猪人、大力士沃尔夫冈中任选一到两位伙伴在门前见证变身，不要求全员出镜。地面浮现蓝色微光传送法阵，表现这幅图正在启动穿越魔法。奇幻柔和，角色遵循参考图形象，不扭曲变形。"
        }),
        item({
          id: "tengwang-sunset",
          title: "高阁落霞同游滕王阁",
          brief: "威尔逊、伍迪或任意伙伴，由你选主角",
          audio: "crossworld-nanchang-tengwang",
          guideImages: Object.freeze([lineArt.wilson, lineArt.woodie]),
          narration: "切斯特大饭店穿过虫洞，终于停在滕王阁前。可虫洞留下的旅行记忆正在变淡，小队需要一幅真正的南昌画面，才能把这段旅程固定下来，并找到下一次穿越的方向。你的第二幅图就是这张旅行记忆：从威尔逊、伍迪或其他伙伴中任选一位做主角，让他发现晚霞、江水和飞鸟；也可以再加一位同伴，但不需要全员集合。故事想清楚以后，再使用豆包：复制提示词，搜索并下载滕王阁实拍照片和你选中的角色图片，一起作为参考图上传。",
          prompt: "请结合我上传的滕王阁实拍照片和角色参考图进行融合创作。滕王阁临江而立，黄昏晚霞铺满天空，辽阔江水与长空相接，飞鸟掠过楼阁，还原落霞与孤鹜齐飞、秋水共长天一色。从威尔逊、伍迪或其他饥荒伙伴中任选一位作为画面主角，也可以增加一位同伴，不要求全员出镜。表现主角第一次发现中式江景、为穿越旅程留下记忆的瞬间。国风实景融合饥荒手绘角色，色调温暖宁静，角色造型稳定。"
        })
      ])
    }),
    "animal-breakfast": Object.freeze({
      layout: "creative-two-up",
      theme: "animal",
      eyebrow: "跨世界冒险 · 南通",
      title: "森迪梦幻岛树屋",
      introAudio: "crossworld-nantong-intro",
      deferSelectionDuringIntro: true,
      itemLabel: "创作图",
      helperText: "先让虫洞安全落地，再邀请两个世界的动物见面；角色和动物都由你选",
      completionCopy: "恭喜完成森迪梦幻岛树屋奇遇！你帮助切斯特大饭店安全落地，还让现实动物与饥荒生灵成为了朋友。虫洞再次蓄能完毕，下一站，千年瓷都景德镇！",
      medal: "树屋生灵勋章",
      items: Object.freeze([
        item({
          id: "treehouse-arrival",
          title: "虫洞抵达树屋",
          brief: "切斯特负责落地，同行伙伴由你选",
          audio: "crossworld-nantong-arrival",
          guideImages: Object.freeze([lineArt.chester, lineArt.wolfgang]),
          narration: "切斯特大饭店载着伙伴们来到南通，可虫洞出口在森林上空摇晃，树枝和木栈道让它找不到安全的落脚点。你的第一幅图就是一张着陆地图：只要画出发光虫洞、悬空树屋和切斯特大饭店安全抵达的位置，出口就会稳定下来，小队才能进入梦幻岛。切斯特需要出现，其他伙伴任选一位陪它落地就够了。故事决定以后，再使用豆包施展魔法：复制提示词，搜索并下载森迪树屋实景照片，以及切斯特和你选中的伙伴图片，作为参考图一起上传。",
          prompt: "请结合我上传的森迪梦幻岛树屋实拍照片和角色参考图进行融合创作。茂密森林之间坐落着悬空木质树屋，阳光穿过树叶，木栈道环绕绿植；蓝色发光虫洞正在森林上空稳定下来，切斯特大饭店从虫洞中安全落到树屋旁。切斯特是主要角色，再从威尔逊、伍迪、猪人、大力士沃尔夫冈中任选一位同行伙伴，不要求全员出镜。表现这幅图正在为小队确定安全着陆点。饥荒手绘角色自然融入清新森林实景，造型稳定，不遮挡树屋主体。"
        }),
        item({
          id: "animal-party",
          title: "双世界动物派对",
          brief: "猪人或沃尔夫冈，任选一位当观察员",
          audio: "crossworld-nantong-animals",
          guideImages: Object.freeze([lineArt.pigman, lineArt.wolfgang]),
          narration: "小队落地后，现实动物躲在树后观察，饥荒生灵也不敢靠近。两个世界还缺少一张友好的邀请函。你的第二幅图会决定谁先成为朋友：可以让猪人、沃尔夫冈或其他任意伙伴做观察员，再选择一两种现实动物和一种饥荒生灵相遇。画面完成，跨世界动物派对才会真正开始。最后打开豆包，复制提示词；你还可以在豆包搜索独眼巨鹿、熊獾、蜂后或兔人，下载喜欢的角色图，再把长颈鹿、小熊猫等现实动物照片一起作为参考图上传。生物不用堆太多，留出清楚的故事空间。",
          prompt: "请结合我上传的角色与动物参考图进行融合创作。南通森迪树屋动物乐园中，现实动物与饥荒生灵第一次友好见面。猪人、大力士沃尔夫冈或其他伙伴中任选一位作为观察员，也可以再加一位同伴；现实动物从长颈鹿、小熊猫、林间松鼠中选择一到两种，饥荒生灵选择一种即可。可少量加入独眼巨鹿、熊獾、蜂后或兔人作为远处彩蛋，不要堆砌过多生物。构图宽松，重点表现彼此好奇又友善的第一次相遇，饥荒手绘角色自然融入森林实景，角色造型稳定。"
        })
      ])
    }),
    "pottery-wheel": Object.freeze({
      layout: "creative-two-up",
      theme: "porcelain",
      eyebrow: "跨世界冒险 · 景德镇",
      title: "瓷都奇遇",
      introAudio: "crossworld-jingdezhen-intro",
      deferSelectionDuringIntro: true,
      itemLabel: "创作图",
      helperText: "先找到瓷坊，再合作做出通往长沙的纪念瓷器；每张只选必要角色",
      completionCopy: "恭喜完成瓷都奇遇！你带小队找到了陶艺作坊，还与伙伴们共同完成了会为虫洞指路的旅行纪念瓷器。最后一段通道已经亮起，终点——长沙！",
      medal: "瓷匠同行勋章",
      items: Object.freeze([
        item({
          id: "porcelain-lane",
          title: "瓷巷初见瓷坊",
          brief: "沃尔夫冈、伍迪或任意伙伴去找作坊",
          audio: "crossworld-jingdezhen-lane",
          guideImages: Object.freeze([lineArt.wolfgang, lineArt.woodie]),
          narration: "虫洞把小队送进景德镇老街，却把下一站的方向藏进了一块空白瓷片。只有找到真正的陶艺作坊，瓷片才会显出路线。你的第一幅图就是寻路线索：从沃尔夫冈、伍迪或其他伙伴中任选一位做主角，让他在瓷瓶、瓷坯和老街店铺之间发现那间作坊；也可以再加一位同伴，但不需要全员集合。画面完成，小队就能沿着它找到陶轮。最后再打开豆包，复制提示词，搜索并下载景德镇古街或陶瓷作坊照片，以及你选中的角色图片，一起作为参考图上传。",
          prompt: "请结合我上传的景德镇古街或陶瓷作坊实拍照片和角色参考图进行融合创作。古老街巷两侧摆放各色瓷瓶、瓷坯和陶瓷小摆件，复古中式建筑深处露出一间亮着暖光的陶艺作坊。从大力士沃尔夫冈、伍迪或其他饥荒伙伴中任选一位作为寻找作坊的主角，也可以增加一位同伴，不要求全员出镜。表现主角被陶土气息和空白瓷片的蓝色微光引向正确店铺。画面古朴闲适，饥荒手绘角色自然融入实景，瓷器细节清楚，人物造型稳定。"
        }),
        item({
          id: "porcelain-together",
          title: "合力共制纪念瓷",
          brief: "任选两三位伙伴分工，不必全员出镜",
          audio: "crossworld-jingdezhen-workshop",
          guideImages: Object.freeze([lineArt.wilson, lineArt.wolfgang]),
          narration: "作坊找到了，可空白瓷片仍然没有足够的力量打开最后一段虫洞。大家决定共同制作一件旅行纪念瓷器：有人转陶轮，有人塑形，有人准备工具或绘制花纹。你的第二幅图就是这件瓷器的设计图，瓷器上的图案也由你决定；画面完成，蓝色纹样就会亮起，为小队指向长沙。角色任选两到三位最合适，不必把所有人塞进画面。想好分工以后，再使用豆包：复制提示词，搜索陶轮和中式陶艺作坊照片，下载你选择的角色图并作为参考上传。",
          prompt: "请结合我上传的中式陶艺作坊、陶轮和角色参考图进行创作。木色工作台上摆放陶轮、黏土、修坯工具和颜料，从威尔逊、伍迪、猪人、大力士沃尔夫冈中任选两到三位分工合作：一位转动陶轮，一位细心塑形，另一位准备工具或绘制花纹；切斯特可以在桌边守护，但不要求全员出镜。由小朋友自由决定纪念瓷器上的图案，并让图案带一点通往长沙的蓝色虫洞微光。温暖室内光线，饥荒原版手绘风格，人物互动自然，陶艺动作清楚。"
        })
      ])
    }),
    "changsha-flavor-review": Object.freeze({
      layout: "creative-two-up",
      theme: "food",
      eyebrow: "跨世界冒险 · 长沙",
      title: "美食终章",
      introAudio: "crossworld-changsha-intro",
      deferSelectionDuringIntro: true,
      itemLabel: "创作图",
      helperText: "先让伙伴们在长沙开席，再用最后一幅图保存告别；全队或一两位都可以",
      completionCopy: "恭喜完成全部跨世界冒险！从南昌落霞、南通动物、景德镇瓷坊直到长沙美食，你和饥荒伙伴共同完成了一场独一无二的旅行。虫洞已经安全关闭，美好的冒险回忆永远不会消散。",
      medal: "美食终章勋章",
      items: Object.freeze([
        item({
          id: "changsha-feast",
          title: "长沙美食全家福",
          brief: "猪人或沃尔夫冈领桌，伙伴自由搭配",
          audio: "crossworld-changsha-feast",
          guideImages: Object.freeze([lineArt.pigman, lineArt.wolfgang]),
          narration: "纪念瓷器发出蓝光，把小队送到了长沙。可最后一次穿越耗尽了大家的力气，虫洞里的旅行记忆也越来越暗。你的第一幅图要为伙伴们摆出一桌真正的长沙味道，让香气和笑声重新点亮这些回忆。猪人或沃尔夫冈很适合做餐桌主角，再自由选择一两位伙伴同桌，不必为了全家福强塞全员。想好谁最想吃什么以后，再打开豆包，复制提示词，搜索并下载臭豆腐、小龙虾、米粉或长沙特色茶饮照片，以及你选中的角色图，作为参考图上传。",
          prompt: "请结合我上传的长沙美食实拍照片和角色参考图进行融合创作。长沙夜市夜宵餐桌上摆放臭豆腐、小龙虾、米粉和特色茶饮，可根据参考照片选择其中三种重点表现。猪人或大力士沃尔夫冈作为餐桌主角，再从威尔逊、伍迪、切斯特中任选一到两位伙伴同桌，不要求全员出镜。表现长途穿越后终于开席、食物香气重新点亮旅行记忆的瞬间。暖黄色灯光和热闹烟火气，饥荒手绘角色自然融入真实夜市，人物和食物都保持清楚。"
        }),
        item({
          id: "crossworld-goodbye",
          title: "终章跨世界道别",
          brief: "画全队或最舍不得的一两位，都可以",
          audio: "crossworld-changsha-goodbye",
          guideImage: lineArt.team,
          narration: "晚餐结束，蓝色虫洞开始一圈一圈变暗。它不能突然消失，否则一路收集的记忆也会被吹散。你的最后一幅图就是安全关闭虫洞的告别魔法：可以画全队挥手，也可以只选择你最舍不得的一两位伙伴；只要留下切斯特大饭店、缓缓闭合的虫洞，以及一件前面旅程的纪念物，回忆就会被好好保存。决定告别画面以后，再使用豆包：复制提示词，搜索并下载你选择的角色图，搭配长沙夜景、景德镇瓷器或前面生成的作品作为参考图上传。",
          prompt: "请结合我上传的角色、长沙夜景和旅行纪念物参考图完成终章创作。长沙夜晚街道上，切斯特大饭店停在一旁，蓝色虫洞正在缓慢、安全地闭合。可以让威尔逊、伍迪、猪人、大力士沃尔夫冈和切斯特全队挥手，也可以只选择最舍不得的一到两位伙伴作为主角，不强制全员出镜。桌边或饭店门口保留长沙美食、景德镇纪念瓷器，或一件前面旅程的回忆物。情绪温柔治愈，表现虫洞关闭但回忆被永久保存，饥荒手绘角色造型稳定。"
        })
      ])
    })
  });

  window.JourneyCrossworldCreativeLevels = Object.freeze({
    version: "2026-08-09-four-levels",
    party,
    route,
    lineArt,
    flows
  });
}());
