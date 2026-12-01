import type { Language } from "./i18n";
import { badges, ecoCriteria, missions, placeTypes, reportCategories, rewards, type Mission, type Place, type PlaceType, type Report, type ReportCategory, type ReportStatus, type Reward } from "./data";

const bi = (language: Language, en: string, ar: string) => language === "ar" ? ar : en;

const placeTypeAr: Record<PlaceType, string> = {
  hotel: "الفنادق", attraction: "المعالم", food: "مأكولات محلية ونباتية", shop: "متاجر محلية",
  refill: "محطات تعبئة المياه", transit: "مواقف النقل العام", workshop: "ورش الحرف",
};
export const placeTypeText = (type: PlaceType, language: Language) => bi(language, placeTypes[type].label, placeTypeAr[type]);

const categoryAr: Record<ReportCategory, { label: string; authority: string }> = {
  litter: { label: "نفايات", authority: "بلدية دبي – إدارة النفايات" },
  dumping: { label: "رمي النفايات بشكل غير قانوني", authority: "بلدية دبي – إدارة النفايات" },
  streetlight: { label: "مصباح شارع معطل", authority: "هيئة الطرق والمواصلات" },
  pavement: { label: "رصيف متضرر", authority: "هيئة الطرق والمواصلات" },
  leak: { label: "تسرب مياه", authority: "هيئة كهرباء ومياه دبي" },
  facility: { label: "مرفق عام متضرر", authority: "بلدية دبي – الحدائق العامة" },
};
export const categoryText = (category: ReportCategory, language: Language) => bi(language, reportCategories[category].label, categoryAr[category].label);
export const authorityText = (category: ReportCategory, language: Language) => bi(language, reportCategories[category].authority, categoryAr[category].authority);

const statusAr: Record<ReportStatus, string> = {
  Submitted: "تم الإرسال", "Under review": "قيد المراجعة", "In progress": "قيد التنفيذ", Resolved: "تم الحل", Rejected: "مرفوض",
};
export const statusText = (status: ReportStatus, language: Language) => bi(language, status, statusAr[status]);

export const criterionText = (key: (typeof ecoCriteria)[number]["key"], language: Language) => {
  const en = ecoCriteria.find((c) => c.key === key)?.label ?? key;
  const ar = { energy: "الطاقة المتجددة", waste: "الحد من النفايات", local: "المصادر المحلية", cert: "الشهادات البيئية" }[key];
  return bi(language, en, ar);
};

const placeAr: Record<string, Partial<Pick<Place, "name" | "area" | "blurb" | "hours" | "offer">>> = {
  "sustainable-city": { name: "المدينة المستدامة", area: "طريق القدرة", blurb: "مجتمع صفري الانبعاثات بمنازل تعمل بالطاقة الشمسية ومزارع حضرية وشوارع بلا سيارات.", hours: "مفتوح ٢٤ ساعة" },
  "miracle-garden": { name: "حديقة دبي المعجزة", area: "البرشاء جنوب", blurb: "١٥٠ مليون زهرة تُروى بالمياه المعاد تدويرها.", hours: "٩ صباحاً – ٩ مساءً", offer: "خصم ١٠٪ على الدخول مقابل ١٠٠ عملة" },
  "ras-al-khor": { name: "محمية رأس الخور للحياة البرية", area: "رأس الخور", blurb: "أراضٍ رطبة للطيور والفلامينغو داخل المدينة.", hours: "٧:٣٠ صباحاً – ٥:٣٠ مساءً" },
  "al-qudra": { name: "بحيرات القدرة", area: "سيح السلم", blurb: "بحيرات صحراوية ومسارات للدراجات ومراقبة الطيور.", hours: "مفتوح ٢٤ ساعة" },
  "expo-terra": { name: "تيرا – جناح الاستدامة", area: "مدينة إكسبو", blurb: "جناح صفري الانبعاثات بمظلة شمسية وتقنية لتوليد المياه من الهواء.", hours: "١٠ صباحاً – ٧ مساءً", offer: "خصم ١٠٪ على الدخول مقابل ١٠٠ عملة" },
  "green-planet": { name: "ذا غرين بلانيت", area: "سيتي ووك", blurb: "غابة استوائية داخلية تضم ٣٠٠٠ نبات وحيوان.", hours: "١٠ صباحاً – ٦ مساءً" },
  "zabeel-park": { name: "حديقة زعبيل", area: "زعبيل", blurb: "حديقة خضراء واسعة مع منطقة علمية تعمل بالطاقة الشمسية.", hours: "٨ صباحاً – ١١ مساءً" },
  "coca-cola-arena-garden": { name: "الحديقة القرآنية", area: "الخوانيج", blurb: "حديقة نباتية تضم النباتات المذكورة في القرآن الكريم.", hours: "٨ صباحاً – ١٠ مساءً" },
  "rove-downtown": { name: "روف داون تاون", area: "وسط مدينة دبي", blurb: "حاصل على شهادة المفتاح الأخضر مع محطات مياه في كل طابق.", hours: "تسجيل الوصول ٣ مساءً" },
  "bab-al-shams": { name: "منتجع باب الشمس الصحراوي", area: "الصحراء", blurb: "إقامة صحراوية منخفضة الأثر بمنتجات محلية.", hours: "تسجيل الوصول ٣ مساءً" },
  "al-naseem": { name: "جميرا النسيم", area: "أم سقيم", blurb: "مشروع لإعادة تأهيل السلاحف وغرف خالية من البلاستيك.", hours: "تسجيل الوصول ٣ مساءً" },
  "hilton-sustainable": { name: "هيلتون غاردن إن الميناء", area: "الميناء", blurb: "مبنى حاصل على LEED الذهبية مع ألواح شمسية على السطح.", hours: "تسجيل الوصول ٢ مساءً" },
  "bee-cafe": { name: "وايلد آند ذا مون", area: "السركال أفنيو", blurb: "مطبخ نباتي وعضوي بلا نفايات.", hours: "٨ صباحاً – ٩ مساءً", offer: "مشروب مجاني مقابل ٢٥٠ عملة" },
  folly: { name: "سيفا تيبل", area: "جميرا", blurb: "مقهى نباتي داخل فيلا بحديقة.", hours: "٨ صباحاً – ١٠ مساءً", offer: "مشروب مجاني مقابل ٢٥٠ عملة" },
  teible: { name: "تيبل", area: "مركز جميل للفنون", blurb: "قائمة من المزرعة إلى المائدة بمنتجات مزارع الإمارات.", hours: "١٢ ظهراً – ١٠ مساءً" },
  "arabian-tea-house": { name: "بيت الشاي العربي", area: "الفهيدي", blurb: "فطور إماراتي بالتمر المحلي وحليب الإبل.", hours: "٧:٣٠ صباحاً – ١٠ مساءً" },
  "farmers-market": { name: "سوق رايب", area: "حديقة الأكاديمية", blurb: "سوق نهاية الأسبوع للمزارعين والحرفيين المحليين.", hours: "الجمعة–السبت ٩ صباحاً – ٦ مساءً", offer: "قسيمة ٥٠ درهماً مقابل ٥٠٠ عملة" },
  "refill-store": { name: "ذا ريفيل ستور", area: "القوز", blurb: "متجر للأغذية ومواد التنظيف باستخدام عبواتك الخاصة.", hours: "٩ صباحاً – ٨ مساءً" },
  "al-fahidi-souk": { name: "سوق الفهيدي للحرف", area: "الفهيدي", blurb: "حرف إماراتية يبيعها صناعها مباشرة.", hours: "١٠ صباحاً – ١٠ مساءً" },
  "kite-refill": { name: "دبي كان – شاطئ كايت", area: "شاطئ كايت", blurb: "نافورة مجانية لتعبئة المياه الباردة.", hours: "مفتوح ٢٤ ساعة" },
  "marina-refill": { name: "دبي كان – مارينا ووك", area: "دبي مارينا", blurb: "محطة تعبئة مجانية على ممشى المارينا.", hours: "مفتوح ٢٤ ساعة" },
  "seef-refill": { name: "دبي كان – السيف", area: "السيف", blurb: "محطة مياه في منطقة التراث.", hours: "مفتوح ٢٤ ساعة" },
  "jbr-refill": { name: "دبي كان – جي بي آر", area: "جي بي آر", blurb: "محطة مياه بجانب الشاطئ في ذا ووك.", hours: "مفتوح ٢٤ ساعة" },
  "creek-refill": { name: "دبي كان – حديقة الخور", area: "حديقة الخور", blurb: "محطة مياه قرب البوابة الرئيسية للحديقة.", hours: "٨ صباحاً – ١١ مساءً" },
  "burjuman-metro": { name: "مترو برجمان", area: "بر دبي", blurb: "محطة تبادل بين الخطين الأحمر والأخضر.", hours: "٥ صباحاً – ١٢ منتصف الليل" },
  "creek-metro": { name: "مترو الخور", area: "الجداف", blurb: "محطة الخط الأخضر بجانب الخور.", hours: "٥ صباحاً – ١٢ منتصف الليل" },
  "dubai-mall-metro": { name: "مترو برج خليفة / دبي مول", area: "وسط مدينة دبي", blurb: "محطة الخط الأحمر لوسط المدينة.", hours: "٥ صباحاً – ١٢ منتصف الليل" },
  "marina-tram": { name: "ترام دبي مارينا", area: "دبي مارينا", blurb: "محطة ترام على مسار المارينا الدائري.", hours: "٦ صباحاً – ١ صباحاً" },
  "expo-metro": { name: "مترو إكسبو ٢٠٢٠", area: "مدينة إكسبو", blurb: "نهاية الخط الأحمر بجانب مدينة إكسبو.", hours: "٥ صباحاً – ١٢ منتصف الليل" },
  "abra-station": { name: "محطة عبرة الغبيبة", area: "بر دبي", blurb: "قوارب تراثية تعبر الخور مقابل درهم واحد.", hours: "٥ صباحاً – ١٢ منتصف الليل" },
  "sikka-weaving": { name: "ورشة نسيج السدو", area: "الفهيدي", blurb: "تعلّم حرفة نسيج السدو الإماراتية.", hours: "جلسات السبت ٤ مساءً" },
  "pottery-studio": { name: "كلاي آند كو للفخار", area: "السركال أفنيو", blurb: "دروس فخار باستخدام طين من مصادر محلية.", hours: "جلسات الخميس ٦ مساءً" },
  "khoos-workshop": { name: "ورشة خوص سعف النخيل", area: "حتا", blurb: "اصنع سلالاً من سعف النخيل مع حرفيين محليين.", hours: "جلسات الجمعة ١٠ صباحاً" },
};
export const localizePlace = (place: Place, language: Language): Place => language === "ar" ? { ...place, ...placeAr[place.id] } : place;

const missionAr: Record<string, Pick<Mission, "title" | "desc" | "verification"> & { hints: string[] }> = {
  "low-carbon-explorer": { title: "مستكشف منخفض الكربون", desc: "زر ثلاثة معالم باستخدام النقل العام بدلاً من السيارة الخاصة.", verification: "سجّل الوصول في كل معلم، وفي محطة مترو أو حافلات بين كل معلمين.", hints: ["المعلم ١", "استقل المترو", "المعلم ٢", "استقل المترو", "المعلم ٣"] },
  "engine-free": { title: "استكشف بلا محرك", desc: "امشِ أو اركب الدراجة على مسار الواجهة البحرية بين المارينا وجي بي آر.", verification: "سجّل الوصول عند كل نقطة بالترتيب مع حد أدنى من الوقت بين النقاط.", hints: ["البداية", "النقطة ٢", "النقطة ٣", "النقطة ٤", "النهاية"] },
  "shop-local": { title: "تسوّق محلياً وسافر أفضل", desc: "زر ثلاثة متاجر محلية مشاركة.", verification: "رمز QR والتحقق من الموقع في كل متجر.", hints: ["المتجر ١", "المتجر ٢", "المتجر ٣"] },
  "green-food-trail": { title: "مسار الطعام الأخضر", desc: "جرّب طبقاً محلياً أو نباتياً في ثلاثة مطاعم مشاركة.", verification: "رمز QR والتحقق من الموقع في كل مطعم.", hints: ["المطعم ١", "المطعم ٢", "المطعم ٣"] },
  "culture-sustainability": { title: "حيث تلتقي الثقافة بالاستدامة", desc: "احضر ورشة حرفية محلية.", verification: "سجّل الوصول في مكان الورشة خلال موعد الجلسة المحدد.", hints: ["جلسة الورشة"] },
};
export const localizeMission = (mission: Mission, language: Language): Mission => {
  if (language === "en") return mission;
  const ar = missionAr[mission.id];
  if (!ar) return mission;
  return { ...mission, title: ar.title, desc: ar.desc, verification: ar.verification, steps: mission.steps.map((s, i) => ({ ...s, hint: ar.hints[i] ?? s.hint })) };
};
export const difficultyText = (difficulty: Mission["difficulty"], language: Language) => bi(language, difficulty, { Easy: "سهل", Medium: "متوسط", Hard: "متقدم" }[difficulty]);

const reportAr: Record<string, { title: string; area: string }> = {
  "CW-1031": { title: "حاويات ممتلئة قرب ممشى جي بي آر", area: "جي بي آر" },
  "CW-1032": { title: "أشجار نخيل ميتة في الحديقة", area: "حديقة زعبيل" },
  "CW-1033": { title: "أنبوب يسرب المياه على الرصيف", area: "البرشاء" },
  "CW-1034": { title: "مقعد مكسور بجانب البحيرة", area: "القدرة" },
  "CW-1035": { title: "بلاستيك جرفته المياه إلى الشاطئ", area: "شاطئ كايت" },
  "CW-1036": { title: "تشققات في مسار الدراجات", area: "القدرة" },
  "CW-1037": { title: "مخلفات بناء في الصحراء", area: "القدرة" },
  "CW-1038": { title: "مصابيح الشارع مطفأة على مسار الدراجات", area: "القدرة" },
  "CW-1039": { title: "بلاغ مكرر: حاويات في جي بي آر", area: "جي بي آر" },
  "CW-1040": { title: "تجمع مياه تحت الجسر", area: "الجداف" },
  "CW-1041": { title: "رصيف غير مستوٍ قرب المترو", area: "بر دبي" },
  "CW-1042": { title: "أثاث مرمي على جانب الطريق", area: "القوز" },
  "CW-1043": { title: "مصباح شارع يومض", area: "دبي مارينا" },
  "CW-1044": { title: "نفايات حول بوابة حديقة الخور", area: "حديقة الخور" },
};
export const localizeReport = (report: Report, language: Language): Report => language === "ar" ? { ...report, ...reportAr[report.id] } : report;

const rewardAr: Record<string, Pick<Reward, "partner" | "offer" | "terms">> = {
  "attraction-10": { partner: "المعالم الشريكة", offer: "خصم ١٠٪ على معلم بيئي", terms: "استخدام واحد لكل تذكرة. صالح في تيرا وحديقة دبي المعجزة." },
  "cafe-drink": { partner: "المقاهي الشريكة", offer: "مشروب مجاني في مقهى شريك", terms: "أي مشروب ساخن أو بارد بقيمة تصل إلى ٢٥ درهماً." },
  "voucher-50": { partner: "سوق رايب", offer: "قسيمة سوق محلي بقيمة ٥٠ درهماً", terms: "للاستخدام في أي متجر بالسوق. لا تُستبدل نقداً." },
  "desert-tour": { partner: "جولة صحراوية بيئية", offer: "خصم ١٠٠ درهم على جولة صحراوية منخفضة الأثر", terms: "احجز قبل ٤٨ ساعة." },
};
export const localizeReward = (reward: Reward, language: Language): Reward => language === "ar" ? { ...reward, ...rewardAr[reward.id] } : reward;

export const badgeText = (id: string, field: "name" | "desc", language: Language) => {
  const badge = badges.find((b) => b.id === id);
  if (!badge) return id;
  if (language === "en") return badge[field];
  const ar: Record<string, { name: string; desc: string }> = {
    "green-traveller-24h": { name: "مسافر أخضر خلال ٢٤ ساعة", desc: "سجّل الوصول في النقل العام ومعلم مستدام ومطعم ومحطة مياه في يوم واحد." },
    "first-report": { name: "حارس المدينة", desc: "احصل على قبول بلاغك الأول." },
    "first-mission": { name: "بادئ المهام", desc: "أكمل مهمتك الأولى." },
  };
  return ar[id]?.[field] ?? badge[field];
};

export function activityText(label: string, language: Language) {
  if (language === "en") return label;
  if (label === "Welcome bonus") return "مكافأة الترحيب";
  const report = label.match(/^Report confirmed · (CW-\d+)$/);
  if (report) return `تأكيد البلاغ · ${report[1]}`;
  if (label.startsWith("Coupon redeemed · ")) {
    const offer = label.replace("Coupon redeemed · ", "");
    const reward = rewards.find((r) => r.offer === offer);
    return `استرداد قسيمة · ${reward ? localizeReward(reward, language).offer : offer}`;
  }
  const mission = missions.find((m) => m.title === label);
  return mission ? localizeMission(mission, language).title : label;
}

export function noticeText(text: string, language: Language) {
  if (language === "en") return text;
  const match = text.match(/^(CW-\d+) is now "(.+)"(?: — (.*))?$/);
  if (!match) return text;
  const status = match[2] as ReportStatus;
  return `${match[1]} أصبح الآن «${statusText(status, language)}»${match[3] ? ` — ${match[3]}` : ""}`;
}
