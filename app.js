const iconPaths = {
  paw: '<ellipse cx="5.8" cy="8.2" rx="2.1" ry="2.8" transform="rotate(-25 5.8 8.2)"/><ellipse cx="10.2" cy="5.6" rx="2" ry="2.8" transform="rotate(-10 10.2 5.6)"/><ellipse cx="15" cy="5.6" rx="2" ry="2.8" transform="rotate(14 15 5.6)"/><ellipse cx="19.1" cy="8.7" rx="2" ry="2.6" transform="rotate(29 19.1 8.7)"/><path d="M12.2 10.5c2.1 0 3.1 2.4 5.3 4.4 2.1 2 1.1 5.4-1.5 5.3-1.5 0-2.7-1-3.8-1s-2.4 1-3.9 1c-2.5 0-3.5-3.2-1.4-5.3 2.1-2 3.1-4.4 5.3-4.4Z"/>',
  pin: '<path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  "arrow-up": '<path d="M6 18 18 6M8 6h10v10"/>',
  heart: '<path d="M20.8 8.6c0 4.3-8.8 9.5-8.8 9.5s-8.8-5.2-8.8-9.5a4.4 4.4 0 0 1 8.8-.9 4.4 4.4 0 0 1 8.8.9Z"/>',
  trees: '<path d="M3 17h12l-3-4h2l-5-8-5 8h2zM9 17v4m8-4h4l-2.8-4H20L16 6l-1.5 2.5M17 17v4"/>',
  coffee: '<path d="M4 9h13v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm13 1h2.5a2.5 2.5 0 0 1 0 5H17M3 21h16M8 6V3m5 3V3"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2"/>',
  ticket: '<path d="M7 5h10a4 4 0 0 1 4 4v1a2 2 0 1 0 0 4v1a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-1a2 2 0 1 0 0-4V9a4 4 0 0 1 4-4Zm7 0v2m0 4v2m0 4v2"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/>',
  map: '<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2V6Zm6-2v14m6-12v14"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 4 4"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>'
};
function icon(name) {
  const fill = name === "paw" ? "currentColor" : "none";
  const stroke = name === "paw" ? "none" : "currentColor";
  return `<svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="${fill}" stroke="${stroke}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
}
document.querySelectorAll("[data-icon]").forEach(element => {
  element.innerHTML = icon(element.dataset.icon);
});

const places = [
  {
    id: "park",
    type: "遛狗公园",
    icon: "trees",
    name: "风铃草地公园",
    district: "徐汇区",
    imageAlt: "边境牧羊犬在公园草地上奔跑",
    tags: ["大型犬可进", "围栏活动区", "有饮水点"],
    cost: "免费开放",
    hours: "07:00–20:00",
    facts: [
      ["犬只体型", "大型犬可进，围栏活动区按体型分区。"],
      ["牵引要求", "园区步道须牵引，进入围栏后按现场指引活动。"],
      ["场地设施", "滨水步道、围栏草地、饮水点和休息长椅。"],
      ["费用", "免费开放。"]
    ],
    point: [26, 65]
  },
  {
    id: "cafe",
    type: "宠物友好店",
    icon: "coffee",
    name: "小角落咖啡",
    district: "静安区",
    imageAlt: "柯基在绿植环绕的咖啡店露台休息",
    tags: ["露台可携宠", "室内须包笼", "提供水碗"],
    cost: "无需预约",
    hours: "10:00–19:00",
    facts: [
      ["露台", "可携宠。狗狗须牵引。"],
      ["室内", "须使用封闭宠物包或宠物笼。"],
      ["场地设施", "露台有遮阴，可向店员借用宠物水碗。"],
      ["预约", "直接到店。"]
    ],
    point: [43, 29]
  },
  {
    id: "pool",
    type: "可预约场地",
    icon: "ticket",
    name: "蓝汪宠物泳池",
    district: "浦东新区",
    imageAlt: "金毛在露天泳池中游泳",
    tags: ["中大型犬可进", "泳池独享", "有冲洗区"],
    cost: "¥89 / 只 · 60 分钟",
    hours: "10:00–18:00",
    facts: [
      ["犬只体型", "中大型犬可进，主人在池边陪同。"],
      ["场地设施", "提供宠物救生衣和自助冲洗区。"],
      ["到场准备", "首次到场请提前 10 分钟登记并领取救生衣。"],
      ["示例价格", "每只 ¥89，独享泳池 60 分钟。"]
    ],
    point: [73, 52]
  }
];
const findPlace = id => places.find(place => place.id === id);
const times = ["10:00", "12:00", "14:00", "16:00"];
const dayText = new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric", weekday: "long" });
const dates = Array.from({ length: 7 }, (_, index) => {
  const date = new Date();
  date.setDate(date.getDate() + index + 1);
  return { id: date.toLocaleDateString("sv-SE"), label: dayText.format(date) };
});
const eventDate = new Date();
eventDate.setDate(eventDate.getDate() + ((6 - eventDate.getDay() + 7) % 7 || 7));
const eventDay = eventDate.toLocaleDateString("sv-SE");
const eventTitle = "周末草地交友局";
const eventLabel = `${dayText.format(eventDate)} · 15:00–16:30`;
document.querySelector("#event-date-label").textContent = eventLabel;

function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}
function saveList(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
const favoriteKey = "paws-out-favorites-v1";
const planKey = "paws-out-plans-v1";
const saved = new Set(readList(favoriteKey).filter(id => findPlace(id)));
let plans = readList(planKey).filter(plan =>
  plan && /^\d{4}-\d{2}-\d{2}$/.test(plan.date) && (
    (plan.kind === "booking" && times.includes(plan.time)) ||
    (plan.kind === "event" && plan.time === "15:00")
  )
);
const state = { filter: "all", query: "", view: "list", marker: null };
const results = document.querySelector("#place-results");
const search = document.querySelector("#place-search");
const panel = document.querySelector("#panel");
const content = document.querySelector("#panel-content");
const closeButton = panel.querySelector("[data-close]");
let returnFocus;
let toastTimer;

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
}

function favoriteButton(place) {
  const isSaved = saved.has(place.id);
  return `<button type="button" class="icon-button favorite" data-favorite="${place.id}" aria-pressed="${isSaved}" aria-label="${isSaved ? "取消收藏" : "收藏"}${place.name}">${icon("heart")}</button>`;
}

function placeCard(place) {
  return `<article class="place-card">
    <div class="place-image">
      <img src="assets/${place.id}.jpg" width="960" height="640" loading="lazy" alt="${place.imageAlt}">
      <span class="place-type">${place.type}</span>
      ${favoriteButton(place)}
    </div>
    <div class="place-card-body">
      <h3>${place.name}</h3>
      <p class="place-meta">${icon("pin")} ${place.district} · ${place.hours}</p>
      <div class="place-tags">${place.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
      <div class="place-card-foot">
        <strong>${place.cost}</strong>
        <button type="button" class="text-button" data-detail="${place.id}">${place.id === "pool" ? "选时段" : "看详情"} ${icon("arrow")}</button>
      </div>
    </div>
  </article>`;
}

function drawMap(canvas) {
  const mapWidth = canvas.clientWidth;
  const mapHeight = canvas.clientHeight;
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = mapWidth * pixelRatio;
  canvas.height = mapHeight * pixelRatio;
  const ctx = canvas.getContext("2d");
  ctx.scale(mapWidth * pixelRatio / 640, mapHeight * pixelRatio / 360);
  ctx.fillStyle = "#edf0e5";
  ctx.fillRect(0, 0, 640, 360);

  const parks = [
    [22, 45, 114, 72], [93, 215, 97, 76], [236, 263, 61, 61],
    [442, 67, 83, 83], [483, 231, 129, 73], [540, 18, 99, 37]
  ];
  ctx.fillStyle = "#d5e6cc";
  parks.forEach(([x, y, w, h]) => {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 16);
    ctx.fill();
  });

  const streets = [
    [[-10, 100], [165, 87], [289, 125], [421, 88], [655, 104]],
    [[-10, 177], [160, 164], [312, 201], [468, 144], [655, 164]],
    [[-10, 285], [183, 240], [319, 270], [505, 196], [655, 219]],
    [[-10, 336], [154, 319], [311, 338], [498, 288], [655, 302]],
    [[79, -10], [117, 105], [69, 195], [103, 368]],
    [[191, -10], [217, 106], [176, 261], [213, 370]],
    [[295, -10], [343, 103], [304, 208], [342, 370]],
    [[476, -10], [505, 119], [459, 219], [481, 370]],
    [[568, -10], [588, 133], [554, 205], [587, 370]]
  ];
  ctx.strokeStyle = "#fffdf5";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  streets.forEach((street, index) => {
    ctx.lineWidth = index % 2 === 0 ? 11 : 6;
    ctx.beginPath();
    street.forEach(([x, y], point) => point === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
    ctx.stroke();
  });

  ctx.beginPath();
  ctx.moveTo(414, -12);
  ctx.bezierCurveTo(335, 89, 454, 87, 419, 171);
  ctx.bezierCurveTo(394, 226, 317, 246, 374, 369);
  ctx.lineWidth = 36;
  ctx.strokeStyle = "#bddce0";
  ctx.stroke();

  ctx.font = "13px sans-serif";
  ctx.fillStyle = "#46624d";
  ctx.fillText("静安", 193, 55);
  ctx.fillText("徐汇", 81, 248);
  ctx.fillText("浦东", 522, 175);
  ctx.fillStyle = "#466e71";
  ctx.fillText("黄浦江", 381, 238);
}

let mapObserver;
function renderPlaces() {
  mapObserver?.disconnect();
  const visible = places.filter(place => {
    const searchable = [place.name, place.district, place.type, ...place.tags, ...place.facts.flat()].join(" ");
    return (state.filter === "all" || place.id === state.filter) && state.query.split(/\s+/).every(word => searchable.includes(word));
  });
  document.querySelectorAll("button[data-filter]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === state.filter));
  });
  document.querySelectorAll("[data-view]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.view === state.view));
  });
  if (!visible.length) {
    results.innerHTML = '<p class="empty">没有匹配的地点。可以切换到「全部」，或试试「围栏」「露台」「泳池」。</p>';
    return;
  }
  if (state.view === "list") {
    results.innerHTML = `<div class="place-grid">${visible.map(placeCard).join("")}</div>`;
    return;
  }
  if (!visible.some(place => place.id === state.marker)) state.marker = visible[0].id;
  results.innerHTML = `<div class="map-layout">
    <div class="map" role="group" aria-label="上海演示地图">
      <canvas aria-hidden="true"></canvas>
      ${visible.map(place => `<button type="button" class="map-marker" data-marker="${place.id}" style="left:${place.point[0]}%;top:${place.point[1]}%" aria-label="${place.name}" aria-pressed="${place.id === state.marker}">${icon(place.icon)}</button>`).join("")}
      <span class="map-note">示意地图 · 点位为示例</span>
    </div>
    <div id="map-place">${placeCard(findPlace(state.marker))}</div>
  </div>`;
  const canvas = results.querySelector("canvas");
  drawMap(canvas);
  mapObserver = new ResizeObserver(() => drawMap(canvas));
  mapObserver.observe(canvas);
}

function showPanel(html) {
  content.innerHTML = html;
  if (!panel.open) {
    returnFocus = document.activeElement;
    panel.showModal();
  }
  closeButton.focus();
}

function factList(facts) {
  return `<dl class="detail-facts">${facts.map(([label, value]) =>
    `<div><dt>${label}</dt><dd>${value}</dd></div>`
  ).join("")}</dl>`;
}

function showPlace(place) {
  if (!place) return;
  showPanel(`
    <img class="panel-cover" src="assets/${place.id}.jpg" alt="${place.imageAlt}">
    <div class="panel-body">
      <h2 id="panel-title">${place.name}</h2>
      <p class="place-meta">${icon("pin")} ${place.district} · ${place.hours}</p>
      ${factList(place.facts)}
      <p class="demo-note">演示地点，营业时间、规则和费用均为示例。</p>
      ${place.id === "pool" ? '<button type="button" class="button button-primary" data-book>选择日期与时段</button>' : ""}
    </div>`);
}

function showBooking() {
  showPanel(`<div class="panel-body">
    <h2 id="panel-title">预约蓝汪宠物泳池</h2>
    <p>每个时段 60 分钟，独享泳池。示例价 ¥89 / 只。</p>
    <form data-reservation>
      <div class="form-row">
        <label>日期<select name="date">${dates.map(date => `<option value="${date.id}">${date.label}</option>`).join("")}</select></label>
        <label>时段<select name="time"></select></label>
      </div>
      <p class="demo-note">演示预约零费用，提交后可在「我的安排」查看或取消。</p>
      <button type="submit" class="button button-primary">确认演示预约</button>
    </form>
    </div>`);
  const form = content.querySelector("form");
  const date = form.elements.date;
  const time = form.elements.time;
  function updateTimes() {
    const openTimes = times.filter(slot => !hasPlan("booking", date.value, slot));
    time.innerHTML = openTimes.length
      ? openTimes.map(slot => `<option value="${slot}">${slot}–${Number(slot.slice(0, 2)) + 1}:00</option>`).join("")
      : '<option value="">当天的演示时段均已选过</option>';
    time.disabled = !openTimes.length;
    form.querySelector("button[type=submit]").disabled = !openTimes.length;
  }
  date.addEventListener("change", updateTimes);
  updateTimes();
}

function showEvent() {
  const registered = hasPlan("event", eventDay, "15:00");
  showPanel(`
    <img class="panel-cover" src="assets/event.jpg" alt="宠友和狗狗在草坪聚会">
    <div class="panel-body">
      <h2 id="panel-title">${eventTitle}</h2>
      <p>${eventLabel}</p>
      ${factList([
        ["集合地点", "徐汇区 · 风铃草地公园围栏活动区入口"],
        ["活动流程", "15:00 集合并按体型分组，随后散步、玩嗅闻游戏，16:30 结束。"],
        ["参加要求", "主人全程陪同，请自带牵引绳、饮水和拾便袋。"],
        ["示例价格", "¥39 / 只"]
      ])}
      <p class="demo-note">演示报名零费用，提交后可在「我的安排」查看或取消。</p>
      ${registered
        ? '<button type="button" class="button button-outline" data-open-plans>查看我的报名</button>'
        : '<button type="button" class="button button-primary" data-register>确认演示报名</button>'}
    </div>`);
}

function showSaved() {
  const items = places.filter(place => saved.has(place.id));
  showPanel(`<div class="panel-body">
    <h2 id="panel-title">我的收藏</h2>
    ${items.length
      ? `<div class="panel-list">${items.map(place => `<div class="panel-item"><span><strong>${place.name}</strong><br><small>${place.district}</small></span><button type="button" class="text-button" data-detail="${place.id}">看详情 ${icon("arrow")}</button></div>`).join("")}</div>`
      : '<p>点击地点卡片右上角的爱心，就能在这里找到它。</p>'}
    </div>`);
}

function showPlans(message = "") {
  showPanel(`<div class="panel-body">
    <h2 id="panel-title">我的安排</h2>
    ${message ? `<p role="status">${message}</p>` : ""}
    ${plans.length
      ? `<div class="panel-list">${plans.map((plan, index) => `<div class="panel-item"><span><strong>${plan.kind === "booking" ? "蓝汪宠物泳池" : eventTitle}</strong><br><small>${plan.kind === "booking" ? "演示预约" : "演示报名"} · ${plan.date} · ${plan.time}</small></span><button type="button" class="text-button" data-cancel="${index}">取消</button></div>`).join("")}</div>`
      : '<p>这里会显示在此浏览器中提交的演示预约与报名。</p>'}
    </div>`);
}

function hasPlan(kind, date, time) {
  return plans.some(plan => plan.kind === kind && plan.date === date && plan.time === time);
}

function addPlan(kind, date, time) {
  if (hasPlan(kind, date, time)) return;
  plans = [...plans, { kind, date, time }];
  const stored = saveList(planKey, plans);
  showPlans(stored
    ? (kind === "booking" ? "演示预约已保存，没有产生费用。" : "演示报名已保存，没有产生费用。")
    : "演示安排已确认。浏览器当前无法保存，刷新后会清除。");
}

function toggleFavorite(button) {
  const id = button.dataset.favorite;
  const active = !saved.has(id);
  if (active) saved.add(id);
  else saved.delete(id);
  const stored = saveList(favoriteKey, [...saved]);
  button.setAttribute("aria-pressed", String(active));
  button.setAttribute("aria-label", `${active ? "取消收藏" : "收藏"}${findPlace(id).name}`);
  showToast(stored ? (active ? "已加入收藏" : "已取消收藏") : "收藏已更新，刷新后会清除");
}

document.addEventListener("click", event => {
  const target = event.target.closest("button, a[data-filter]");
  if (!target) return;
  const data = target.dataset;
  if (data.filter) {
    if (target.matches("a")) {
      search.value = "";
      state.query = "";
    }
    state.filter = data.filter;
    renderPlaces();
  } else if (data.view) {
    state.view = data.view;
    renderPlaces();
  } else if (data.marker) {
    state.marker = data.marker;
    document.querySelectorAll("[data-marker]").forEach(marker => {
      marker.setAttribute("aria-pressed", String(marker.dataset.marker === state.marker));
    });
    document.querySelector("#map-place").innerHTML = placeCard(findPlace(state.marker));
  } else if (data.favorite) {
    toggleFavorite(target);
  } else if (data.detail) {
    showPlace(findPlace(data.detail));
  } else if ("book" in data) {
    showBooking();
  } else if ("event" in data) {
    showEvent();
  } else if ("register" in data) {
    addPlan("event", eventDay, "15:00");
  } else if ("openSaved" in data) {
    showSaved();
  } else if ("openPlans" in data) {
    showPlans();
  } else if ("cancel" in data) {
    plans = plans.filter((_, index) => index !== Number(data.cancel));
    const stored = saveList(planKey, plans);
    showPlans(stored ? "已取消。" : "已在本页取消，浏览器未保存此次更改。");
  } else if ("close" in data) {
    panel.close();
  }
});
search.addEventListener("input", () => {
  state.query = search.value.trim();
  renderPlaces();
});
search.form.addEventListener("submit", event => event.preventDefault());
panel.addEventListener("click", event => {
  if (event.target === panel) panel.close();
});
panel.addEventListener("close", () => {
  if (returnFocus?.isConnected) returnFocus.focus();
});
panel.addEventListener("submit", event => {
  if (!event.target.matches("[data-reservation]")) return;
  event.preventDefault();
  const data = new FormData(event.target);
  const date = data.get("date");
  const time = data.get("time");
  if (!dates.some(option => option.id === date) || !times.includes(time)) return;
  addPlan("booking", date, time);
});

renderPlaces();
