const dogSizes = { small: "小型犬", medium: "中型犬", large: "大型犬" };
const sourceChecked = "2026-12-30";
const guangzhouGuide = {
  name: "广州市政府门户 · 市文广旅局出游指南",
  url: "https://www.gz.gov.cn/zlgz/gzly/lyxl/content/post_11105413.html"
};
const panyuGuide = {
  name: "南方+ · 番禺宠物友好地图报道",
  url: "https://static.nfnews.com/content/202605/11/c12416134.html"
};
const baiyunReport = {
  name: "羊城晚报 · 商场携宠规则走访",
  url: "https://ep.ycwb.com/epaper/ycwb/html/2026-04/15/content_2979_748338.htm"
};

const places = [
  {
    id: "changling-park", category: "park", type: "户外公园", icon: "trees",
    name: "长岭现代农业公园", district: "黄埔区", address: "长岭街道 · 长岭现代农业公园",
    tags: ["曾办携宠活动", "日常准入待确认"], cost: "日常费用看公园公告", hours: "日常开放时段待确认",
    features: [], sizeRule: { unlisted: true },
    source: { name: "黄埔区人民政府 · 华南宠物嘉年华报道", url: "https://www.hp.gov.cn/xwzx/zwyw/content/post_11120733.html" },
    photo: {
      file: "gz-hp-changling.jpg", alt: "广州黄埔长岭现代农业公园花田实拍", crop: "50% 71%",
      title: "Guangzhou Municipality Huangpu District Changling Modern Agricultural Park 20220209-15",
      author: "中少", year: "2022", license: "4.0",
      url: "https://commons.wikimedia.org/wiki/File:Guangzhou_Municipality_Huangpu_District_Changling_Modern_Agricultural_Park_20220209-15.jpg"
    },
    facts: [
      ["公开记录", "黄埔区政府报道，公园在 2026 年 11 月 21–22 日举办华南宠物嘉年华，活动期间有携宠体验。"],
      ["日常准入", "这条公开记录针对已结束的活动。日常是否可以带狗、允许进入哪些区域，请查当天公园公告。"]
    ],
    point: [87, 23]
  },
  {
    id: "huangpu-joy", category: "mall", type: "商场", icon: "store",
    name: "广州黄埔大悦汇", district: "黄埔区", address: "科学大道 46 号 · 神舟路地铁站",
    tags: ["攻略提及携宠电梯", "室内范围待确认"], cost: "门店消费另计", hours: "门店时段各异",
    features: [], sizeRule: { unlisted: true },
    source: { name: "公开探店攻略 · 黄埔大悦汇", url: "https://www.sohu.com/a/963587281_121117451" },
    photo: {
      file: "gz-hp-joy.jpg", alt: "神舟路站连接的广州黄埔大悦汇四号门实拍",
      title: "Gate 4 of Guangzhou Huangpu JOY CITY, Shenzhoulu Station, Guangzhou Metro 20260118",
      author: "Jasonjiang.1998", year: "2026", license: "4.0",
      url: "https://commons.wikimedia.org/wiki/File:Gate_4_of_Guangzhou_Huangpu_JOY_CITY,_Shenzhoulu_Station,_Guangzhou_Metro_20260118.jpg"
    },
    facts: [
      ["公开记录", "探店攻略提到带宠物乘坐商场电梯，并标注神舟路站为就近交通。"],
      ["待确认", "攻略没有列出肩高、体重、包笼或可进入的楼层与门店。请出发前向商场确认。"],
      ["现场照片", "图片为与神舟路站相连的商场四号门，携宠入口以现场标识为准。"]
    ],
    point: [73, 37]
  },
  {
    id: "lilico", category: "cafe", type: "宠物友好咖啡店", icon: "coffee",
    name: "lilico coffee", district: "黄埔区", address: "长岭街道 · 黄麻村口登山步道旁",
    tags: ["店主介绍携宠服务", "室内规则待确认"], cost: "以门店为准", hours: "出发前查门店营业时间",
    features: [], sizeRule: { unlisted: true },
    source: { name: "广州日报 · 黄埔咖啡店走访", url: "https://huacheng.gz-cmc.com/pages/2026/05/14/0e998be287f441389765d14c62cdc2de.html" },
    facts: [
      ["公开记录", "广州日报采访店主时提到门店接待带狗顾客，并介绍了为狗狗准备的点心。"],
      ["待确认", "报道未明确哪些区域可携宠、是否需要包笼或是否有限重。去之前先问店家。"]
    ],
    point: [96, 31]
  },
  {
    id: "huangpu-chuangye", category: "park", type: "户外公园", icon: "trees",
    name: "黄埔创业公园", district: "黄埔区", address: "水西路与香雪三路交叉口",
    tags: ["环湖步道", "免费开放", "入园规则待核对"], cost: "公开指南列为免费开放", hours: "开放时间看现场",
    features: ["free"], sizeRule: { unlisted: true },
    source: { name: "广州本地宝 · 创业公园出游指南", url: "https://gz.bendibao.com/tour/2024318/ly349384.shtml" },
    supporting: { name: "黄埔区人民政府 · 创业公园介绍", url: "https://www.hp.gov.cn/xwzx/bmdt/content/post_8861764.html" },
    facts: [
      ["公开记录", "本地出游指南把创业公园列为可遛狗的户外场地。黄埔区政府另有园内樱花的报道。"],
      ["待确认", "具体允许携宠的入口、活动范围和犬只体型暂未查到管理方说明，请以入口公告为准。"]
    ],
    point: [77, 18]
  },
  {
    id: "hongcheng", category: "park", type: "遛狗公园", icon: "trees",
    name: "宏城公园", district: "越秀区", address: "二沙岛 · 宏城公园草坪",
    tags: ["临江草坪", "免费开放", "文明牵引"], cost: "免费开放", hours: "开放时间看现场",
    features: ["free"], sizeRule: { unlisted: true },
    source: guangzhouGuide,
    photo: {
      file: "gz-hongcheng.jpg", alt: "从宏城公园正门看广州塔",
      title: "Guangzhou TV &amp; Sightseeing Tower", author: "Kxx", year: "2010", license: "3.0",
      url: "https://commons.wikimedia.org/wiki/File:Guangzhou_TV_%26_Sightseeing_Tower.jpg"
    },
    facts: [
      ["推荐范围", "市文广旅局指南推荐二沙岛的临江草坪，提醒牵引并绕开儿童游乐区。"],
      ["犬只体型", "公开指南未列出体型限制。出发前留意公园当天公告及入口标识。"],
      ["到达方式", "指南推荐从 APM 海心沙站 A 口步行前往。"]
    ],
    point: [29, 57]
  },
  {
    id: "parc-central", category: "mall", type: "宠物友好商场", icon: "store",
    name: "天环广场", district: "天河区", address: "天河路 · 体育西路商圈",
    tags: ["肩高 ≤40 cm", "室内手抱或用车包", "有宠物车租借"], cost: "租借详情问礼宾台", hours: "门店时段各异",
    features: ["indoor"], sizeRule: { maxHeight: 40 }, indoor: "carry-or-contained",
    conditions: "宠物满 2 个月，已接种狂犬疫苗并完成登记。具体店铺规则另查。",
    outdoor: "户外区域可牵引步行，仍须符合肩高及证照要求。",
    source: guangzhouGuide,
    photo: {
      file: "gz-parc-central.jpg", alt: "广州天环广场室外广场",
      title: "PARC CENTRAL", author: "WKDx417", year: "2016", license: "4.0",
      url: "https://commons.wikimedia.org/wiki/File:PARC_CENTRAL.jpg"
    },
    facts: [
      ["体型证照", "肩高 ≤40 cm，满 2 个月，并已接种狂犬疫苗及完成登记。"],
      ["室内外", "户外可牵引步行。进入室内时手抱，或使用能容纳宠物的推车、宠物包。"],
      ["现场设施", "指南列出 L1、B2 礼宾台的宠物车租借及宠物专用电梯。"],
      ["适用范围", "本条整理商场公共区域规则。具体店铺的携宠条件请现场确认。"]
    ],
    point: [57, 55]
  },
  {
    id: "huacheng-pet-park", category: "park", type: "遛狗公园", icon: "trees",
    name: "花城喜市宠物公园", district: "花都区", address: "花城街 · 曙光路与平石西路附近",
    tags: ["免费入园", "牵绳区与放绳区", "有公开开园报道"], cost: "免费入园 · 商业服务另计", hours: "开放时间看现场",
    features: ["free"], sizeRule: { unlisted: true },
    source: { name: "花都区政府门户转载金羊网", url: "https://www.huadu.gov.cn/hdzx/mtkhd/content/post_11169656.html" },
    facts: [
      ["开放信息", "公开报道记录公园于 2026 年 12 月开园，向市民免费开放。"],
      ["活动范围", "公园设有牵绳区及放绳活动区。入园后按区域标识活动。"],
      ["待确认", "报道未列犬只体型、具体开放时段和商业设施开业时间。"]
    ],
    point: [30, 19]
  },
  {
    id: "infinitus", category: "mall", type: "宠物友好商场", icon: "store",
    name: "广州无限极广场", district: "白云区", address: "白云新城 · 无限极广场",
    tags: ["肩高 ≤60 cm", "每人限带一只", "户外宠物乐园"], cost: "租借详情问服务台", hours: "门店时段各异",
    features: ["indoor", "large"], sizeRule: { maxHeight: 60 },
    conditions: "每位顾客限带一只，禁养犬只除外。行走时按现场指引牵绳。",
    source: guangzhouGuide, supporting: baiyunReport,
    photo: {
      file: "gz-infinitus.jpg", alt: "广州白云区无限极广场建筑外观",
      title: "Infinitus Plaza 20220201-07", author: "中少", year: "2022", license: "4.0",
      url: "https://commons.wikimedia.org/wiki/File:Infinitus_Plaza_20220201-07.jpg"
    },
    facts: [
      ["犬只体型", "现场告示的报道写明，宠物肩高 ≤60 cm，每位顾客限带一只，禁养犬只除外。"],
      ["区分区域", "可查询商场公共区域及户外爱宠奇遇堡。具体店铺、宠物乐园时段及现场牵引要求另查。"],
      ["现场设施", "市文广旅局指南列有宠物车、饮水碗及牵引绳租借服务。"]
    ],
    point: [30, 36]
  },
  {
    id: "university-lake", category: "park", type: "遛狗公园", icon: "trees",
    name: "广州大学城中心湖公园", district: "番禺区", address: "大学城 · 中心湖周边",
    tags: ["湖边草坪", "媒体记录有人遛狗", "准入规则待查"], cost: "以现场为准", hours: "开放时间看现场",
    features: [], sizeRule: { unlisted: true },
    source: panyuGuide,
    photo: {
      file: "gz-university-lake.jpg", alt: "广州大学城中心湖公园湖景",
      title: "Lake View, Guangzhou Higher Education Mega Center Central Lake Park 20251025-B",
      author: "Jasonjiang.1998", year: "2025", license: "4.0",
      url: "https://commons.wikimedia.org/wiki/File:Lake_View,_Guangzhou_Higher_Education_Mega_Center_Central_Lake_Park_20251025-B.jpg"
    },
    facts: [
      ["报道范围", "媒体提到中心湖边的草坪有人带狗散步。"],
      ["准入待确认", "暂未查到公园方公布的具体携宠区域、体型条件或进入时段。出发前看入口及管理方公告。"]
    ],
    point: [73, 69]
  },
  {
    id: "daguan", category: "park", type: "遛狗公园", icon: "trees",
    name: "大观湿地公园北门草坪", district: "天河区", address: "北门草坪 · 天河智慧城站一带",
    tags: ["北门草坪", "免费开放", "窄栈道留意牵引"], cost: "免费开放", hours: "开放时间看现场",
    features: ["free"], sizeRule: { unlisted: true }, source: guangzhouGuide,
    facts: [
      ["推荐范围", "市文广旅局指南推荐北门草坪。指南提醒走窄栈道时留意牵引。"],
      ["到达方式", "从地铁 21 号线天河智慧城站 B 口步行可达。"],
      ["待确认", "公开指南未给出全园准入范围或犬只体型限制。"]
    ],
    point: [84, 40]
  },
  {
    id: "jingxi", category: "park", type: "遛狗公园", icon: "trees",
    name: "京溪生态公园", district: "白云区", address: "京溪街道 · 山林步道",
    tags: ["林间步道", "自备饮水", "体型规则待确认"], cost: "费用以现场为准", hours: "开放时间看现场",
    features: [], sizeRule: { unlisted: true }, source: guangzhouGuide,
    facts: [
      ["地点特点", "市文广旅局指南推荐这里的山林步道，并提醒自备饮水。"],
      ["待确认", "指南未列犬只体型、各入口准入时段或停车安排。"]
    ],
    point: [53, 29]
  },
  {
    id: "huangshanlu", category: "park", type: "遛狗公园", icon: "trees",
    name: "黄山鲁森林公园", district: "南沙区", address: "黄山鲁森林公园 · 白水湖一带",
    tags: ["白水湖草坪", "山林步道", "全程牵引"], cost: "费用以现场为准", hours: "开放时间看现场",
    features: [], sizeRule: { unlisted: true }, source: guangzhouGuide,
    facts: [
      ["推荐范围", "市文广旅局指南介绍白水湖草坪和徒步路线，并提醒全程牵引。"],
      ["待确认", "犬只体型、具体入口及当天准入请看公园公告。"]
    ],
    point: [77, 88]
  },
  {
    id: "sihai", category: "mall", type: "宠物友好商场", icon: "store",
    name: "番禺四海城", district: "番禺区", address: "长隆万博商圈 · 四海城",
    tags: ["报道提及中小型宠物", "室内需牵引", "门店规则各异"], cost: "费用以门店为准", hours: "门店时段各异",
    features: ["indoor"], sizeRule: { allowed: ["small", "medium"] },
    conditions: "报道提到中小型宠物可牵引进入公共室内空间。到店请核对当天规则。",
    source: panyuGuide,
    facts: [
      ["室内规则", "南方+ 报道提到中小型宠物可牵引下地。具体年龄、肩高和体重阈值未列明。"],
      ["大型犬", "报道只提中小型宠物；大型犬携宠范围请向商场咨询。"],
      ["适用范围", "此处按报道整理商场公共区域，具体店铺请单独核对。"]
    ],
    point: [46, 79]
  },
  {
    id: "w-guangzhou", category: "stay", type: "宠物友好酒店", icon: "store",
    name: "广州 W 酒店", district: "天河区", address: "珠江新城 · 冼村路 26 号",
    tags: ["体重 ≤18 kg", "每间最多两只", "需证件和疫苗记录"], cost: "清洁费 ¥1,000 / 间", hours: "入住日期及房型以酒店为准",
    features: [], sizeRule: { maxWeight: 18 },
    conditions: "入住需要宠物证件和疫苗记录，房间另收清洁费。公共区域政策请问酒店。",
    source: { name: "万豪官网 · 广州 W 酒店", url: "https://www.marriott.com/en-us/hotels/canwg-w-guangzhou/overview/" },
    facts: [
      ["重量及数量", "官网写明单只宠物最多 18 kg，每间客房最多两只。"],
      ["入住材料", "需要宠物证件和疫苗记录。可携宠房型、空房及公共区域规则请向酒店确认。"],
      ["公开费用", "官网列出每间客房 ¥1,000 额外清洁费。房费另计。"]
    ],
    point: [72, 53]
  },
  {
    id: "park", category: "park", type: "遛狗公园", icon: "trees",
    name: "风铃草地公园", district: "海珠区", imageAlt: "演示图中边境牧羊犬在草地奔跑",
    tags: ["大型犬可进", "围栏活动区", "有饮水点"], cost: "免费开放", hours: "07:00–20:00",
    features: ["large", "fence", "free"], guidance: "园区步道须牵引，围栏活动区按体型分区。",
    facts: [
      ["犬只体型", "大型犬可进，围栏活动区按体型分区。"],
      ["牵引要求", "园区步道须牵引，进入围栏后按现场指引活动。"],
      ["场地设施", "滨水步道、围栏草地、饮水点和休息长椅。"]
    ],
    point: [36, 68]
  },
  {
    id: "cafe", category: "cafe", type: "宠物友好咖啡店", icon: "coffee",
    name: "小角落咖啡", district: "海珠区", imageAlt: "演示图中柯基在咖啡店露台休息",
    tags: ["露台可携宠", "室内须包笼", "提供水碗"], cost: "无需预约", hours: "10:00–19:00",
    features: ["indoor", "large"], indoor: "carrier",
    outdoor: "各体型犬可牵引进入露台。",
    facts: [
      ["露台", "各体型犬均可进入，狗狗须牵绳。"],
      ["室内", "须使用能完全容纳宠物的封闭宠物包或宠物笼。"],
      ["场地设施", "露台有遮阴，可向店员借用宠物水碗。"]
    ],
    point: [19, 71]
  },
  {
    id: "pool", category: "pool", type: "可预约场地", icon: "ticket",
    name: "蓝汪宠物泳池", district: "番禺区", imageAlt: "演示图中金毛在露天泳池游泳",
    tags: ["中大型犬可进", "泳池独享", "有冲洗区"], cost: "¥89 / 只 · 60 分钟", hours: "10:00–18:00",
    features: ["large"], sizeRule: { allowed: ["medium", "large"] },
    conditions: "提前选时段，主人在池边陪同。",
    facts: [
      ["犬只体型", "中大型犬可进，主人在池边陪同。"],
      ["场地设施", "提供宠物救生衣和自助冲洗区。"],
      ["到场准备", "首次到场请提前 10 分钟登记并领取救生衣。"],
      ["示例价格", "每只 ¥89，独享泳池 60 分钟。"]
    ],
    point: [57, 87]
  }
];

const findPlace = id => places.find(place => place.id === id);
const searchAliases = [
  ["咖啡", "咖啡店", "咖啡馆", "咖啡厅", "cafe", "café", "coffee"],
  ["遛狗", "遛狗公园", "狗狗公园", "狗公园", "宠物公园", "草坪"],
  ["泳池", "游泳", "宠物泳池", "狗狗游泳"],
  ["大型犬", "大狗", "中大型犬"],
  ["宠物商场", "狗狗商场", "宠物友好商场", "商场"],
  ["住宿", "宾馆", "酒店"],
  ["包笼", "宠物包", "宠物笼", "航空箱", "笼子"]
];

const normalizeSearch = text => text.normalize("NFKC").toLocaleLowerCase("zh-CN").trim();

function matchesPlaceSearch(place, query) {
  const searchable = normalizeSearch([
    "广州 狗狗 犬只", place.name, place.district, place.address || "", place.type,
    ...place.tags, ...place.facts.flat()
  ].join(" "));
  return normalizeSearch(query).split(/\s+/).every(term =>
    searchable.includes(term) || searchAliases.some(words =>
      words.includes(term) && words.some(word => searchable.includes(word))
    )
  );
}

function evaluateAccess(place, dog, { indoors, carrier }) {
  if (!dog) return null;
  const rule = place.sizeRule;

  if (rule?.maxHeight) {
    const limit = `肩高上限 ${rule.maxHeight} cm`;
    if (!dog.height) return { status: "unknown", label: "待补肩高", reason: `${limit}。在档案补填肩高后可匹配。` };
    if (dog.height > rule.maxHeight) return { status: "mismatch", label: "超出肩高限制", reason: `档案肩高 ${dog.height} cm，${limit}。` };
  }
  if (rule?.maxWeight) {
    const limit = `单只体重上限 ${rule.maxWeight} kg`;
    if (!dog.weight) return { status: "unknown", label: "待补体重", reason: `${limit}。在档案补填体重后可匹配。` };
    if (dog.weight > rule.maxWeight) return { status: "mismatch", label: "超出体重限制", reason: `档案体重 ${dog.weight} kg，${limit}。` };
  }
  if (rule?.allowed && !rule.allowed.includes(dog.size)) {
    return place.source
      ? { status: "unknown", label: "你的体型需另行确认", reason: "公开报道仅明确中小型宠物的室内条件，大型犬规则请向商场确认。" }
      : { status: "mismatch", label: "体型不匹配", reason: "泳池的演示规则仅限中大型犬。" };
  }
  if (rule?.unlisted) {
    return { status: "unknown", label: "体型规则待确认", reason: "公开资料未写明体型条件。请确认当天入口标识或咨询场地方。" };
  }

  if (indoors && place.indoor === "carrier") {
    return carrier
      ? { status: "conditional", label: "带包笼可进室内", reason: "请使用能完全容纳狗狗的封闭宠物包或宠物笼。" }
      : { status: "conditional", label: "带包笼后可进室内", reason: `本次未带包笼。${place.outdoor}` };
  }
  if (indoors && place.indoor === "carry-or-contained") {
    const transport = carrier ? "室内请使用能容纳狗狗的包笼。" : "室内须手抱，或使用能容纳狗狗的宠物车、宠物包。";
    return {
      status: "conditional", label: carrier ? "可按规定进室内" : "室内需手抱或使用车包",
      reason: [transport, place.conditions, !carrier && place.outdoor].filter(Boolean).join("")
    };
  }
  if (place.conditions) {
    return {
      status: "conditional",
      label: place.category === "pool" ? "体型符合，需预约" : "符合已知限制，需满足入场要求",
      reason: [place.conditions, place.outdoor].filter(Boolean).join("")
    };
  }
  if (place.outdoor) return { status: "match", label: "可进入露台", reason: place.outdoor };
  return { status: "match", label: "符合体型条件", reason: place.guidance };
}
