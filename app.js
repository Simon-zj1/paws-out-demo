const iconPaths = {
  paw: '<ellipse cx="5.8" cy="8.2" rx="2.1" ry="2.8" transform="rotate(-25 5.8 8.2)"/><ellipse cx="10.2" cy="5.6" rx="2" ry="2.8" transform="rotate(-10 10.2 5.6)"/><ellipse cx="15" cy="5.6" rx="2" ry="2.8" transform="rotate(14 15 5.6)"/><ellipse cx="19.1" cy="8.7" rx="2" ry="2.6" transform="rotate(29 19.1 8.7)"/><path d="M12.2 10.5c2.1 0 3.1 2.4 5.3 4.4 2.1 2 1.1 5.4-1.5 5.3-1.5 0-2.7-1-3.8-1s-2.4 1-3.9 1c-2.5 0-3.5-3.2-1.4-5.3 2.1-2 3.1-4.4 5.3-4.4Z"/>',
  pin: '<path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  heart: '<path d="M20.8 8.6c0 4.3-8.8 9.5-8.8 9.5s-8.8-5.2-8.8-9.5a4.4 4.4 0 0 1 8.8-.9 4.4 4.4 0 0 1 8.8.9Z"/>',
  trees: '<path d="M3 17h12l-3-4h2l-5-8-5 8h2zM9 17v4m8-4h4l-2.8-4H20L16 6l-1.5 2.5M17 17v4"/>',
  store: '<path d="M4 10v10h16V10M3 10l2-6h14l2 6M3 10c0 3 4 3 4 0 0 3 5 3 5 0 0 3 5 3 5 0 0 3 4 3 4 0M10 20v-5h4v5"/>',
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

const times = ["10:00", "12:00", "14:00", "16:00"];
const localToday = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Shanghai", dateStyle: "short" }).format(new Date());
const chinaCalendarDay = new Date(`${localToday}T00:00:00Z`);
const dayText = new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric", weekday: "long", timeZone: "UTC" });
const dates = Array.from({ length: 7 }, (_, index) => {
  const date = new Date(chinaCalendarDay);
  date.setUTCDate(date.getUTCDate() + index + 1);
  return { id: date.toISOString().slice(0, 10), label: dayText.format(date) };
});
const eventDate = new Date(chinaCalendarDay);
eventDate.setUTCDate(eventDate.getUTCDate() + ((6 - eventDate.getUTCDay() + 7) % 7 || 7));
const eventDay = eventDate.toISOString().slice(0, 10);
const eventTitle = "周末草地交友局";
const eventLabel = `${dayText.format(eventDate)} · 15:00–16:30`;
const eventTime = document.querySelector("#event-date-label");
eventTime.textContent = eventLabel;
eventTime.dateTime = `${eventDay}T15:00:00+08:00`;
const eventCapacity = 12;

function readStored(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}
function readList(key) {
  const value = readStored(key);
  return Array.isArray(value) ? value : [];
}
function saveStored(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
const favoriteKey = "paws-out-favorites-v1";
const planKey = "paws-out-plans-v1";
const dogKey = "paws-out-dog-v1";
const feedbackKey = "paws-out-visit-feedback-v1";
const feedbackLabels = { allowed: "顺利进入", denied: "被拒绝", changed: "规则有变化" };
function measurement(value, min, max) {
  const number = Number(value);
  return number >= min && number <= max ? number : null;
}
function normalizeDog(value) {
  if (!value || !Object.hasOwn(dogSizes, value.size)) return null;
  return {
    name: typeof value.name === "string" ? value.name.trim().slice(0, 20) : "",
    size: value.size,
    weight: measurement(value.weight, .5, 130),
    height: measurement(value.height, 5, 120)
  };
}
let dog = normalizeDog(readStored(dogKey));
const feedback = new Map(readList(feedbackKey).filter(entry =>
  findPlace(entry?.id) && Object.hasOwn(feedbackLabels, entry.outcome)
).map(entry => [entry.id, entry.outcome]));
const saved = new Set(readList(favoriteKey).filter(id => findPlace(id)));
let plans = readList(planKey).filter(plan =>
  plan && /^\d{4}-\d{2}-\d{2}$/.test(plan.date) && (
    (plan.kind === "booking" && times.includes(plan.time)) ||
    (plan.kind === "event" && plan.time === "15:00")
  )
);
const state = { filter: "all", query: "", district: "", quick: new Set(dog ? ["match"] : []), carrier: false, view: "list", marker: null };
const results = document.querySelector("#place-results");
const search = document.querySelector("#place-search");
const district = document.querySelector("#place-district");
const outingCarrier = document.querySelector("#outing-carrier");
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

function accessForCurrentOuting(place) {
  return evaluateAccess(place, dog, { indoors: state.quick.has("indoor"), carrier: state.carrier });
}

function accessLine(place) {
  const access = accessForCurrentOuting(place);
  return access ? `<div class="access ${access.status}"><strong>${access.label}</strong><small>${access.reason}</small></div>` : "";
}

function photoCredit(photo) {
  if (!photo) return "";
  return `<p class="photo-credit">实拍 ${photo.year} · <a href="${photo.url}" title="${photo.title}" target="_blank" rel="noopener">${photo.author} / Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/${photo.license}/" target="_blank" rel="noopener">CC BY-SA ${photo.license}</a> · 缩放，封面裁切</p>`;
}

const mapThumbnails = new Map();

function mapThumbnail(place) {
  if (mapThumbnails.has(place.id)) return mapThumbnails.get(place.id);
  const canvas = document.createElement("canvas");
  canvas.width = 680;
  canvas.height = 314;
  const context = canvas.getContext("2d");
  const [mapX, mapY] = place.point;
  const x = 408;
  const y = 142;
  context.fillStyle = "#e6eae3";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.save();
  context.translate(x, y);
  context.scale(1.45, 1.45);
  context.translate(-mapX * 6.4, -mapY * 3.6);
  paintMap(context, false);
  context.restore();
  context.beginPath();
  context.arc(x, y + 26, 42, 0, Math.PI * 2);
  context.fillStyle = "#53655a20";
  context.fill();
  context.beginPath();
  context.moveTo(x, y + 30);
  context.bezierCurveTo(x - 48, y - 8, x - 26, y - 35, x, y - 35);
  context.bezierCurveTo(x + 26, y - 35, x + 48, y - 8, x, y + 30);
  context.fillStyle = "#405248";
  context.fill();
  context.lineWidth = 3;
  context.strokeStyle = "#fffdf8";
  context.stroke();
  context.beginPath();
  context.arc(x, y - 11, 8, 0, Math.PI * 2);
  context.fillStyle = "#fffdf8";
  context.fill();
  const image = canvas.toDataURL("image/png");
  mapThumbnails.set(place.id, image);
  return image;
}

function placeImage(place) {
  if (place.photo) {
    const crop = place.photo.crop ? ` style="object-position:${place.photo.crop}"` : "";
    return `<img src="assets/${place.photo.file}" loading="lazy" alt="${place.photo.alt}"${crop}>`;
  }
  if (place.source) return `<img src="${mapThumbnail(place)}" width="680" height="314" alt="${place.name}在${place.district}的区位示意图">`;
  return `<img src="assets/${place.id}.jpg" width="960" height="640" loading="lazy" alt="${place.imageAlt}">`;
}

function mapPreviewCaption(place) {
  if (!place.source || place.photo) return "";
  return `<p class="map-preview-caption"><span>区位示意</span><small>${place.address}</small></p>`;
}

function placeCard(place) {
  const provenance = place.source
    ? `<p class="source-line">公开资料查阅于 ${sourceChecked}</p>`
    : "";
  return `<article class="place-card">
    <div class="place-image">
      ${placeImage(place)}
      ${mapPreviewCaption(place)}
      <span class="place-type"><span class="source-chip">${place.type}</span><span class="source-chip ${place.source ? "public" : "demo"}">${place.source ? "公开来源" : "演示地点"}</span></span>
      ${favoriteButton(place)}
    </div>
    <div class="place-card-body">
      <h3>${place.name}</h3>
      <p class="place-meta">${icon("pin")} ${place.district} · ${place.hours}</p>
      ${accessLine(place)}
      <div class="place-tags">${place.tags.map(tag => `<span>${tag}</span>`).join("")}</div>
      ${provenance}
      ${photoCredit(place.photo)}
      <div class="place-card-foot">
        <strong>${place.cost}</strong>
        <button type="button" class="text-button" data-detail="${place.id}">${place.id === "pool" ? "选时段" : "看详情"}</button>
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
  paintMap(ctx, true);
}

function paintMap(ctx, labelled) {
  ctx.fillStyle = "#e6eae3";
  ctx.fillRect(0, 0, 640, 360);

  const parks = [
    [22, 45, 114, 72], [93, 215, 97, 76], [236, 263, 61, 61],
    [442, 67, 83, 83], [483, 231, 129, 73], [540, 18, 99, 37]
  ];
  ctx.fillStyle = "#d6e1d4";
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
  ctx.strokeStyle = "#faf9f4";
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
  ctx.strokeStyle = "#c5d5d7";
  ctx.stroke();

  if (!labelled) return;
  ctx.font = "13px sans-serif";
  ctx.fillStyle = "#46624d";
  ctx.fillText("花都", 119, 46);
  ctx.fillText("白云", 263, 93);
  ctx.fillText("越秀", 90, 188);
  ctx.fillText("天河", 526, 119);
  ctx.fillText("黄埔", 552, 51);
  ctx.fillText("海珠", 104, 280);
  ctx.fillText("番禺", 353, 286);
  ctx.fillText("南沙", 535, 330);
  ctx.fillStyle = "#466e71";
  ctx.fillText("珠江", 406, 238);
}

let mapObserver;
function updateProfileSummary() {
  const summary = document.querySelector("#pet-summary");
  const hint = document.querySelector("#pet-hint");
  document.querySelector("#profile-button").textContent = dog ? "编辑档案" : "添加狗狗";
  summary.textContent = dog
    ? [dog.name || "我的狗狗", dogSizes[dog.size], dog.weight && `${dog.weight} kg`, dog.height && `肩高 ${dog.height} cm`].filter(Boolean).join(" · ")
    : "按你家狗狗匹配";
  hint.textContent = dog ? "地点卡会说明体型匹配和入场条件。" : "保存体型后，地点卡会显示准入条件。";
}

function matchesQuickFilters(place) {
  return [...state.quick].every(key => {
    if (key === "public") return Boolean(place.source);
    if (key === "match") return true;
    return place.features.includes(key);
  });
}

const matchGroups = [
  ["match", "符合条件"],
  ["conditional", "满足额外条件后可去"],
  ["unknown", "规则或资料待确认"],
  ["mismatch", "当前条件不符"]
];

function renderResultList(visible, groupResults) {
  if (!groupResults) return `<div class="place-grid">${visible.map(placeCard).join("")}</div>`;
  const groups = new Map(matchGroups.map(([key]) => [key, []]));
  visible.forEach(place => groups.get(accessForCurrentOuting(place).status).push(place));
  const help = groups.get("match").length ? "" : '<p class="result-advice">目前没有可直接进入的地点。下面列出了需要准备的条件、待确认项及其他可选范围。</p>';
  return help + matchGroups.map(([key, label]) => {
    const items = groups.get(key);
    return items.length
      ? `<section class="result-group ${key}" aria-label="${label}"><h3 class="result-group-title">${label} <span>${items.length} 个</span></h3><div class="place-grid">${items.map(placeCard).join("")}</div></section>`
      : "";
  }).join("");
}

function renderPlaces() {
  mapObserver?.disconnect();
  const visible = places.filter(place => {
    return (state.filter === "all" || place.category === state.filter)
      && (!state.district || state.district === place.district)
      && matchesPlaceSearch(place, state.query)
      && matchesQuickFilters(place);
  });
  updateProfileSummary();
  const publicCount = visible.filter(place => place.source).length;
  const groupResults = Boolean(dog) && state.quick.has("match");
  const directCount = groupResults ? visible.filter(place => accessForCurrentOuting(place).status === "match").length : null;
  document.querySelector("#result-count").textContent = groupResults
    ? `${visible.length} 个候选地点 · ${directCount} 个符合条件`
    : `${visible.length} 个地点 · ${publicCount} 个有公开来源`;
  document.querySelectorAll("button[data-filter]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === state.filter));
  });
  document.querySelectorAll("[data-view]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.view === state.view));
  });
  document.querySelectorAll("[data-quick]").forEach(button => {
    const key = button.dataset.quick;
    button.hidden = key === "match" && !dog;
    button.setAttribute("aria-pressed", String(state.quick.has(key)));
  });
  if (!visible.length) {
    results.innerHTML = '<div class="empty"><p>当前城区、关键词和设施筛选下没有候选地点。可以换个城区，或放宽其中一个条件。</p></div>';
    return;
  }
  if (state.view === "list") {
    results.innerHTML = renderResultList(visible, groupResults);
    return;
  }
  if (!visible.some(place => place.id === state.marker)) state.marker = visible[0].id;
  results.innerHTML = `<div class="map-layout">
    <div class="map" role="group" aria-label="广州地点示意图">
      <canvas aria-hidden="true"></canvas>
      ${visible.map(place => `<button type="button" class="map-marker" data-marker="${place.id}" style="left:${place.point[0]}%;top:${place.point[1]}%" aria-label="${place.name}" aria-pressed="${place.id === state.marker}">${icon(place.icon)}</button>`).join("")}
      <span class="map-note">广州城区示意 · 实际位置见高德地图</span>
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

function showProfile() {
  showPanel(`<div class="panel-body">
    <h2 id="panel-title">我的狗狗</h2>
    <p>选择体型即可开始。补填肩高和体重，可核对按厘米或公斤限制入场的地点。</p>
    <form data-dog-form>
      <div class="form-row">
        <label>名字（选填）<input name="name" maxlength="20" placeholder="例如豆包"></label>
        <label>体型<select name="size" aria-label="体型" required>
          <option value="">请选择</option>
          ${Object.entries(dogSizes).map(([value, label]) => `<option value="${value}">${label}</option>`).join("")}
        </select></label>
      </div>
      <div class="form-row">
        <label>体重 kg（选填）<input name="weight" type="number" min=".5" max="130" step=".1" inputmode="decimal"></label>
        <label>肩高 cm（选填）<input name="height" type="number" min="5" max="120" step=".1" inputmode="decimal"></label>
      </div>
      <p class="demo-note">档案保存在当前浏览器。</p>
      <div class="panel-actions">
        <button type="submit" class="button button-primary">保存并匹配</button>
        ${dog ? '<button type="button" class="text-button" data-remove-dog>清除档案</button>' : ""}
      </div>
    </form>
  </div>`);
  const inputs = content.querySelector("form").elements;
  if (dog) {
    inputs.namedItem("name").value = dog.name;
    inputs.namedItem("size").value = dog.size;
    inputs.namedItem("weight").value = dog.weight ?? "";
    inputs.namedItem("height").value = dog.height ?? "";
  }
}

function updateVisitFeedback(place, message) {
  const outcome = feedback.get(place.id);
  content.querySelectorAll("[data-feedback]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.feedback === outcome));
  });
  content.querySelector("#visit-status").textContent = message || (outcome ? `你上次记录了「${feedbackLabels[outcome]}」。` : "");
}

function showPlace(place) {
  if (!place) return;
  const source = place.source;
  const mapLink = `https://uri.amap.com/search?keyword=${encodeURIComponent(place.district + " " + place.name)}&city=440100`;
  const cover = place.photo
    ? `<img class="panel-cover verified-photo" src="assets/${place.photo.file}" alt="${place.photo.alt}">`
    : source ? `<div class="panel-map-preview">${placeImage(place)}${mapPreviewCaption(place)}</div>`
    : `<img class="panel-cover" src="assets/${place.id}.jpg" alt="${place.imageAlt}">`;
  showPanel(`
    ${cover}
    <div class="panel-body">
      <h2 id="panel-title">${place.name}</h2>
      <p class="place-meta">${icon("pin")} ${place.district} · ${place.hours}</p>
      ${photoCredit(place.photo)}
      ${accessLine(place)}
      ${factList(place.facts)}
      ${source ? `<p class="demo-note">${sourceChecked} 查阅公开资料。入场以场地方当天的公告和入口标识为准。</p>
        <div class="source-actions">
          <a class="text-button" href="${source.url}" target="_blank" rel="noopener">${source.name}</a>
          ${place.supporting ? `<a class="text-button" href="${place.supporting.url}" target="_blank" rel="noopener">${place.supporting.name}</a>` : ""}
          <a class="text-button" href="${mapLink}" target="_blank" rel="noopener">在高德地图中查看</a>
        </div>
        <section class="visit-feedback" aria-labelledby="visit-title">
          <h3 id="visit-title">这次顺利带狗进门了吗？</h3>
          <div class="filters" role="group" aria-label="记录入场情况">
            ${Object.entries(feedbackLabels).map(([value, label]) => `<button type="button" aria-pressed="false" data-feedback="${value}" data-place="${place.id}">${label}</button>`).join("")}
          </div>
          <p class="demo-note">反馈保存在当前浏览器。</p><p id="visit-status" role="status"></p>
        </section>` : '<p class="demo-note">演示地点，营业时间、规则和费用均为示例。</p>'}
      ${place.id === "pool" ? '<button type="button" class="button button-primary" data-book>选择日期与时段</button>' : ""}
    </div>`);
  if (source) updateVisitFeedback(place);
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
    <img class="panel-cover" src="assets/lawn-gathering.jpg" alt="宠友和两只小狗在草坪野餐">
    <div class="panel-body">
      <h2 id="panel-title">${eventTitle}</h2>
      <p>${eventLabel}</p>
      ${factList([
        ["集合地点", "海珠区 · 风铃草地公园围栏活动区入口（演示地点）"],
        ["活动流程", "15:00 集合，按犬只体型分组。散步、嗅闻游戏和合影后于 16:30 结束。"],
        ["演示名额", `${eventCapacity} 只 · 你已在当前浏览器报名 ${Number(registered)} 只`],
        ["参加要求", "主人全程陪同，随身带犬证和免疫凭证、牵引绳、饮水及拾便袋。"],
        ["遇雨安排", "活动延期，可在「我的安排」取消演示报名。"],
        ["示例费用", "¥39 / 只，含场地和组织服务。"]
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
      ? `<div class="panel-list">${items.map(place => `<div class="panel-item"><span><strong>${place.name}</strong><br><small>${place.district}</small></span><button type="button" class="text-button" data-detail="${place.id}">看详情</button></div>`).join("")}</div>`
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

function renderEventCapacity() {
  const registered = hasPlan("event", eventDay, "15:00");
  document.querySelector("#event-capacity").textContent = `演示剩余名额 ${eventCapacity - Number(registered)} / ${eventCapacity}`;
}

function addPlan(kind, date, time) {
  if (hasPlan(kind, date, time)) return;
  plans = [...plans, { kind, date, time }];
  const stored = saveStored(planKey, plans);
  renderEventCapacity();
  showPlans(stored
    ? (kind === "booking" ? "演示预约已保存，没有产生费用。" : "演示报名已保存，没有产生费用。")
    : "演示安排已确认。浏览器当前无法保存，刷新后会清除。");
}

function toggleFavorite(button) {
  const id = button.dataset.favorite;
  const active = !saved.has(id);
  if (active) saved.add(id);
  else saved.delete(id);
  const stored = saveStored(favoriteKey, [...saved]);
  button.setAttribute("aria-pressed", String(active));
  button.setAttribute("aria-label", `${active ? "取消收藏" : "收藏"}${findPlace(id).name}`);
  showToast(stored ? (active ? "已加入收藏" : "已取消收藏") : "收藏已更新，刷新后会清除");
}

function resetFilters() {
  state.filter = "all";
  state.query = "";
  state.district = "";
  state.quick.clear();
  search.value = "";
  district.value = "";
}

document.addEventListener("click", event => {
  const target = event.target.closest("button, a[data-filter]");
  if (!target) return;
  const data = target.dataset;
  if (data.filter) {
    if (target.matches("a")) {
      const matched = state.quick.has("match");
      resetFilters();
      if (matched) state.quick.add("match");
    }
    state.filter = data.filter;
    renderPlaces();
  } else if (data.quick) {
    if (state.quick.has(data.quick)) state.quick.delete(data.quick);
    else state.quick.add(data.quick);
    renderPlaces();
  } else if ("clearFilters" in data) {
    resetFilters();
    renderPlaces();
    search.focus();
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
  } else if ("openDog" in data) {
    showProfile();
  } else if ("removeDog" in data) {
    dog = null;
    state.quick.delete("match");
    const stored = saveStored(dogKey, null);
    renderPlaces();
    panel.close();
    showToast(stored ? "档案已清除" : "档案已在本页清除，浏览器未保存此次更改");
  } else if (data.feedback && Object.hasOwn(feedbackLabels, data.feedback)) {
    const place = findPlace(data.place);
    if (!place?.source) return;
    feedback.set(place.id, data.feedback);
    const stored = saveStored(feedbackKey, [...feedback].map(([id, outcome]) => ({ id, outcome })));
    updateVisitFeedback(place, `${stored ? "已保存在当前浏览器" : "已记录在当前页面"} · ${feedbackLabels[data.feedback]}`);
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
    const stored = saveStored(planKey, plans);
    renderEventCapacity();
    showPlans(stored ? "已取消。" : "已在本页取消，浏览器未保存此次更改。");
  } else if ("close" in data) {
    panel.close();
  }
});
search.addEventListener("input", () => {
  state.query = search.value.trim();
  renderPlaces();
});
district.addEventListener("change", () => {
  state.district = district.value;
  renderPlaces();
});
outingCarrier.addEventListener("change", () => {
  state.carrier = outingCarrier.checked;
  renderPlaces();
});
search.form.addEventListener("submit", event => event.preventDefault());
panel.addEventListener("click", event => {
  if (event.target === panel) panel.close();
});
panel.addEventListener("close", () => {
  if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
});
panel.addEventListener("submit", event => {
  if (event.target.matches("[data-dog-form]")) {
    event.preventDefault();
    const profile = normalizeDog(Object.fromEntries(new FormData(event.target)));
    if (!profile) return;
    const firstProfile = !dog;
    dog = profile;
    if (firstProfile) state.quick.add("match");
    const stored = saveStored(dogKey, dog);
    renderPlaces();
    returnFocus = document.querySelector("#profile-button");
    panel.close();
    document.querySelector("#places").scrollIntoView();
    showToast(stored ? "档案已保存，已按体型匹配" : "已应用匹配，档案刷新后会清除");
    return;
  }
  if (!event.target.matches("[data-reservation]")) return;
  event.preventDefault();
  const data = new FormData(event.target);
  const date = data.get("date");
  const time = data.get("time");
  if (!dates.some(option => option.id === date) || !times.includes(time)) return;
  addPlan("booking", date, time);
});

renderPlaces();
renderEventCapacity();
