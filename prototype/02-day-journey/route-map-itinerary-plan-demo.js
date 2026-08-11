(function () {
  "use strict";

  const PLAN_BY_DATE = Object.freeze({
    "2026-08-11": Object.freeze({
      title: "登阁开席",
      route: "贵阳东 → 南昌西 → 滕王阁 → 万寿宫",
      stay: "南昌凯美大酒店（八一广场店）",
      summaryIndexes: Object.freeze([0, 2, 4, 5]),
      note: "14:02 到南昌后先入住休整；当天不去八一广场和八一起义纪念馆。",
      items: Object.freeze([
        Object.freeze({ time: "09:58", type: "行", title: "乘 G242 去南昌", detail: "从贵阳东出发。上车后先确认车厢、座位和随身行李，车上解决简单午餐。" }),
        Object.freeze({ time: "14:02", type: "行", title: "抵达南昌西", detail: "下车后直接前往酒店，不在车站和市区临时增加景点。" }),
        Object.freeze({ time: "14:45", type: "住", title: "入住凯美大酒店", detail: "放好行李、补水和短暂休息，给下午登阁留出体力。" }),
        Object.freeze({ time: "15:30", type: "玩", title: "滕王阁登楼", detail: "前往滕王阁景区，完成登楼游览，看看赣江、桥和南昌城市景观。" }),
        Object.freeze({ time: "18:30", type: "吃", title: "万寿宫开饭", detail: "转到万寿宫历史文化街区吃晚餐、逛一小段街区，晚餐后不再安排新的任务。" }),
        Object.freeze({ time: "20:30", type: "住", title: "回酒店休息", detail: "整理第二天去博物馆和换城市要用的物品，尽早休息。" })
      ])
    }),
    "2026-08-12": Object.freeze({
      title: "宝藏换城市",
      route: "海昏侯国遗址博物馆 → 南昌西 → 南通",
      stay: "全季酒店（南通火车站森林野生动物园店）",
      summaryIndexes: Object.freeze([1, 3, 5, 6]),
      note: "退房后带走行李；参观结束直接去南昌西站，23:07 到南通后只入住休息，不追加夜游。",
      items: Object.freeze([
        Object.freeze({ time: "08:30", type: "住", title: "酒店早餐与退房", detail: "早餐后正式退房，确认行李、车票和证件齐全；当天不再返回酒店。" }),
        Object.freeze({ time: "09:30", type: "看", title: "海昏侯国遗址博物馆", detail: "退房后携带行李参观海昏侯相关展陈和汉代文物，给孩子挑一件最想记住的器物。" }),
        Object.freeze({ time: "12:30", type: "吃", title: "馆区简餐", detail: "在博物馆周边快速午餐，不为了吃饭折返市区或酒店。" }),
        Object.freeze({ time: "14:00", type: "行", title: "直接前往南昌西站", detail: "不回酒店，带着行李从博物馆直接出发；预留市内交通、安检和候车时间。" }),
        Object.freeze({ time: "16:00", type: "行", title: "南昌西站候车", detail: "完成安检后确认检票口、座位和随身行李，等待 17:50 发车。" }),
        Object.freeze({ time: "17:50", type: "行", title: "乘 G1302 去南通", detail: "23:07 抵达南通站；出站后直接前往全季酒店。" }),
        Object.freeze({ time: "23:30", type: "住", title: "南通入住与休息", detail: "办理入住、简单洗漱，第二天是完整动物园日，不再安排夜游。" })
      ])
    }),
    "2026-08-13": Object.freeze({
      title: "住进动物园",
      route: "全季酒店 → 南通森林野生动物园 → 森迪部落",
      stay: "森迪部落酒店",
      summaryIndexes: Object.freeze([0, 2, 3, 5]),
      note: "这是唯一完整动物园日，尽早入园；船行观赏只作现场加项。",
      items: Object.freeze([
        Object.freeze({ time: "07:30", type: "住", title: "全季早餐与退房", detail: "早餐后尽早退房，整理好当天随身物品，大件行李带到森迪片区寄存。" }),
        Object.freeze({ time: "08:30", type: "行", title: "前往森迪片区", detail: "携带行李前往南通森林野生动物园附近，先完成寄存和入园准备。" }),
        Object.freeze({ time: "09:00", type: "玩", title: "动物园完整游玩", detail: "争取第一批入园，按车行区、步行区和孩子期待的动物互动安排顺序。" }),
        Object.freeze({ time: "12:30", type: "吃", title: "园内午餐与补水", detail: "就近解决午餐，避开最热时段，给下午继续游玩留出体力。" }),
        Object.freeze({ time: "16:00", type: "住", title: "森迪部落入住", detail: "按酒店当天规则办理入住，具体时间以现场通知为准。" }),
        Object.freeze({ time: "晚上", type: "休", title: "房间体验与休息", detail: "晚上以房间体验和恢复体力为主，不把动物园主线拆到第二天。" })
      ])
    }),
    "2026-08-14": Object.freeze({
      title: "动物早餐与冰雪",
      route: "森迪部落 → 冰雪世界 → 南通西 → 杭州东",
      stay: "东海宾馆（杭州西湖武林广场店）",
      summaryIndexes: Object.freeze([0, 2, 5, 6]),
      note: "提前确认动物入房时段；14:00 左右离开森迪片区，最晚 15:30 到南通西。",
      items: Object.freeze([
        Object.freeze({ time: "早晨", type: "住", title: "房间喂小动物", detail: "按园方允许的食物和姿势完成互动，提前确认动物种类、入房时段和注意事项。" }),
        Object.freeze({ time: "09:30", type: "住", title: "早餐、退房与寄存", detail: "完成早餐、退房或行李寄存，随身只带进入冰雪世界需要的物品。" }),
        Object.freeze({ time: "10:30", type: "玩", title: "冰雪世界", detail: "进入冰雪世界游玩，当天不再返回森林野生动物园，把体力留给转场。" }),
        Object.freeze({ time: "14:00", type: "行", title: "离园去南通西", detail: "整理行李并离开森迪片区，给路上、进站和候车留足时间。" }),
        Object.freeze({ time: "15:30", type: "行", title: "抵达南通西站", detail: "提前完成检票准备，确认全家座位和车上需要的水与小零食。" }),
        Object.freeze({ time: "16:37", type: "行", title: "乘 G7523 去杭州", detail: "18:57 抵达杭州东，随后前往东海宾馆办理入住。" }),
        Object.freeze({ time: "19:30", type: "住", title: "杭州入住与晚餐", detail: "入住后在酒店附近吃饭，不再安排新的景点，早点休息迎接西湖日。" })
      ])
    }),
    "2026-08-15": Object.freeze({
      title: "西湖慢游",
      route: "断桥白堤 → 孤山馆 → 西湖游船",
      stay: "东海宾馆（杭州西湖武林广场店）",
      summaryIndexes: Object.freeze([0, 1, 3, 4]),
      note: "全天只在西湖范围内活动；下午项目按排队、天气和体力调整。",
      items: Object.freeze([
        Object.freeze({ time: "08:30", type: "住", title: "酒店早餐与出发", detail: "早餐后轻装出发，只带水、遮阳和孩子当天需要的小包。" }),
        Object.freeze({ time: "09:00", type: "玩", title: "断桥与白堤", detail: "从断桥慢慢进入白堤，边走边看湖面，不赶路。" }),
        Object.freeze({ time: "11:00", type: "看", title: "浙博孤山馆", detail: "围绕适合孩子的一件馆藏参观，展陈变化时使用预置图卡。" }),
        Object.freeze({ time: "13:00", type: "吃", title: "西湖边午餐", detail: "在孤山、苏堤或湖边就近用餐，避开午后暴晒和长距离折返。" }),
        Object.freeze({ time: "14:30", type: "玩", title: "西湖游船与三潭印月", detail: "根据排队和天气乘船前往三潭印月，船后按体力选择苏堤、花港观鱼或湖边茶歇。" }),
        Object.freeze({ time: "18:30", type: "住", title: "回东海宾馆", detail: "结束西湖线后返回酒店，晚间不跨城、不追加钱江新城任务。" })
      ])
    }),
    "2026-08-16": Object.freeze({
      title: "初到瓷都",
      route: "杭州西 → 景德镇北 → 中国陶瓷博物馆",
      stay: "景瀚大酒店（陶溪川街区店）",
      summaryIndexes: Object.freeze([0, 1, 4, 5]),
      note: "陶瓷博物馆是当天唯一硬任务，17:30 停止入馆，务必留足参观时间。",
      items: Object.freeze([
        Object.freeze({ time: "08:00", type: "住", title: "退房与前往杭州西站", detail: "早餐后退房，确认行李、证件和博物馆预约信息，提前前往车站。" }),
        Object.freeze({ time: "09:13", type: "行", title: "乘 G3075 去景德镇", detail: "从杭州西出发，11:27 抵达景德镇北。" }),
        Object.freeze({ time: "11:27", type: "行", title: "抵达景德镇北", detail: "先前往景瀚大酒店办理入住或寄存行李，再就近安排午餐。" }),
        Object.freeze({ time: "12:30", type: "吃", title: "午餐与短休", detail: "在进博物馆前吃午饭并短暂休息，避免把下午硬任务拖晚。" }),
        Object.freeze({ time: "13:30", type: "住", title: "景瀚酒店寄存行李", detail: "处理入住手续或完成行李寄存，轻装前往中国陶瓷博物馆。" }),
        Object.freeze({ time: "14:00", type: "看", title: "中国陶瓷博物馆", detail: "完成制瓷过程、花纹和代表器物主线；其他地点只作体力允许时的可选项。" }),
        Object.freeze({ time: "17:30", type: "休", title: "闭馆后回酒店", detail: "17:30 停止入馆，结束参观后回酒店休整，不硬塞雕塑瓷厂或陶溪川夜游。" })
      ])
    }),
    "2026-08-17": Object.freeze({
      title: "亲手做瓷",
      route: "陶艺工作室 → 午休 → 雕塑瓷厂或陶溪川",
      stay: "景瀚大酒店（陶溪川街区店）",
      summaryIndexes: Object.freeze([1, 3, 4, 5]),
      note: "周一不安排博物馆；陶艺工作室和园区营业状态需由家长提前确认。",
      items: Object.freeze([
        Object.freeze({ time: "08:30", type: "住", title: "酒店早餐", detail: "早餐后按预约时间准备陶艺体验，带好替换衣物和可邮寄信息。" }),
        Object.freeze({ time: "09:30", type: "做", title: "亲子陶艺 DIY", detail: "完成拉坯、彩绘、烧制与邮寄信息确认，给工作室留出收尾时间。" }),
        Object.freeze({ time: "12:30", type: "吃", title: "午餐", detail: "在工作室或酒店附近用餐，不为下午项目安排长距离移动。" }),
        Object.freeze({ time: "13:00", type: "休", title: "午饭后长休息", detail: "把上午制作后的恢复时间留足，不连续赶场。" }),
        Object.freeze({ time: "15:30", type: "玩", title: "雕塑瓷厂或陶溪川", detail: "优先雕塑瓷厂看瓷塑与工作室；若周一营业或体力不合适，就在陶溪川户外街区轻松散步。" }),
        Object.freeze({ time: "19:00", type: "住", title: "回景瀚大酒店", detail: "回酒店休息，继续住景瀚大酒店，不把周一不确定开放的博物馆写进完成条件。" })
      ])
    }),
    "2026-08-18": Object.freeze({
      title: "长沙开吃",
      route: "景德镇北 → 长沙南 → 酒店 → 长沙晚餐",
      stay: "长沙五一广场雅士亚豪生酒店",
      summaryIndexes: Object.freeze([0, 3, 5, 6]),
      note: "抵达长沙后只围绕吃展开，不安排五一广场、太平街或其他景点任务。",
      items: Object.freeze([
        Object.freeze({ time: "08:30", type: "住", title: "退房与行李寄存", detail: "景德镇轻量收尾，办理景瀚大酒店退房并寄存大件行李。" }),
        Object.freeze({ time: "11:30", type: "吃", title: "景德镇午餐", detail: "午饭后取行李，提前转入车站节奏，不再安排新的景点。" }),
        Object.freeze({ time: "13:00", type: "行", title: "取行李去景德镇北", detail: "确认车票、证件和孩子随身物品，预留到站安检与候车时间。" }),
        Object.freeze({ time: "14:26", type: "行", title: "乘 G4311 去长沙", detail: "从景德镇北出发，17:21 抵达长沙南。" }),
        Object.freeze({ time: "17:21", type: "行", title: "抵达长沙南", detail: "前往五一广场附近酒店，路上不增加打卡任务。" }),
        Object.freeze({ time: "18:30", type: "住", title: "长沙酒店入住", detail: "入住长沙五一广场雅士亚豪生酒店，放好行李后再出门吃饭。" }),
        Object.freeze({ time: "19:00", type: "吃", title: "小龙虾与臭豆腐", detail: "优先交通方便、可提前排号的小龙虾店，再尝臭豆腐等当地小吃，一次不要点得过多。" })
      ])
    }),
    "2026-08-19": Object.freeze({
      title: "带味道回家",
      route: "长沙早餐午餐 → 长沙南 → 贵阳北",
      stay: "当天返程，无住宿",
      summaryIndexes: Object.freeze([0, 1, 3, 5]),
      note: "上午睡够后继续吃；午餐后立即转入返程节奏，不增加任何长沙景点。",
      items: Object.freeze([
        Object.freeze({ time: "09:30", type: "吃", title: "长沙早餐与米粉", detail: "睡够后吃早餐，可选择米粉或前一晚没吃到的小吃，按孩子状态慢慢来。" }),
        Object.freeze({ time: "12:00", type: "吃", title: "长沙收尾午餐", detail: "午餐以想吃的当地菜为唯一目标，不去橘子洲、太平街或任何景点。" }),
        Object.freeze({ time: "13:30", type: "行", title: "回酒店取行李", detail: "完成换衣、补水和行李检查，和酒店确认取件后直接出发。" }),
        Object.freeze({ time: "14:30", type: "行", title: "前往长沙南站", detail: "提前到站，预留安检、检票和站内步行时间。" }),
        Object.freeze({ time: "16:25", type: "行", title: "乘 G319 回贵阳", detail: "从长沙南出发，19:24 抵达贵阳北。" }),
        Object.freeze({ time: "19:24", type: "归", title: "抵达贵阳北", detail: "九天旅行结束，确认全家行李和孩子的旅行记忆物品后回家。" })
      ])
    })
  });

  const params = new URLSearchParams(window.__JOURNEY_EMBEDDED_SEARCH__ || location.search);
  const activeDate = PLAN_BY_DATE[params.get("date")] ? params.get("date") : "2026-08-14";
  const plan = PLAN_BY_DATE[activeDate];
  const dateLabel = `${Number(activeDate.slice(5, 7))}月${Number(activeDate.slice(8, 10))}日`;
  const routeHead = document.querySelector(".route-head");
  const routeToolbar = document.querySelector(".route-toolbar");
  if (!routeHead || !routeToolbar || document.getElementById("itinerarySummary")) return;

  document.body.classList.add("itinerary-plan-demo");

  const summary = document.createElement("button");
  summary.id = "itinerarySummary";
  summary.className = "itinerary-summary";
  summary.type = "button";
  summary.setAttribute("aria-haspopup", "dialog");
  summary.setAttribute("aria-controls", "itineraryPlanSheet");
  summary.setAttribute("aria-expanded", "false");
  summary.setAttribute("aria-label", `查看${dateLabel}成人行程计划`);
  summary.innerHTML = `
    <span class="itinerary-summary-label" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M7 3v3M17 3v3M4 9h16M5 5h14v15H5z"/></svg>
    </span>
    <span class="itinerary-summary-track">
      ${(plan.summaryIndexes || [0, 1, 2]).map((index) => plan.items[index]).filter(Boolean).map((item) => `
        <span class="itinerary-summary-stop">
          <span class="itinerary-summary-time">${item.time}</span>
          <span class="itinerary-type" data-type="${item.type}">${item.type}</span>
          <span class="itinerary-summary-title">${item.title}</span>
        </span>
      `).join("")}
    </span>
    <svg class="itinerary-summary-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
  `;
  routeHead.insertBefore(summary, routeToolbar.nextSibling);

  const backdrop = document.createElement("div");
  backdrop.id = "itineraryPlanBackdrop";
  backdrop.className = "itinerary-plan-backdrop";
  backdrop.hidden = true;

  const sheet = document.createElement("section");
  sheet.id = "itineraryPlanSheet";
  sheet.className = "itinerary-plan-sheet";
  sheet.setAttribute("role", "dialog");
  sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-labelledby", "itineraryPlanTitle");
  sheet.hidden = true;
  sheet.innerHTML = `
    <header class="itinerary-plan-head">
      <div>
        <small>${dateLabel} · 完整行程</small>
        <h2 id="itineraryPlanTitle">${plan.title}</h2>
        <p>${plan.route}</p>
        <p class="itinerary-plan-stay">住宿：${plan.stay}</p>
      </div>
      <button class="itinerary-plan-close" id="itineraryPlanClose" type="button" aria-label="关闭行程计划">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
      </button>
    </header>
    <div class="itinerary-plan-note"><b>家长提醒</b><p>${plan.note}</p></div>
    <div class="itinerary-plan-scroll">
      <ol class="itinerary-plan-timeline">
        ${plan.items.map((item) => `
          <li class="itinerary-plan-item">
            <time class="itinerary-plan-time">${item.time}</time>
            <span class="itinerary-type" data-type="${item.type}">${item.type}</span>
            <div class="itinerary-plan-copy"><strong>${item.title}</strong><p>${item.detail}</p></div>
          </li>
        `).join("")}
      </ol>
    </div>
  `;

  document.body.append(backdrop, sheet);
  const closeButton = sheet.querySelector("#itineraryPlanClose");

  function openPlan() {
    backdrop.hidden = false;
    sheet.hidden = false;
    document.body.classList.add("itinerary-plan-open");
    summary.setAttribute("aria-expanded", "true");
    closeButton.focus({ preventScroll: true });
  }

  function closePlan() {
    backdrop.hidden = true;
    sheet.hidden = true;
    document.body.classList.remove("itinerary-plan-open");
    summary.setAttribute("aria-expanded", "false");
    summary.focus({ preventScroll: true });
  }

  summary.addEventListener("click", openPlan);
  backdrop.addEventListener("click", closePlan);
  closeButton.addEventListener("click", closePlan);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !sheet.hidden) closePlan();
  });
}());
