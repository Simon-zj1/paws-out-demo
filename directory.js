const dogSizes = { small: "小型犬", medium: "中型犬", large: "大型犬" };
const sourceChecked = "2026-12-30";
const places = [
  {
    id: "expo",
    category: "park",
    type: "遛狗公园",
    icon: "trees",
    name: "世博文化公园·狗GO乐园",
    district: "浦东新区",
    address: "后滩滨江 L6 码头与芦荻台之间",
    tags: ["按肩高分区", "实名预约", "有饮水点"],
    cost: "¥30–40 / 只 / 时段",
    hours: "分时段开放",
    features: ["large"],
    conditions: "提前实名预约并登记犬证。步道等非运动区需牵绳。",
    sizeRule: { heightSplit: 35 },
    source: { name: "上海世博文化公园官网", url: "https://www.expoculturepark.cn/pet-park" },
    facts: [
      ["所在位置", "后滩滨江 L6 码头与芦荻台之间。"],
      ["犬只体型", "肩高 35 cm 及以上使用大型犬区，低于 35 cm 使用中小型犬区。现场复测。"],
      ["预约证件", "通过「上海世博文化公园」小程序实名预约，预约时填写犬证号码。"],
      ["牵引要求", "运动区以外须牵绳，入园后留意现场标识。"],
      ["时段费用", "官网列出的中小型犬票价为 ¥30，大型犬为 ¥40，按只和时段计费。当天时段以官方预约页为准。"]
    ],
    point: [63, 72]
  },
  {
    id: "century",
    category: "park",
    type: "遛狗公园",
    icon: "trees",
    name: "世纪公园宠物乐园",
    district: "浦东新区",
    address: "芳甸路 · 世纪公园芳花园",
    tags: ["独立围栏", "需提前预约", "现场查验证照"],
    cost: "费用见官方预约",
    hours: "时段见官方预约",
    features: ["fence"],
    sizeRule: { unlisted: true },
    source: { name: "上海市文旅推广网", url: "https://www.meet-in-shanghai.net/cn/news/bloom-overnight-the-14-million-square-meter-free-park-ushered-in-the-most-beautiful-flowering-period-708923/" },
    facts: [
      ["所在位置", "芳甸路世纪公园芳花园，乐园以围栏与其他区域隔开。"],
      ["犬只体型", "引用的公开页面未列明具体体型门槛，请在预约时核对。"],
      ["预约证件", "在「世纪宠物乐园」小程序登记宠物并预约。入园时携带有效宠物证照。"],
      ["入园要求", "主人全程看管宠物，及时清理排泄物。"],
      ["时段费用", "请查看官方小程序当天的时段和费用。"]
    ],
    point: [81, 30]
  },
  {
    id: "park",
    category: "park",
    type: "遛狗公园",
    icon: "trees",
    name: "风铃草地公园",
    district: "徐汇区",
    imageAlt: "边境牧羊犬在公园草地上奔跑",
    tags: ["大型犬可进", "围栏活动区", "有饮水点"],
    cost: "免费开放",
    hours: "07:00–20:00",
    features: ["large", "fence", "free"],
    conditions: "园区步道须牵引，围栏活动区按体型分区。",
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
    category: "cafe",
    type: "宠物友好店",
    icon: "coffee",
    name: "小角落咖啡",
    district: "静安区",
    imageAlt: "柯基在绿植环绕的咖啡店露台休息",
    tags: ["露台可携宠", "室内须包笼", "提供水碗"],
    cost: "无需预约",
    hours: "10:00–19:00",
    features: ["indoor", "large"],
    conditions: "各体型犬可牵引进入露台。室内须使用封闭包笼。",
    facts: [
      ["露台", "各体型犬均可进入，须牵绳。"],
      ["室内", "须使用封闭宠物包或宠物笼。"],
      ["场地设施", "露台有遮阴，可向店员借用宠物水碗。"],
      ["预约", "直接到店。"]
    ],
    point: [43, 29]
  },
  {
    id: "pool",
    category: "pool",
    type: "可预约场地",
    icon: "ticket",
    name: "蓝汪宠物泳池",
    district: "浦东新区",
    imageAlt: "金毛在露天泳池中游泳",
    tags: ["中大型犬可进", "泳池独享", "有冲洗区"],
    cost: "¥89 / 只 · 60 分钟",
    hours: "10:00–18:00",
    features: ["large"],
    conditions: "提前选时段，主人在池边陪同。",
    sizeRule: { allowed: ["medium", "large"] },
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

function evaluateAccess(place, dog, indoors) {
  if (!dog) return null;
  const rule = place.sizeRule;
  if (rule?.unlisted) {
    return { status: "unknown", label: "体型规则待确认", reason: "官方预约需核对体型、证照和当日规则。" };
  }
  if (indoors) {
    return dog.carrier
      ? { status: "conditional", label: "带包笼可进室内", reason: "请使用能完全容纳狗狗的封闭宠物包或宠物笼。" }
      : { status: "mismatch", label: "室内条件不符", reason: "室内须使用封闭包笼。露台可牵引进入。" };
  }
  if (rule?.allowed && !rule.allowed.includes(dog.size)) {
    return { status: "mismatch", label: "体型不匹配", reason: "泳池的演示规则仅限中大型犬。" };
  }
  if (rule?.heightSplit) {
    const zone = dog.height
      ? `肩高 ${dog.height} cm，按公开规则选${dog.height >= rule.heightSplit ? "大型犬区" : "中小型犬区"}。现场会复测。`
      : "请先量肩高。35 cm 起选大型犬区，低于 35 cm 选中小型犬区。";
    return { status: "conditional", label: "可按肩高预约", reason: `${zone}${place.conditions}` };
  }
  if (place.category === "pool") {
    return { status: "conditional", label: "体型符合，需预约", reason: place.conditions };
  }
  return { status: "match", label: place.category === "cafe" ? "可进入露台" : "符合体型条件", reason: place.conditions };
}
