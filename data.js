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

// المنتجات (DEMO - بيانات تجريبية)
const PRODUCTS = [
  { id: "P001", name: "فلتر زيت محرك", ref: "OF-001", brand: "Renault", cat: "قطع الغيار", compat: ["Renault Clio", "Renault Megane"], price: "120 DH", fr: "Filtre à huile" },
  { id: "P002", name: "وسادة فرامل أمامية", ref: "BR-002", brand: "Peugeot", cat: "قطع الغيار", compat: ["Peugeot 208", "Peugeot 308"], price: "250 DH", fr: "Plaquettes de frein" },
  { id: "P003", name: "زيت محرك 5W30", ref: "OL-003", brand: "Total", cat: "زيوت", compat: ["جميع السيارات"], price: "180 DH", fr: "Huile moteur 5W30" },
  { id: "P004", name: "بطارية 60Ah", ref: "BT-004", brand: "Varta", cat: "قطع الغيار", compat: ["BMW Serie 3", "Mercedes Classe C"], price: "650 DH", fr: "Batterie 60Ah" },
  { id: "P005", name: "مصباح LED أمامي", ref: "LP-005", brand: "Philips", cat: "مصابيح", compat: ["Toyota Yaris", "Hyundai i20"], price: "90 DH", fr: "Phare LED" },
  { id: "P006", name: "غطاء مقاعد جلد", ref: "AC-006", brand: "AutoStyle", cat: "إكسسوارات داخلية", compat: ["Dacia Duster", "Renault Duster"], price: "350 DH", fr: "Housse de siège" },
  { id: "P007", name: "كاميرا خلفية", ref: "CM-007", brand: "RoadCam", cat: "إكسسوارات خارجية", compat: ["جميع السيارات"], price: "200 DH", fr: "Caméra de recul" },
  { id: "P008", name: "بواجي شمعة", ref: "SP-008", brand: "NGK", cat: "قطع المحرك", compat: ["Ford Fiesta", "Opel Corsa"], price: "45 DH", fr: "Bougie" },
  { id: "P009", name: "جنوط ألمنيوم 16\"", ref: "WH-009", brand: "Ronal", cat: "جنوط", compat: ["Volkswagen Golf", "Hyundai Tucson"], price: "1200 DH", fr: "Jante alu 16\"" },
  { id: "P010", name: "فلتر هواء", ref: "AF-010", brand: "Bosch", cat: "قطع الغيار", compat: ["Renault Symbol", "Dacia Logan"], price: "70 DH", fr: "Filtre à air" }
];

// آراء العملاء (DEMO)
const REVIEWS = [
  { name: "محمد أ.", text: "خدمة سريعة وقطع أصلية. أنصح بهم.", stars: 5 },
  { name: "سعيد ب.", text: "وجدت قطعة سيارتي بسهولة عبر البحث. شكراً!", stars: 5 },
  { name: "كريم ل.", text: "أسعار منافسة مقارنة مع المحلات الأخرى.", stars: 4 }
];

// FAQ (DEMO)
const FAQ = [
  { q: "هل القطع أصلية؟", a: "نعمل على توفير قطع أصلية ومضمونة من أفضل المصنعين (بيانات تجريبية حتى استبدالها).", fr: "Les pièces sont-elles d'origine?" },
  { q: "ما هي مدة التوصيل؟", a: "التوصيل لجميع المدن خلال 24-48 ساعة (حسب المنطقة).", fr: "Quel est le délai de livraison?" },
  { q: "هل يمكن الاستفسار قبل الشراء؟", a: "نعم، عبر زر WhatsApp نرد على استفساراتك فوراً.", fr: "Puis-je demander avant achat?" }
];

// معلومات المتجر (حقيقية)
const STORE = {
  name: "AutoParts Pro",
  wa: "+212668414963",
  email: "labrinssiilias5@gmail.com",
  address: "Taza, Morocco",
  hours: "السبت-الخميس: 9h-19h | الجمعة: 9h-12h",
  hoursFr: "Sam-Dim: 9h-19h | Ven: 9h-12h"
};
