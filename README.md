# 可乐和二宝的夏日环线

[简体中文](README.md) · [English](README.en.md)

[![在线体验](https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f?style=flat-square)](https://zhangxun057.github.io/kola-erbao-summer-journey/)
[![GitHub Release](https://img.shields.io/github/v/release/zhangxun057/kola-erbao-summer-journey?style=flat-square)](https://github.com/zhangxun057/kola-erbao-summer-journey/releases)
[![GitHub stars](https://img.shields.io/github/stars/zhangxun057/kola-erbao-summer-journey?style=flat-square)](https://github.com/zhangxun057/kola-erbao-summer-journey/stargazers)

<p align="center">
  <img src="docs/assets/home-cover-mobile.webp" width="360" alt="可乐和二宝的夏日环线首页">
</p>

> 把一次九天家庭旅行，设计成 27 关发生在真实世界里的儿童冒险。

[在线体验](https://zhangxun057.github.io/kola-erbao-summer-journey/) · [完整项目复盘](docs/PROJECT-RETROSPECTIVE.zh-CN.md) · [九天 27 关](docs/27-LEVELS.zh-CN.md) · [七类关卡框架](docs/SEVEN-FRAMEWORKS.zh-CN.md)

这是一个由真实家庭旅行驱动的儿童互动网页实验。两位小朋友会从南昌出发，经过南通、杭州、景德镇和长沙；每天从地图进入行程，完成三个与当天真实地点和生活情境有关的任务。

项目不希望孩子一路盯着手机。网页只负责讲故事、给出观察目标、接收作品和保存进度；真正的游戏发生在高铁、博物馆、动物园、西湖、陶艺工作室、餐桌和家人之间。

当前版本是一次两三周 AI Coding 冲刺的公开档案。27 关都进入了统一运行时，但成熟度并不相同：博物馆章节、家庭采访、AI 创作、投喂和雪人等关卡拥有更深入的定制，另一些仍使用共享的图片、语音、拍照或家长确认模板。

<p align="center">
  <img src="docs/assets/ticket-level.webp" width="360" alt="车票教学代表关卡">
</p>

## 核心体验

```mermaid
flowchart LR
    A[地图封面\n看见整段旅程] --> B[每日行程\n听故事和领任务]
    B --> C[真实世界行动\n观察·问路·点菜·拍照·采访]
    C --> D[晚上交付\n选择·讲述·上传作品]
    D --> E[获得旅行碎片\n留下家庭记忆]
    E --> A
```

### 出发前

AI 用短语音讲清当天目标。孩子不需要阅读长说明，只需要听一次、看一张图、做一个决定。

### 行程中

任务要求孩子真正去看、听、问、说和行动。产品不持续推送，也不要求所有经历都变成手机打卡。

### 行程后

孩子回看当天照片或声音，完成一次简短交付，获得一枚与真实经历对应的旅行碎片。

## 九天 27 关

| 日期 | 每日章节 | 三个正式关卡 |
| --- | --- | --- |
| 8 月 11 日 | 登阁开席 | 车票小管家 · 滕王阁登楼 · 万寿宫开饭 |
| 8 月 12 日 | 宝藏换城市 | 海昏侯宝藏 · 文物猜用途 · 旅途悄悄话 |
| 8 月 13 日 | 住进动物园 | 投喂巡游车 · 动物脚掌 · 梦幻岛树屋 |
| 8 月 14 日 | 动物早餐与冰雪 | 树屋跨世界创作 · 一起堆雪人 · 今晚我来点 |
| 8 月 15 日 | 西湖慢游 | 断桥白堤 · 孤山博物馆 · 西湖游船 |
| 8 月 16 日 | 初到瓷都 | 站名拼一拼 · 瓷器诞生 · 陶瓷花纹 |
| 8 月 17 日 | 亲手做瓷 | 亲手拉坯 · 雕塑瓷厂 · 不辣怎么说 |
| 8 月 18 日 | 长沙开吃 | 菜单寻字记 · 小龙虾开席 · 旅途小标兵 |
| 8 月 19 日 | 带味道回家 | 遥报旅途安 · 美食终章 · 九日留声册 |

完整语音与互动说明见 [27-LEVELS.zh-CN.md](docs/27-LEVELS.zh-CN.md)。

## 这套设计想培养什么

- **生活实践**：认车票、找车厢、识站名、看菜单、比较价格和份量；
- **社交礼貌**：问候、采访、询问家人需要、礼貌表达“不辣”、电话道别；
- **观察表达**：寻找动物动作、建筑视野、文物细节、瓷器规律和城市声音；
- **家庭关系**：让孩子担任采访者、共同点菜、给祖辈报平安、保存旅行声音；
- **AI 素养**：从现实观察出发，描述意图、生成图片、比较结果并继续讲故事。

教育目标与游戏形式彼此解耦。同一个目标可以通过选择、排序、拍照、录音、家长确认或小游戏完成；先确定希望孩子发生什么真实行为，再选择最轻的交互。

## 代表性内容线

### 九州护宝局

这是博物馆关卡中的原创系列，而不是整个项目的总名称。孩子以护宝员身份进入多个章节，根据器物细节寻找线索、判断用途、拍摄证据并归档碎片。

### AI 创作与跨世界故事

项目使用孩子熟悉的《饥荒》角色进行了非官方、非商业的家庭二次创作，让角色通过虫洞进入现实城市，并由孩子参与生成画面。相关角色与世界观权利属于原权利方，本项目不代表官方合作。若将来进入商业场景，会替换为原创角色体系。

### 生活能力关卡

车票、问路、点菜、礼貌表达、行李自理和电话问候不是附加教育文案，而是决定关卡是否成立的真实动作。

## 七类关卡框架

项目没有为 27 关分别发明 27 套页面，而是收敛成七类可复用框架：

1. 图内识别 / 热点选择；
2. 排序 / 配对 / 拼装；
3. 节奏 / 时机 / 连续动作；
4. 手势创作 / 受约束模拟；
5. 相机观察 / 现场留证；
6. 语音表达 / 环境声音作品；
7. 章节讲解 / 现场寻宝。

详细的母版、状态机、降级策略和验收标准见 [SEVEN-FRAMEWORKS.zh-CN.md](docs/SEVEN-FRAMEWORKS.zh-CN.md)。

## 本地运行

项目是静态 H5，不需要先安装前端依赖。

```bash
python -m http.server 8000
```

然后访问：

```text
http://localhost:8000/prototype/01-map-home/index-0811.html
```

推荐使用手机竖屏或浏览器移动设备模拟。相机、麦克风和部分语音能力通常需要 HTTPS 或 localhost。

公开 Demo 使用浏览器本地状态，不连接家庭正式数据库。家庭实际使用版本部署在飞书妙搭，另有登录、碎片进度、媒体上传和跨设备回读能力；公开仓库不包含妙搭密钥、真实儿童媒体或家庭数据库。

## 仓库结构

```text
.
├─ index.html                         # GitHub Pages 入口
├─ prototype/
│  ├─ 01-map-home/                   # 地图首页
│  └─ 02-day-journey/                # 每日行程、关卡运行时、游戏与媒体
├─ docs/
│  ├─ PROJECT-RETROSPECTIVE.zh-CN.md # 完整复盘
│  ├─ 27-LEVELS.zh-CN.md             # 当前九天 27 关
│  ├─ SEVEN-FRAMEWORKS.zh-CN.md      # 七类框架与母版
│  └─ PUBLICATION-NOTES.md            # 公开边界与脱敏说明
├─ NOTICE.md                          # 第三方与同人内容说明
└─ LICENSE                            # 自有代码许可证
```

## 项目状态

- [x] 地图首页与九天日期状态
- [x] 每日行程摘要与三个固定槽位
- [x] 27 关目录、统一完成协议与碎片
- [x] 图片、语音、拍照、录音、采访与小游戏范式
- [x] 妙搭登录、进度与媒体持久化验证
- [ ] 27 关全部达到同一精品完成度
- [ ] 自动生成旅行长卷与片尾
- [ ] 完整的儿童可用性测试
- [ ] 抽取成景区可插拔任务包

## 文档

- [项目完整复盘与方法沉淀](docs/PROJECT-RETROSPECTIVE.zh-CN.md)
- [当前九天 27 关](docs/27-LEVELS.zh-CN.md)
- [七类关卡框架与七个母版](docs/SEVEN-FRAMEWORKS.zh-CN.md)
- [公开发布、隐私与版权说明](docs/PUBLICATION-NOTES.md)

## 许可与说明

本仓库自有源代码按 [MIT License](LICENSE) 提供。原创文档与视觉内容在未另行说明时采用 **CC BY-NC-SA 4.0**。第三方商标、角色、文物图片、场馆资料和非官方同人内容不因本仓库许可证获得额外授权，详见 [NOTICE.md](NOTICE.md)。

这是一个仍在真实旅行中继续生长的项目。欢迎通过 Issue 交流亲子旅行、儿童交互、博物馆任务和景区游戏化的经验。

如果你也在探索“亲子旅行 × 游戏化 × AI Coding”，欢迎点一个 **Star** 保存这个案例，或在 [Issues](https://github.com/zhangxun057/kola-erbao-summer-journey/issues) 中留下建议。Star 会帮助更多同类实践者在 GitHub 上发现它。
