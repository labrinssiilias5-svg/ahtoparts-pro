// ===== Demo Data (استبدل بمعلومات المتجر الحقيقية) =====
// ماركات السيارات
const BRANDS = ["Renault", "Peugeot", "Dacia", "Volkswagen", "BMW", "Mercedes", "Toyota", "Hyundai", "Ford", "Opel"];

// موديلات لكل ماركة (مبسطة - demo)
const MODELS = {
  Renault: ["Clio", "Megane", "Symbol", "Kadjar", "Duster"],
  Peugeot: ["208", "308", "3008", "2008", "508"],
  Dacia: ["Sandero", "Logan", "Duster", "Lodgy"],
  Volkswagen: ["Golf", "Passat", "Polo", "Tiguan"],
  BMW: ["Serie 1", "Serie 3", "Serie 5", "X1", "X3"],
  Mercedes: ["Classe A", "Classe C", "Classe E", "GLA"],
  Toyota: ["Yaris", "Corolla", "RAV4", "Hilux"],
  Hyundai: ["i10", "i20", "Tucson", "Elantra"],
  Ford: ["Fiesta", "Focus", "EcoSport", "Kuga"],
  Opel: ["Corsa", "Astra", "Mokka", "Insignia"]
};

// سنوات الصنع
const YEARS = [2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015];

// أنواع المحركات
const ENGINES = ["Essence 1.2", "Essence 1.6", "Diesel 1.5", "Diesel 1.9", "Hybride", "Électrique"];

// المنتجات (DEMO - بيانات تجريبية للعرض)
const PRODUCTS = [
  { id: "P001", name: "فلتر زيت محرك", ref: "OF-001", brand: "Renault", cat: "قطع الغيار", compat: ["Renault Clio", "Renault Megane"], price: "120 DH*", fr: "Filtre à huile", img: "img/p001.svg", imgFallback: "🛢️", stock: "متوفر", desc: "نموذج فلتر زيت مناسب لـ Renault Clio وMegane (بيانات تجريبية للعرض).", demo: true },
  { id: "P002", name: "وسادة فرامل أمامية", ref: "BR-002", brand: "Peugeot", cat: "قطع الغيار", compat: ["Peugeot 208", "Peugeot 308"], price: "250 DH*", fr: "Plaquettes de frein", img: "img/p002.svg", imgFallback: "🛑", stock: "متوفر", desc: "نموذج وسادات فرامل لـ Peugeot 208 و308 (بيانات تجريبية للعرض).", demo: true },
  { id: "P003", name: "زيت محرك 5W30", ref: "OL-003", brand: "Total", cat: "زيوت", compat: ["جميع السيارات"], price: "180 DH*", fr: "Huile moteur 5W30", img: "img/p003.svg", imgFallback: "🛢️", stock: "متوفر", desc: "نموذج زيت محرك 5W30 لجميع السيارات (بيانات تجريبية للعرض).", demo: true },
  { id: "P004", name: "بطارية 60Ah", ref: "BT-004", brand: "Varta", cat: "قطع الغيار", compat: ["BMW Serie 3", "Mercedes Classe C"], price: "650 DH*", fr: "Batterie 60Ah", img: "img/p004.svg", imgFallback: "🔋", stock: "متوفر", desc: "نموذج بطارية 60Ah لـ BMW وMercedes (بيانات تجريبية للعرض).", demo: true },
  { id: "P005", name: "مصباح LED أمامي", ref: "LP-005", brand: "Philips", cat: "مصابيح", compat: ["Toyota Yaris", "Hyundai i20"], price: "90 DH*", fr: "Phare LED", img: "img/p005.svg", imgFallback: "💡", stock: "متوفر", desc: "نموذج مصباح LED أمامي لـ Toyota وHyundai (بيانات تجريبية للعرض).", demo: true },
  { id: "P006", name: "غطاء مقاعد جلد", ref: "AC-006", brand: "AutoStyle", cat: "إكسسوارات داخلية", compat: ["Dacia Duster", "Renault Duster"], price: "350 DH*", fr: "Housse de siège", img: "img/p006.svg", imgFallback: "🪑", stock: "متوفر", desc: "نموذج غطاء مقاعد لـ Dacia وRenault Duster (بيانات تجريبية للعرض).", demo: true },
  { id: "P007", name: "كاميرا خلفية", ref: "CM-007", brand: "RoadCam", cat: "إكسسوارات خارجية", compat: ["جميع السيارات"], price: "200 DH*", fr: "Caméra de recul", img: "img/p007.svg", imgFallback: "📷", stock: "متوفر", desc: "نموذج كاميرا خلفية HD للركن الآمن (بيانات تجريبية للعرض).", demo: true },
  { id: "P008", name: "بواجي شمعة", ref: "SP-008", brand: "NGK", cat: "قطع المحرك", compat: ["Ford Fiesta", "Opel Corsa"], price: "45 DH*", fr: "Bougie", img: "img/p008.svg", imgFallback: "⚡", stock: "متوفر", desc: "نموذج شمعات إشعال لـ Ford وOpel (بيانات تجريبية للعرض).", demo: true },
  { id: "P009", name: "جنوط ألمنيوم 16\"", ref: "WH-009", brand: "Ronal", cat: "جنوط", compat: ["Volkswagen Golf", "Hyundai Tucson"], price: "1200 DH*", fr: "Jante alu 16\"", img: "img/p009.svg", imgFallback: "🛞", stock: "متوفر", desc: "نموذج جنوط ألمنيوم 16 بوصة (بيانات تجريبية للعرض).", demo: true },
  { id: "P010", name: "فلتر هواء", ref: "AF-010", brand: "Bosch", cat: "قطع الغيار", compat: ["Renault Symbol", "Dacia Logan"], price: "70 DH*", fr: "Filtre à air", img: "img/p010.svg", imgFallback: "🌬️", stock: "متوفر", desc: "نموذج فلتر هواء لـ Renault وDacia (بيانات تجريبية للعرض).", demo: true }
];

// آراء العملاء (DEMO - نموذج عرض)
const REVIEWS = [
  { name: "محمد أ.", text: "تجربة تصفح سلسة وسهلة لإيجاد القطع. (نموذج عرض)", stars: 5 },
  { name: "سعيد ب.", text: "واجهة البحث واضحة وتسهّل إيجاد القطعة. (نموذج عرض)", stars: 5 },
  { name: "كريم ل.", text: "تصميم منظم ومناسب كنموذج متجر. (نموذج عرض)", stars: 4 }
];

// FAQ (DEMO)
const FAQ = [
  { q: "هل القطع أصلية؟", a: "هذا الموقع نموذج Portfolio تجريبي — البيانات والماركات والأسماء لأغراض العرض فقط وليست لشركة حقيقية.", fr: "Les pièces sont-elles d'origine?" },
  { q: "ما هي مدة التوصيل؟", a: "مدة التوصيل المذكورة (24-48 ساعة) هي فكرة توضيحية ضمن النموذج، وليست التزاماً حقيقياً.", fr: "Quel est le délai de livraison?" },
  { q: "هل يمكن الاستفسار قبل الشراء؟", a: "نعم، زر WhatsApp مبرمج كنموذج — أرقام التواصل في هذا العرض وهمية لأغراض التجربة.", fr: "Puis-je demander avant achat?" }
];

// معلومات المتجر (PLACEHOLDER - بيانات تجريبية للعرض)
const STORE = {
  name: "AutoParts Pro",
  wa: "+212****4963",
  email: "labrinssiilias5@gmail.com",
  address: "Taza, Morocco",
  hours: "السبت-الخميس: 9h-19h | الجمعة: 9h-12h (توضيحي)",
  hoursFr: "Sam-Dim: 9h-19h | Ven: 9h-12h (illustratif)"
};
