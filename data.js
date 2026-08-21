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
,

 {
  "id": "P001",
  "name": "Oil filter - Peugeot 208",
  "ref": "W 712/75-001",
  "brand": "Mann",
  "cat": "Oil filter",
  "compat": [
   "Peugeot 208"
  ],
  "model": "208",
  "year": 2015,
  "engine": "Essence 1.2 PureTech",
  "fr": "Filtre à huile",
  "img": "img/p001.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à huile من Mann للـ Peugeot 208 (2015, Essence 1.2 PureTech). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P002",
  "name": "Air filter - Renault Megane",
  "ref": "F 026 400 141-002",
  "brand": "Bosch",
  "cat": "Air filter",
  "compat": [
   "Renault Megane"
  ],
  "model": "Megane",
  "year": 2016,
  "engine": "Essence 1.6 VTi",
  "fr": "Filtre à air",
  "img": "img/p002.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à air من Bosch للـ Renault Megane (2016, Essence 1.6 VTi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P003",
  "name": "Fuel filter - Dacia Duster",
  "ref": "KL 669-003",
  "brand": "Mahle",
  "cat": "Fuel filter",
  "compat": [
   "Dacia Duster"
  ],
  "model": "Duster",
  "year": 2017,
  "engine": "Diesel 1.5 BlueHDi",
  "fr": "Filtre à carburant",
  "img": "img/p003.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à carburant من Mahle للـ Dacia Duster (2017, Diesel 1.5 BlueHDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P004",
  "name": "Cabin filter - Citroen Berlingo",
  "ref": "AHC165-004",
  "brand": "PurflUX",
  "cat": "Cabin filter",
  "compat": [
   "Citroen Berlingo"
  ],
  "model": "Berlingo",
  "year": 2018,
  "engine": "Diesel 1.6 HDi",
  "fr": "Filtre d'habitacle",
  "img": "img/p004.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre d'habitacle من PurflUX للـ Citroen Berlingo (2018, Diesel 1.6 HDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P005",
  "name": "Brake pads - Peugeot 508",
  "ref": "0 986 494 012-005",
  "brand": "Bosch",
  "cat": "Brake pads",
  "compat": [
   "Peugeot 508"
  ],
  "model": "508",
  "year": 2019,
  "engine": "Essence 1.0 TCe",
  "fr": "Plaquettes de frein",
  "img": "img/p005.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Plaquettes de frein من Bosch للـ Peugeot 508 (2019, Essence 1.0 TCe). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P006",
  "name": "Brake disc - Renault Captur",
  "ref": "0 986 479 110-006",
  "brand": "Bosch",
  "cat": "Brake disc",
  "compat": [
   "Renault Captur"
  ],
  "model": "Captur",
  "year": 2020,
  "engine": "Diesel 1.5 dCi",
  "fr": "Disque de frein",
  "img": "img/p006.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Disque de frein من Bosch للـ Renault Captur (2020, Diesel 1.5 dCi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P007",
  "name": "Spark plug - Dacia Logan",
  "ref": "K20TT-007",
  "brand": "Denso",
  "cat": "Spark plug",
  "compat": [
   "Dacia Logan"
  ],
  "model": "Logan",
  "year": 2021,
  "engine": "Essence 0.9 TCE",
  "fr": "Bougie",
  "img": "img/p007.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Bougie من Denso للـ Dacia Logan (2021, Essence 0.9 TCE). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P008",
  "name": "Glow plug - Citroen C4",
  "ref": "DG-411-008",
  "brand": "Denso",
  "cat": "Glow plug",
  "compat": [
   "Citroen C4"
  ],
  "model": "C4",
  "year": 2022,
  "engine": "Essence 1.4",
  "fr": "Bougie de préchauffage",
  "img": "img/p008.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Bougie de préchauffage من Denso للـ Citroen C4 (2022, Essence 1.4). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P009",
  "name": "Timing belt - Peugeot 308",
  "ref": "DT 9876-009",
  "brand": "Gates",
  "cat": "Timing belt",
  "compat": [
   "Peugeot 308"
  ],
  "model": "308",
  "year": 2015,
  "engine": "Essence 1.2 PureTech",
  "fr": "Courroie de distribution",
  "img": "img/p009.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Courroie de distribution من Gates للـ Peugeot 308 (2015, Essence 1.2 PureTech). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P010",
  "name": "Wiper blade - Renault Symbol",
  "ref": "VM400-010",
  "brand": "Valeo",
  "cat": "Wiper blade",
  "compat": [
   "Renault Symbol"
  ],
  "model": "Symbol",
  "year": 2016,
  "engine": "Essence 1.6 VTi",
  "fr": "Essuie-glace",
  "img": "img/p010.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Essuie-glace من Valeo للـ Renault Symbol (2016, Essence 1.6 VTi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P011",
  "name": "Bulb - Dacia Sandero",
  "ref": "8GH 002 089-133-011",
  "brand": "Hella",
  "cat": "Bulb",
  "compat": [
   "Dacia Sandero"
  ],
  "model": "Sandero",
  "year": 2017,
  "engine": "Diesel 1.5 BlueHDi",
  "fr": "Ampoule",
  "img": "img/p011.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Ampoule من Hella للـ Dacia Sandero (2017, Diesel 1.5 BlueHDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P012",
  "name": "Oxygen sensor - Citroen DS3",
  "ref": "250-24486-012",
  "brand": "Walker",
  "cat": "Oxygen sensor",
  "compat": [
   "Citroen DS3"
  ],
  "model": "DS3",
  "year": 2018,
  "engine": "Diesel 1.6 HDi",
  "fr": "Capteur lambda",
  "img": "img/p012.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Capteur lambda من Walker للـ Citroen DS3 (2018, Diesel 1.6 HDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P013",
  "name": "Shock absorber - Peugeot 308 SW",
  "ref": "312 309-013",
  "brand": "Sachs",
  "cat": "Shock absorber",
  "compat": [
   "Peugeot 308 SW"
  ],
  "model": "308 SW",
  "year": 2019,
  "engine": "Essence 1.0 TCe",
  "fr": "Amortisseur",
  "img": "img/p013.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Amortisseur من Sachs للـ Peugeot 308 SW (2019, Essence 1.0 TCe). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P014",
  "name": "Radiator - Renault Scenic",
  "ref": "731483-014",
  "brand": "Valeo",
  "cat": "Radiator",
  "compat": [
   "Renault Scenic"
  ],
  "model": "Scenic",
  "year": 2020,
  "engine": "Diesel 1.5 dCi",
  "fr": "Radiateur",
  "img": "img/p014.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Radiateur من Valeo للـ Renault Scenic (2020, Diesel 1.5 dCi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P015",
  "name": "Common service kit - Dacia Dokker",
  "ref": "07079-015",
  "brand": "Febi",
  "cat": "Common service kit",
  "compat": [
   "Dacia Dokker"
  ],
  "model": "Dokker",
  "year": 2021,
  "engine": "Essence 0.9 TCE",
  "fr": "Kit d'entretien",
  "img": "img/p015.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Kit d'entretien من Febi للـ Dacia Dokker (2021, Essence 0.9 TCE). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P016",
  "name": "Oil filter - Citroen Berlingo",
  "ref": "A1208-016",
  "brand": "PurflUX",
  "cat": "Oil filter",
  "compat": [
   "Citroen Berlingo"
  ],
  "model": "Berlingo",
  "year": 2022,
  "engine": "Essence 1.4",
  "fr": "Filtre à huile",
  "img": "img/p016.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à huile من PurflUX للـ Citroen Berlingo (2022, Essence 1.4). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P017",
  "name": "Air filter - Peugeot 3008",
  "ref": "C 2473-017",
  "brand": "Mann",
  "cat": "Air filter",
  "compat": [
   "Peugeot 3008"
  ],
  "model": "3008",
  "year": 2015,
  "engine": "Essence 1.2 PureTech",
  "fr": "Filtre à air",
  "img": "img/p017.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à air من Mann للـ Peugeot 3008 (2015, Essence 1.2 PureTech). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P018",
  "name": "Fuel filter - Renault Kadjar",
  "ref": "F 026 402 016-018",
  "brand": "Bosch",
  "cat": "Fuel filter",
  "compat": [
   "Renault Kadjar"
  ],
  "model": "Kadjar",
  "year": 2016,
  "engine": "Essence 1.6 VTi",
  "fr": "Filtre à carburant",
  "img": "img/p018.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à carburant من Bosch للـ Renault Kadjar (2016, Essence 1.6 VTi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P019",
  "name": "Cabin filter - Dacia Lodgy",
  "ref": "LAK 177-019",
  "brand": "Mahle",
  "cat": "Cabin filter",
  "compat": [
   "Dacia Lodgy"
  ],
  "model": "Lodgy",
  "year": 2017,
  "engine": "Diesel 1.5 BlueHDi",
  "fr": "Filtre d'habitacle",
  "img": "img/p019.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre d'habitacle من Mahle للـ Dacia Lodgy (2017, Diesel 1.5 BlueHDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P020",
  "name": "Brake pads - Citroen C4",
  "ref": "GDB1651-020",
  "brand": "TRW",
  "cat": "Brake pads",
  "compat": [
   "Citroen C4"
  ],
  "model": "C4",
  "year": 2018,
  "engine": "Diesel 1.6 HDi",
  "fr": "Plaquettes de frein",
  "img": "img/p020.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Plaquettes de frein من TRW للـ Citroen C4 (2018, Diesel 1.6 HDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P021",
  "name": "Brake disc - Peugeot 5008",
  "ref": "09.9771.10-021",
  "brand": "Brembo",
  "cat": "Brake disc",
  "compat": [
   "Peugeot 5008"
  ],
  "model": "5008",
  "year": 2019,
  "engine": "Essence 1.0 TCe",
  "fr": "Disque de frein",
  "img": "img/p021.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Disque de frein من Brembo للـ Peugeot 5008 (2019, Essence 1.0 TCe). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P022",
  "name": "Spark plug - Renault Clio",
  "ref": "0 242 235 666-022",
  "brand": "Bosch",
  "cat": "Spark plug",
  "compat": [
   "Renault Clio"
  ],
  "model": "Clio",
  "year": 2020,
  "engine": "Diesel 1.5 dCi",
  "fr": "Bougie",
  "img": "img/p022.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Bougie من Bosch للـ Renault Clio (2020, Diesel 1.5 dCi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P023",
  "name": "Glow plug - Dacia Duster",
  "ref": "0100221106-023",
  "brand": "Beru",
  "cat": "Glow plug",
  "compat": [
   "Dacia Duster"
  ],
  "model": "Duster",
  "year": 2021,
  "engine": "Essence 0.9 TCE",
  "fr": "Bougie de préchauffage",
  "img": "img/p023.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Bougie de préchauffage من Beru للـ Dacia Duster (2021, Essence 0.9 TCE). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P024",
  "name": "Timing belt - Citroen DS3",
  "ref": "1 987 949 630-024",
  "brand": "Bosch",
  "cat": "Timing belt",
  "compat": [
   "Citroen DS3"
  ],
  "model": "DS3",
  "year": 2022,
  "engine": "Essence 1.4",
  "fr": "Courroie de distribution",
  "img": "img/p024.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Courroie de distribution من Bosch للـ Citroen DS3 (2022, Essence 1.4). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P025",
  "name": "Wiper blade - Peugeot 2008",
  "ref": "A 339 S-025",
  "brand": "Bosch",
  "cat": "Wiper blade",
  "compat": [
   "Peugeot 2008"
  ],
  "model": "2008",
  "year": 2015,
  "engine": "Essence 1.2 PureTech",
  "fr": "Essuie-glace",
  "img": "img/p025.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Essuie-glace من Bosch للـ Peugeot 2008 (2015, Essence 1.2 PureTech). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P026",
  "name": "Bulb - Renault Duster",
  "ref": "12972WHVSM-026",
  "brand": "Philips",
  "cat": "Bulb",
  "compat": [
   "Renault Duster"
  ],
  "model": "Duster",
  "year": 2016,
  "engine": "Essence 1.6 VTi",
  "fr": "Ampoule",
  "img": "img/p026.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Ampoule من Philips للـ Renault Duster (2016, Essence 1.6 VTi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P027",
  "name": "Oxygen sensor - Dacia Logan",
  "ref": "DOX-0151-027",
  "brand": "Denso",
  "cat": "Oxygen sensor",
  "compat": [
   "Dacia Logan"
  ],
  "model": "Logan",
  "year": 2017,
  "engine": "Diesel 1.5 BlueHDi",
  "fr": "Capteur lambda",
  "img": "img/p027.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Capteur lambda من Denso للـ Dacia Logan (2017, Diesel 1.5 BlueHDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P028",
  "name": "Shock absorber - Citroen Berlingo",
  "ref": "G8123-028",
  "brand": "Monroe",
  "cat": "Shock absorber",
  "compat": [
   "Citroen Berlingo"
  ],
  "model": "Berlingo",
  "year": 2018,
  "engine": "Diesel 1.6 HDi",
  "fr": "Amortisseur",
  "img": "img/p028.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Amortisseur من Monroe للـ Citroen Berlingo (2018, Diesel 1.6 HDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P029",
  "name": "Radiator - Peugeot 208",
  "ref": "60749A-029",
  "brand": "Nissens",
  "cat": "Radiator",
  "compat": [
   "Peugeot 208"
  ],
  "model": "208",
  "year": 2019,
  "engine": "Essence 1.0 TCe",
  "fr": "Radiateur",
  "img": "img/p029.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Radiateur من Nissens للـ Peugeot 208 (2019, Essence 1.0 TCe). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P030",
  "name": "Common service kit - Renault Megane",
  "ref": "C 2473-030",
  "brand": "Mann",
  "cat": "Common service kit",
  "compat": [
   "Renault Megane"
  ],
  "model": "Megane",
  "year": 2020,
  "engine": "Diesel 1.5 dCi",
  "fr": "Kit d'entretien",
  "img": "img/p030.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Kit d'entretien من Mann للـ Renault Megane (2020, Diesel 1.5 dCi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P031",
  "name": "Oil filter - Dacia Sandero",
  "ref": "OC 576-031",
  "brand": "Mahle",
  "cat": "Oil filter",
  "compat": [
   "Dacia Sandero"
  ],
  "model": "Sandero",
  "year": 2021,
  "engine": "Essence 0.9 TCE",
  "fr": "Filtre à huile",
  "img": "img/p031.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à huile من Mahle للـ Dacia Sandero (2021, Essence 0.9 TCE). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P032",
  "name": "Air filter - Citroen C4",
  "ref": "A1102-032",
  "brand": "PurflUX",
  "cat": "Air filter",
  "compat": [
   "Citroen C4"
  ],
  "model": "C4",
  "year": 2022,
  "engine": "Essence 1.4",
  "fr": "Filtre à air",
  "img": "img/p032.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à air من PurflUX للـ Citroen C4 (2022, Essence 1.4). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P033",
  "name": "Fuel filter - Peugeot 508",
  "ref": "WK 705-033",
  "brand": "Mann",
  "cat": "Fuel filter",
  "compat": [
   "Peugeot 508"
  ],
  "model": "508",
  "year": 2015,
  "engine": "Essence 1.2 PureTech",
  "fr": "Filtre à carburant",
  "img": "img/p033.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à carburant من Mann للـ Peugeot 508 (2015, Essence 1.2 PureTech). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P034",
  "name": "Cabin filter - Renault Captur",
  "ref": "1 987 432 101-034",
  "brand": "Bosch",
  "cat": "Cabin filter",
  "compat": [
   "Renault Captur"
  ],
  "model": "Captur",
  "year": 2016,
  "engine": "Essence 1.6 VTi",
  "fr": "Filtre d'habitacle",
  "img": "img/p034.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre d'habitacle من Bosch للـ Renault Captur (2016, Essence 1.6 VTi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P035",
  "name": "Brake pads - Dacia Dokker",
  "ref": "16900-035",
  "brand": "Febi",
  "cat": "Brake pads",
  "compat": [
   "Dacia Dokker"
  ],
  "model": "Dokker",
  "year": 2017,
  "engine": "Diesel 1.5 BlueHDi",
  "fr": "Plaquettes de frein",
  "img": "img/p035.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Plaquettes de frein من Febi للـ Dacia Dokker (2017, Diesel 1.5 BlueHDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P036",
  "name": "Brake disc - Citroen DS3",
  "ref": "DF4389-036",
  "brand": "TRW",
  "cat": "Brake disc",
  "compat": [
   "Citroen DS3"
  ],
  "model": "DS3",
  "year": 2018,
  "engine": "Diesel 1.6 HDi",
  "fr": "Disque de frein",
  "img": "img/p036.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Disque de frein من TRW للـ Citroen DS3 (2018, Diesel 1.6 HDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P037",
  "name": "Spark plug - Peugeot 308",
  "ref": "BKR6EIX-037",
  "brand": "NGK",
  "cat": "Spark plug",
  "compat": [
   "Peugeot 308"
  ],
  "model": "308",
  "year": 2019,
  "engine": "Essence 1.0 TCe",
  "fr": "Bougie",
  "img": "img/p037.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Bougie من NGK للـ Peugeot 308 (2019, Essence 1.0 TCe). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P038",
  "name": "Glow plug - Renault Symbol",
  "ref": "Y-739J-038",
  "brand": "NGK",
  "cat": "Glow plug",
  "compat": [
   "Renault Symbol"
  ],
  "model": "Symbol",
  "year": 2020,
  "engine": "Diesel 1.5 dCi",
  "fr": "Bougie de préchauffage",
  "img": "img/p038.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Bougie de préchauffage من NGK للـ Renault Symbol (2020, Diesel 1.5 dCi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P039",
  "name": "Timing belt - Dacia Lodgy",
  "ref": "WM 98071-039",
  "brand": "Dayco",
  "cat": "Timing belt",
  "compat": [
   "Dacia Lodgy"
  ],
  "model": "Lodgy",
  "year": 2021,
  "engine": "Essence 0.9 TCE",
  "fr": "Courroie de distribution",
  "img": "img/p039.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Courroie de distribution من Dayco للـ Dacia Lodgy (2021, Essence 0.9 TCE). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P040",
  "name": "Wiper blade - Citroen Berlingo",
  "ref": "DU-065L-040",
  "brand": "Denso",
  "cat": "Wiper blade",
  "compat": [
   "Citroen Berlingo"
  ],
  "model": "Berlingo",
  "year": 2022,
  "engine": "Essence 1.4",
  "fr": "Essuie-glace",
  "img": "img/p040.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Essuie-glace من Denso للـ Citroen Berlingo (2022, Essence 1.4). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P041",
  "name": "Bulb - Peugeot 308 SW",
  "ref": "64210-041",
  "brand": "Osram",
  "cat": "Bulb",
  "compat": [
   "Peugeot 308 SW"
  ],
  "model": "308 SW",
  "year": 2015,
  "engine": "Essence 1.2 PureTech",
  "fr": "Ampoule",
  "img": "img/p041.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Ampoule من Osram للـ Peugeot 308 SW (2015, Essence 1.2 PureTech). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P042",
  "name": "Oxygen sensor - Renault Scenic",
  "ref": "OZA659-EE1-042",
  "brand": "NGK",
  "cat": "Oxygen sensor",
  "compat": [
   "Renault Scenic"
  ],
  "model": "Scenic",
  "year": 2016,
  "engine": "Essence 1.6 VTi",
  "fr": "Capteur lambda",
  "img": "img/p042.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Capteur lambda من NGK للـ Renault Scenic (2016, Essence 1.6 VTi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P043",
  "name": "Shock absorber - Dacia Duster",
  "ref": "19268-043",
  "brand": "Febi",
  "cat": "Shock absorber",
  "compat": [
   "Dacia Duster"
  ],
  "model": "Duster",
  "year": 2017,
  "engine": "Diesel 1.5 BlueHDi",
  "fr": "Amortisseur",
  "img": "img/p043.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Amortisseur من Febi للـ Dacia Duster (2017, Diesel 1.5 BlueHDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P044",
  "name": "Radiator - Citroen C4",
  "ref": "8MK 376 756-041-044",
  "brand": "Hella",
  "cat": "Radiator",
  "compat": [
   "Citroen C4"
  ],
  "model": "C4",
  "year": 2018,
  "engine": "Diesel 1.6 HDi",
  "fr": "Radiateur",
  "img": "img/p044.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Radiateur من Hella للـ Citroen C4 (2018, Diesel 1.6 HDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P045",
  "name": "Common service kit - Peugeot 3008",
  "ref": "F 026 400 141-045",
  "brand": "Bosch",
  "cat": "Common service kit",
  "compat": [
   "Peugeot 3008"
  ],
  "model": "3008",
  "year": 2019,
  "engine": "Essence 1.0 TCe",
  "fr": "Kit d'entretien",
  "img": "img/p045.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Kit d'entretien من Bosch للـ Peugeot 3008 (2019, Essence 1.0 TCe). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P046",
  "name": "Oil filter - Renault Kadjar",
  "ref": "F 026 407 003-046",
  "brand": "Bosch",
  "cat": "Oil filter",
  "compat": [
   "Renault Kadjar"
  ],
  "model": "Kadjar",
  "year": 2020,
  "engine": "Diesel 1.5 dCi",
  "fr": "Filtre à huile",
  "img": "img/p046.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à huile من Bosch للـ Renault Kadjar (2020, Diesel 1.5 dCi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P047",
  "name": "Air filter - Dacia Logan",
  "ref": "LX 803-047",
  "brand": "Mahle",
  "cat": "Air filter",
  "compat": [
   "Dacia Logan"
  ],
  "model": "Logan",
  "year": 2021,
  "engine": "Essence 0.9 TCE",
  "fr": "Filtre à air",
  "img": "img/p047.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à air من Mahle للـ Dacia Logan (2021, Essence 0.9 TCE). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P048",
  "name": "Fuel filter - Citroen DS3",
  "ref": "FCS778-048",
  "brand": "PurflUX",
  "cat": "Fuel filter",
  "compat": [
   "Citroen DS3"
  ],
  "model": "DS3",
  "year": 2022,
  "engine": "Essence 1.4",
  "fr": "Filtre à carburant",
  "img": "img/p048.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à carburant من PurflUX للـ Citroen DS3 (2022, Essence 1.4). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P049",
  "name": "Cabin filter - Peugeot 5008",
  "ref": "CU 2959-049",
  "brand": "Mann",
  "cat": "Cabin filter",
  "compat": [
   "Peugeot 5008"
  ],
  "model": "5008",
  "year": 2015,
  "engine": "Essence 1.2 PureTech",
  "fr": "Filtre d'habitacle",
  "img": "img/p049.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre d'habitacle من Mann للـ Peugeot 5008 (2015, Essence 1.2 PureTech). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P050",
  "name": "Brake pads - Renault Clio",
  "ref": "13.0460-7272.2-050",
  "brand": "ATE",
  "cat": "Brake pads",
  "compat": [
   "Renault Clio"
  ],
  "model": "Clio",
  "year": 2016,
  "engine": "Essence 1.6 VTi",
  "fr": "Plaquettes de frein",
  "img": "img/p050.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Plaquettes de frein من ATE للـ Renault Clio (2016, Essence 1.6 VTi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P051",
  "name": "Brake disc - Dacia Sandero",
  "ref": "23910-051",
  "brand": "Febi",
  "cat": "Brake disc",
  "compat": [
   "Dacia Sandero"
  ],
  "model": "Sandero",
  "year": 2017,
  "engine": "Diesel 1.5 BlueHDi",
  "fr": "Disque de frein",
  "img": "img/p051.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Disque de frein من Febi للـ Dacia Sandero (2017, Diesel 1.5 BlueHDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P052",
  "name": "Spark plug - Citroen Berlingo",
  "ref": "RC10YC4-052",
  "brand": "Champion",
  "cat": "Spark plug",
  "compat": [
   "Citroen Berlingo"
  ],
  "model": "Berlingo",
  "year": 2018,
  "engine": "Diesel 1.6 HDi",
  "fr": "Bougie",
  "img": "img/p052.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Bougie من Champion للـ Citroen Berlingo (2018, Diesel 1.6 HDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P053",
  "name": "Glow plug - Peugeot 2008",
  "ref": "0 250 202 130-053",
  "brand": "Bosch",
  "cat": "Glow plug",
  "compat": [
   "Peugeot 2008"
  ],
  "model": "2008",
  "year": 2019,
  "engine": "Essence 1.0 TCe",
  "fr": "Bougie de préchauffage",
  "img": "img/p053.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Bougie de préchauffage من Bosch للـ Peugeot 2008 (2019, Essence 1.0 TCe). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P054",
  "name": "Timing belt - Renault Duster",
  "ref": "CT 1166-054",
  "brand": "Contitech",
  "cat": "Timing belt",
  "compat": [
   "Renault Duster"
  ],
  "model": "Duster",
  "year": 2020,
  "engine": "Diesel 1.5 dCi",
  "fr": "Courroie de distribution",
  "img": "img/p054.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Courroie de distribution من Contitech للـ Renault Duster (2020, Diesel 1.5 dCi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P055",
  "name": "Wiper blade - Dacia Dokker",
  "ref": "119325-055",
  "brand": "SWF",
  "cat": "Wiper blade",
  "compat": [
   "Dacia Dokker"
  ],
  "model": "Dokker",
  "year": 2021,
  "engine": "Essence 0.9 TCE",
  "fr": "Essuie-glace",
  "img": "img/p055.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Essuie-glace من SWF للـ Dacia Dokker (2021, Essence 0.9 TCE). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P056",
  "name": "Bulb - Citroen C4",
  "ref": "1 987 302 807-056",
  "brand": "Bosch",
  "cat": "Bulb",
  "compat": [
   "Citroen C4"
  ],
  "model": "C4",
  "year": 2022,
  "engine": "Essence 1.4",
  "fr": "Ampoule",
  "img": "img/p056.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Ampoule من Bosch للـ Citroen C4 (2022, Essence 1.4). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P057",
  "name": "Oxygen sensor - Peugeot 208",
  "ref": "0 258 006 153-057",
  "brand": "Bosch",
  "cat": "Oxygen sensor",
  "compat": [
   "Peugeot 208"
  ],
  "model": "208",
  "year": 2015,
  "engine": "Essence 1.2 PureTech",
  "fr": "Capteur lambda",
  "img": "img/p057.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Capteur lambda من Bosch للـ Peugeot 208 (2015, Essence 1.2 PureTech). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P058",
  "name": "Shock absorber - Renault Megane",
  "ref": "19-153423-058",
  "brand": "Bilstein",
  "cat": "Shock absorber",
  "compat": [
   "Renault Megane"
  ],
  "model": "Megane",
  "year": 2016,
  "engine": "Essence 1.6 VTi",
  "fr": "Amortisseur",
  "img": "img/p058.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Amortisseur من Bilstein للـ Renault Megane (2016, Essence 1.6 VTi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P059",
  "name": "Radiator - Dacia Lodgy",
  "ref": "DRB15006-059",
  "brand": "Denso",
  "cat": "Radiator",
  "compat": [
   "Dacia Lodgy"
  ],
  "model": "Lodgy",
  "year": 2017,
  "engine": "Diesel 1.5 BlueHDi",
  "fr": "Radiateur",
  "img": "img/p059.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Radiateur من Denso للـ Dacia Lodgy (2017, Diesel 1.5 BlueHDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P060",
  "name": "Common service kit - Citroen DS3",
  "ref": "LX 803-060",
  "brand": "Mahle",
  "cat": "Common service kit",
  "compat": [
   "Citroen DS3"
  ],
  "model": "DS3",
  "year": 2018,
  "engine": "Diesel 1.6 HDi",
  "fr": "Kit d'entretien",
  "img": "img/p060.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Kit d'entretien من Mahle للـ Citroen DS3 (2018, Diesel 1.6 HDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P061",
  "name": "Oil filter - Peugeot 508",
  "ref": "W 712/75-061",
  "brand": "Mann",
  "cat": "Oil filter",
  "compat": [
   "Peugeot 508"
  ],
  "model": "508",
  "year": 2019,
  "engine": "Essence 1.0 TCe",
  "fr": "Filtre à huile",
  "img": "img/p061.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à huile من Mann للـ Peugeot 508 (2019, Essence 1.0 TCe). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P062",
  "name": "Air filter - Renault Captur",
  "ref": "F 026 400 141-062",
  "brand": "Bosch",
  "cat": "Air filter",
  "compat": [
   "Renault Captur"
  ],
  "model": "Captur",
  "year": 2020,
  "engine": "Diesel 1.5 dCi",
  "fr": "Filtre à air",
  "img": "img/p062.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à air من Bosch للـ Renault Captur (2020, Diesel 1.5 dCi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P063",
  "name": "Fuel filter - Dacia Duster",
  "ref": "KL 669-063",
  "brand": "Mahle",
  "cat": "Fuel filter",
  "compat": [
   "Dacia Duster"
  ],
  "model": "Duster",
  "year": 2021,
  "engine": "Essence 0.9 TCE",
  "fr": "Filtre à carburant",
  "img": "img/p063.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à carburant من Mahle للـ Dacia Duster (2021, Essence 0.9 TCE). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P064",
  "name": "Cabin filter - Citroen Berlingo",
  "ref": "AHC165-064",
  "brand": "PurflUX",
  "cat": "Cabin filter",
  "compat": [
   "Citroen Berlingo"
  ],
  "model": "Berlingo",
  "year": 2022,
  "engine": "Essence 1.4",
  "fr": "Filtre d'habitacle",
  "img": "img/p064.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre d'habitacle من PurflUX للـ Citroen Berlingo (2022, Essence 1.4). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P065",
  "name": "Brake pads - Peugeot 308",
  "ref": "0 986 494 012-065",
  "brand": "Bosch",
  "cat": "Brake pads",
  "compat": [
   "Peugeot 308"
  ],
  "model": "308",
  "year": 2015,
  "engine": "Essence 1.2 PureTech",
  "fr": "Plaquettes de frein",
  "img": "img/p065.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Plaquettes de frein من Bosch للـ Peugeot 308 (2015, Essence 1.2 PureTech). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P066",
  "name": "Brake disc - Renault Symbol",
  "ref": "0 986 479 110-066",
  "brand": "Bosch",
  "cat": "Brake disc",
  "compat": [
   "Renault Symbol"
  ],
  "model": "Symbol",
  "year": 2016,
  "engine": "Essence 1.6 VTi",
  "fr": "Disque de frein",
  "img": "img/p066.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Disque de frein من Bosch للـ Renault Symbol (2016, Essence 1.6 VTi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P067",
  "name": "Spark plug - Dacia Logan",
  "ref": "K20TT-067",
  "brand": "Denso",
  "cat": "Spark plug",
  "compat": [
   "Dacia Logan"
  ],
  "model": "Logan",
  "year": 2017,
  "engine": "Diesel 1.5 BlueHDi",
  "fr": "Bougie",
  "img": "img/p067.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Bougie من Denso للـ Dacia Logan (2017, Diesel 1.5 BlueHDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P068",
  "name": "Glow plug - Citroen C4",
  "ref": "DG-411-068",
  "brand": "Denso",
  "cat": "Glow plug",
  "compat": [
   "Citroen C4"
  ],
  "model": "C4",
  "year": 2018,
  "engine": "Diesel 1.6 HDi",
  "fr": "Bougie de préchauffage",
  "img": "img/p068.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Bougie de préchauffage من Denso للـ Citroen C4 (2018, Diesel 1.6 HDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P069",
  "name": "Timing belt - Peugeot 308 SW",
  "ref": "DT 9876-069",
  "brand": "Gates",
  "cat": "Timing belt",
  "compat": [
   "Peugeot 308 SW"
  ],
  "model": "308 SW",
  "year": 2019,
  "engine": "Essence 1.0 TCe",
  "fr": "Courroie de distribution",
  "img": "img/p069.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Courroie de distribution من Gates للـ Peugeot 308 SW (2019, Essence 1.0 TCe). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P070",
  "name": "Wiper blade - Renault Scenic",
  "ref": "VM400-070",
  "brand": "Valeo",
  "cat": "Wiper blade",
  "compat": [
   "Renault Scenic"
  ],
  "model": "Scenic",
  "year": 2020,
  "engine": "Diesel 1.5 dCi",
  "fr": "Essuie-glace",
  "img": "img/p070.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Essuie-glace من Valeo للـ Renault Scenic (2020, Diesel 1.5 dCi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P071",
  "name": "Bulb - Dacia Sandero",
  "ref": "8GH 002 089-133-071",
  "brand": "Hella",
  "cat": "Bulb",
  "compat": [
   "Dacia Sandero"
  ],
  "model": "Sandero",
  "year": 2021,
  "engine": "Essence 0.9 TCE",
  "fr": "Ampoule",
  "img": "img/p071.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Ampoule من Hella للـ Dacia Sandero (2021, Essence 0.9 TCE). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P072",
  "name": "Oxygen sensor - Citroen DS3",
  "ref": "250-24486-072",
  "brand": "Walker",
  "cat": "Oxygen sensor",
  "compat": [
   "Citroen DS3"
  ],
  "model": "DS3",
  "year": 2022,
  "engine": "Essence 1.4",
  "fr": "Capteur lambda",
  "img": "img/p072.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Capteur lambda من Walker للـ Citroen DS3 (2022, Essence 1.4). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P073",
  "name": "Shock absorber - Peugeot 3008",
  "ref": "312 309-073",
  "brand": "Sachs",
  "cat": "Shock absorber",
  "compat": [
   "Peugeot 3008"
  ],
  "model": "3008",
  "year": 2015,
  "engine": "Essence 1.2 PureTech",
  "fr": "Amortisseur",
  "img": "img/p073.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Amortisseur من Sachs للـ Peugeot 3008 (2015, Essence 1.2 PureTech). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P074",
  "name": "Radiator - Renault Kadjar",
  "ref": "731483-074",
  "brand": "Valeo",
  "cat": "Radiator",
  "compat": [
   "Renault Kadjar"
  ],
  "model": "Kadjar",
  "year": 2016,
  "engine": "Essence 1.6 VTi",
  "fr": "Radiateur",
  "img": "img/p074.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Radiateur من Valeo للـ Renault Kadjar (2016, Essence 1.6 VTi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P075",
  "name": "Common service kit - Dacia Dokker",
  "ref": "07079-075",
  "brand": "Febi",
  "cat": "Common service kit",
  "compat": [
   "Dacia Dokker"
  ],
  "model": "Dokker",
  "year": 2017,
  "engine": "Diesel 1.5 BlueHDi",
  "fr": "Kit d'entretien",
  "img": "img/p075.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Kit d'entretien من Febi للـ Dacia Dokker (2017, Diesel 1.5 BlueHDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P076",
  "name": "Oil filter - Citroen Berlingo",
  "ref": "A1208-076",
  "brand": "PurflUX",
  "cat": "Oil filter",
  "compat": [
   "Citroen Berlingo"
  ],
  "model": "Berlingo",
  "year": 2018,
  "engine": "Diesel 1.6 HDi",
  "fr": "Filtre à huile",
  "img": "img/p076.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à huile من PurflUX للـ Citroen Berlingo (2018, Diesel 1.6 HDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P077",
  "name": "Air filter - Peugeot 5008",
  "ref": "C 2473-077",
  "brand": "Mann",
  "cat": "Air filter",
  "compat": [
   "Peugeot 5008"
  ],
  "model": "5008",
  "year": 2019,
  "engine": "Essence 1.0 TCe",
  "fr": "Filtre à air",
  "img": "img/p077.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à air من Mann للـ Peugeot 5008 (2019, Essence 1.0 TCe). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P078",
  "name": "Fuel filter - Renault Clio",
  "ref": "F 026 402 016-078",
  "brand": "Bosch",
  "cat": "Fuel filter",
  "compat": [
   "Renault Clio"
  ],
  "model": "Clio",
  "year": 2020,
  "engine": "Diesel 1.5 dCi",
  "fr": "Filtre à carburant",
  "img": "img/p078.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à carburant من Bosch للـ Renault Clio (2020, Diesel 1.5 dCi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P079",
  "name": "Cabin filter - Dacia Lodgy",
  "ref": "LAK 177-079",
  "brand": "Mahle",
  "cat": "Cabin filter",
  "compat": [
   "Dacia Lodgy"
  ],
  "model": "Lodgy",
  "year": 2021,
  "engine": "Essence 0.9 TCE",
  "fr": "Filtre d'habitacle",
  "img": "img/p079.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre d'habitacle من Mahle للـ Dacia Lodgy (2021, Essence 0.9 TCE). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P080",
  "name": "Brake pads - Citroen C4",
  "ref": "GDB1651-080",
  "brand": "TRW",
  "cat": "Brake pads",
  "compat": [
   "Citroen C4"
  ],
  "model": "C4",
  "year": 2022,
  "engine": "Essence 1.4",
  "fr": "Plaquettes de frein",
  "img": "img/p080.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Plaquettes de frein من TRW للـ Citroen C4 (2022, Essence 1.4). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P081",
  "name": "Brake disc - Peugeot 2008",
  "ref": "09.9771.10-081",
  "brand": "Brembo",
  "cat": "Brake disc",
  "compat": [
   "Peugeot 2008"
  ],
  "model": "2008",
  "year": 2015,
  "engine": "Essence 1.2 PureTech",
  "fr": "Disque de frein",
  "img": "img/p081.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Disque de frein من Brembo للـ Peugeot 2008 (2015, Essence 1.2 PureTech). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P082",
  "name": "Spark plug - Renault Duster",
  "ref": "0 242 235 666-082",
  "brand": "Bosch",
  "cat": "Spark plug",
  "compat": [
   "Renault Duster"
  ],
  "model": "Duster",
  "year": 2016,
  "engine": "Essence 1.6 VTi",
  "fr": "Bougie",
  "img": "img/p082.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Bougie من Bosch للـ Renault Duster (2016, Essence 1.6 VTi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P083",
  "name": "Glow plug - Dacia Duster",
  "ref": "0100221106-083",
  "brand": "Beru",
  "cat": "Glow plug",
  "compat": [
   "Dacia Duster"
  ],
  "model": "Duster",
  "year": 2017,
  "engine": "Diesel 1.5 BlueHDi",
  "fr": "Bougie de préchauffage",
  "img": "img/p083.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Bougie de préchauffage من Beru للـ Dacia Duster (2017, Diesel 1.5 BlueHDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P084",
  "name": "Timing belt - Citroen DS3",
  "ref": "1 987 949 630-084",
  "brand": "Bosch",
  "cat": "Timing belt",
  "compat": [
   "Citroen DS3"
  ],
  "model": "DS3",
  "year": 2018,
  "engine": "Diesel 1.6 HDi",
  "fr": "Courroie de distribution",
  "img": "img/p084.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Courroie de distribution من Bosch للـ Citroen DS3 (2018, Diesel 1.6 HDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P085",
  "name": "Wiper blade - Peugeot 208",
  "ref": "A 339 S-085",
  "brand": "Bosch",
  "cat": "Wiper blade",
  "compat": [
   "Peugeot 208"
  ],
  "model": "208",
  "year": 2019,
  "engine": "Essence 1.0 TCe",
  "fr": "Essuie-glace",
  "img": "img/p085.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Essuie-glace من Bosch للـ Peugeot 208 (2019, Essence 1.0 TCe). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P086",
  "name": "Bulb - Renault Megane",
  "ref": "12972WHVSM-086",
  "brand": "Philips",
  "cat": "Bulb",
  "compat": [
   "Renault Megane"
  ],
  "model": "Megane",
  "year": 2020,
  "engine": "Diesel 1.5 dCi",
  "fr": "Ampoule",
  "img": "img/p086.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Ampoule من Philips للـ Renault Megane (2020, Diesel 1.5 dCi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P087",
  "name": "Oxygen sensor - Dacia Logan",
  "ref": "DOX-0151-087",
  "brand": "Denso",
  "cat": "Oxygen sensor",
  "compat": [
   "Dacia Logan"
  ],
  "model": "Logan",
  "year": 2021,
  "engine": "Essence 0.9 TCE",
  "fr": "Capteur lambda",
  "img": "img/p087.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Capteur lambda من Denso للـ Dacia Logan (2021, Essence 0.9 TCE). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P088",
  "name": "Shock absorber - Citroen Berlingo",
  "ref": "G8123-088",
  "brand": "Monroe",
  "cat": "Shock absorber",
  "compat": [
   "Citroen Berlingo"
  ],
  "model": "Berlingo",
  "year": 2022,
  "engine": "Essence 1.4",
  "fr": "Amortisseur",
  "img": "img/p088.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Amortisseur من Monroe للـ Citroen Berlingo (2022, Essence 1.4). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P089",
  "name": "Radiator - Peugeot 508",
  "ref": "60749A-089",
  "brand": "Nissens",
  "cat": "Radiator",
  "compat": [
   "Peugeot 508"
  ],
  "model": "508",
  "year": 2015,
  "engine": "Essence 1.2 PureTech",
  "fr": "Radiateur",
  "img": "img/p089.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Radiateur من Nissens للـ Peugeot 508 (2015, Essence 1.2 PureTech). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P090",
  "name": "Common service kit - Renault Captur",
  "ref": "C 2473-090",
  "brand": "Mann",
  "cat": "Common service kit",
  "compat": [
   "Renault Captur"
  ],
  "model": "Captur",
  "year": 2016,
  "engine": "Essence 1.6 VTi",
  "fr": "Kit d'entretien",
  "img": "img/p090.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Kit d'entretien من Mann للـ Renault Captur (2016, Essence 1.6 VTi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P091",
  "name": "Oil filter - Dacia Sandero",
  "ref": "OC 576-091",
  "brand": "Mahle",
  "cat": "Oil filter",
  "compat": [
   "Dacia Sandero"
  ],
  "model": "Sandero",
  "year": 2017,
  "engine": "Diesel 1.5 BlueHDi",
  "fr": "Filtre à huile",
  "img": "img/p091.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à huile من Mahle للـ Dacia Sandero (2017, Diesel 1.5 BlueHDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P092",
  "name": "Air filter - Citroen C4",
  "ref": "A1102-092",
  "brand": "PurflUX",
  "cat": "Air filter",
  "compat": [
   "Citroen C4"
  ],
  "model": "C4",
  "year": 2018,
  "engine": "Diesel 1.6 HDi",
  "fr": "Filtre à air",
  "img": "img/p092.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à air من PurflUX للـ Citroen C4 (2018, Diesel 1.6 HDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P093",
  "name": "Fuel filter - Peugeot 308",
  "ref": "WK 705-093",
  "brand": "Mann",
  "cat": "Fuel filter",
  "compat": [
   "Peugeot 308"
  ],
  "model": "308",
  "year": 2019,
  "engine": "Essence 1.0 TCe",
  "fr": "Filtre à carburant",
  "img": "img/p093.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre à carburant من Mann للـ Peugeot 308 (2019, Essence 1.0 TCe). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P094",
  "name": "Cabin filter - Renault Symbol",
  "ref": "1 987 432 101-094",
  "brand": "Bosch",
  "cat": "Cabin filter",
  "compat": [
   "Renault Symbol"
  ],
  "model": "Symbol",
  "year": 2020,
  "engine": "Diesel 1.5 dCi",
  "fr": "Filtre d'habitacle",
  "img": "img/p094.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Filtre d'habitacle من Bosch للـ Renault Symbol (2020, Diesel 1.5 dCi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P095",
  "name": "Brake pads - Dacia Dokker",
  "ref": "16900-095",
  "brand": "Febi",
  "cat": "Brake pads",
  "compat": [
   "Dacia Dokker"
  ],
  "model": "Dokker",
  "year": 2021,
  "engine": "Essence 0.9 TCE",
  "fr": "Plaquettes de frein",
  "img": "img/p095.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Plaquettes de frein من Febi للـ Dacia Dokker (2021, Essence 0.9 TCE). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P096",
  "name": "Brake disc - Citroen DS3",
  "ref": "DF4389-096",
  "brand": "TRW",
  "cat": "Brake disc",
  "compat": [
   "Citroen DS3"
  ],
  "model": "DS3",
  "year": 2022,
  "engine": "Essence 1.4",
  "fr": "Disque de frein",
  "img": "img/p096.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Disque de frein من TRW للـ Citroen DS3 (2022, Essence 1.4). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P097",
  "name": "Spark plug - Peugeot 308 SW",
  "ref": "BKR6EIX-097",
  "brand": "NGK",
  "cat": "Spark plug",
  "compat": [
   "Peugeot 308 SW"
  ],
  "model": "308 SW",
  "year": 2015,
  "engine": "Essence 1.2 PureTech",
  "fr": "Bougie",
  "img": "img/p097.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Bougie من NGK للـ Peugeot 308 SW (2015, Essence 1.2 PureTech). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P098",
  "name": "Glow plug - Renault Scenic",
  "ref": "Y-739J-098",
  "brand": "NGK",
  "cat": "Glow plug",
  "compat": [
   "Renault Scenic"
  ],
  "model": "Scenic",
  "year": 2016,
  "engine": "Essence 1.6 VTi",
  "fr": "Bougie de préchauffage",
  "img": "img/p098.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Bougie de préchauffage من NGK للـ Renault Scenic (2016, Essence 1.6 VTi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P099",
  "name": "Timing belt - Dacia Lodgy",
  "ref": "WM 98071-099",
  "brand": "Dayco",
  "cat": "Timing belt",
  "compat": [
   "Dacia Lodgy"
  ],
  "model": "Lodgy",
  "year": 2017,
  "engine": "Diesel 1.5 BlueHDi",
  "fr": "Courroie de distribution",
  "img": "img/p099.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Courroie de distribution من Dayco للـ Dacia Lodgy (2017, Diesel 1.5 BlueHDi). بيانات تجريبية للعرض.",
  "demo": true
 },
 {
  "id": "P100",
  "name": "Wiper blade - Citroen Berlingo",
  "ref": "DU-065L-100",
  "brand": "Denso",
  "cat": "Wiper blade",
  "compat": [
   "Citroen Berlingo"
  ],
  "model": "Berlingo",
  "year": 2018,
  "engine": "Diesel 1.6 HDi",
  "fr": "Essuie-glace",
  "img": "img/p100.svg",
  "imgFallback": "🔧",
  "stock": "متوفر",
  "desc": "نموذج Essuie-glace من Denso للـ Citroen Berlingo (2018, Diesel 1.6 HDi). بيانات تجريبية للعرض.",
  "demo": true
 }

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
