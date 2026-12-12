/**
 * USTA MARKET — Professional Online Tools Store
 * 105 ta haqiqiy turdagi mahsulot, noyob studiya SVG rasmlari,
 * localStorage savatcha/sevimlilar/solishtirish, qidiruv, filtrlar va buyurtma tizimi.
 */

// ==========================================
// 1. BACKEND / TELEGRAM INTEGRATSIYA SOZLAMALARI
// ==========================================
const ORDER_INTEGRATION_CONFIG = {
  backendConnected: false, // Haqiqiy API ulanganda true qiling
  apiEndpoint: "",         // Masalan: "https://api.ustamarket.uz/orders"
  telegramBotToken: "",    // Masalan: "123456:ABC-DEF..."
  telegramChatId: ""       // Masalan: "-100123456789"
};

// ==========================================
// 2. KATEGORIYALAR VA BRENDLAR RO'YXATI
// ==========================================
const CATEGORIES = [
  { id: "elektr-asboblar", name: "Elektr asboblar", visualType: "drill" },
  { id: "qol-asboblari", name: "Qo‘l asboblari", visualType: "hammer" },
  { id: "qurilish-materiallari", name: "Qurilish materiallari", visualType: "cement" },
  { id: "elektrik", name: "Elektrik mahsulotlari", visualType: "cable" },
  { id: "santexnika", name: "Santexnika", visualType: "faucet" },
  { id: "himoya", name: "Himoya vositalari", visualType: "helmet" },
  { id: "duradgorlik", name: "Duradgorlik asboblari", visualType: "handsaw" }
];

const BRANDS = [
  "BOSCH", "MAKITA", "DEWALT", "STANLEY", "TOTAL",
  "INGCO", "CROWN", "KNAUF", "CERESIT", "SCHNEIDER",
  "IEK", "GROHE", "VALTEC", "3M", "YATO"
];

// ==========================================
// 3. HAR BIR MAHSULOT TURI UCHUN STUDIYA SVG RASM GENERATORI
// ==========================================
function generateStudioProductSVG(visualType, variant = 0, label = "") {
  const palettes = [
    { primary: "#fbbf24", secondary: "#1e222b", accent: "#ef4444", metal: "#9ca3af" },
    { primary: "#0284c7", secondary: "#111827", accent: "#fbbf24", metal: "#cbd5e1" },
    { primary: "#16a34a", secondary: "#1f2937", accent: "#f59e0b", metal: "#94a3b8" },
    { primary: "#dc2626", secondary: "#18181b", accent: "#fbbf24", metal: "#d1d5db" },
    { primary: "#f59e0b", secondary: "#0f172a", accent: "#38bdf8", metal: "#9ca3af" }
  ];
  const p = palettes[variant % palettes.length];
  let shape = "";

  switch (visualType) {
    case "drill":
      shape = `
        <rect x="65" y="75" width="125" height="46" rx="10" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <rect x="190" y="83" width="38" height="30" rx="4" fill="#374151" stroke="#111" stroke-width="3"/>
        <polygon points="228,93 272,98 228,103" fill="${p.metal}" stroke="#111" stroke-width="2"/>
        <path d="M95,121 L82,185 L118,185 L128,121 Z" fill="${p.secondary}" stroke="#111" stroke-width="3"/>
        <rect x="70" y="185" width="62" height="22" rx="5" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <circle cx="115" cy="98" r="10" fill="${p.secondary}"/>
      `;
      break;
    case "perforator":
      shape = `
        <rect x="55" y="68" width="145" height="58" rx="12" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <rect x="200" y="78" width="34" height="38" rx="4" fill="#1f2937" stroke="#111" stroke-width="3"/>
        <line x1="234" y1="97" x2="282" y2="97" stroke="${p.metal}" stroke-width="8" stroke-linecap="round"/>
        <rect x="72" y="126" width="28" height="62" rx="6" fill="${p.secondary}" stroke="#111" stroke-width="3"/>
        <rect x="165" y="126" width="18" height="52" rx="4" fill="#374151" stroke="#111" stroke-width="2"/>
        <rect x="60" y="188" width="60" height="20" rx="4" fill="${p.accent}" stroke="#111" stroke-width="2"/>
      `;
      break;
    case "grinder":
      shape = `
        <rect x="95" y="86" width="160" height="40" rx="16" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <circle cx="85" cy="106" r="34" fill="#374151" stroke="#111" stroke-width="3"/>
        <circle cx="85" cy="106" r="46" fill="none" stroke="${p.metal}" stroke-width="6" stroke-dasharray="14 4"/>
        <rect x="125" y="55" width="14" height="32" rx="4" fill="${p.secondary}" stroke="#111" stroke-width="2"/>
        <circle cx="85" cy="106" r="10" fill="${p.primary}"/>
      `;
      break;
    case "jigsaw":
      shape = `
        <path d="M75,75 Q140,55 205,75 L215,135 L65,135 Z" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <rect x="55" y="135" width="175" height="14" rx="4" fill="${p.metal}" stroke="#111" stroke-width="3"/>
        <line x1="205" y1="149" x2="205" y2="195" stroke="#111" stroke-width="4"/>
        <path d="M95,88 L175,88 L175,105 L95,105 Z" fill="#ffffff" stroke="#111" stroke-width="2"/>
      `;
      break;
    case "circular_saw":
      shape = `
        <path d="M70,120 A75,75 0 0,1 220,120 Z" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <circle cx="145" cy="128" r="56" fill="${p.metal}" stroke="#111" stroke-width="3" stroke-dasharray="10 5"/>
        <circle cx="145" cy="128" r="14" fill="${p.secondary}"/>
        <rect x="55" y="134" width="185" height="12" rx="3" fill="#1f2937"/>
      `;
      break;
    case "welder":
      shape = `
        <rect x="65" y="65" width="170" height="115" rx="12" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <rect x="85" y="82" width="65" height="32" rx="4" fill="#111827"/>
        <text x="117" y="104" fill="#22c55e" font-family="monospace" font-size="16" font-weight="bold" text-anchor="middle">250A</text>
        <circle cx="185" cy="98" r="14" fill="${p.secondary}" stroke="#fff" stroke-width="2"/>
        <circle cx="105" cy="152" r="10" fill="#ef4444" stroke="#111" stroke-width="2"/>
        <circle cx="145" cy="152" r="10" fill="#111827" stroke="#fff" stroke-width="2"/>
      `;
      break;
    case "compressor":
      shape = `
        <rect x="55" y="115" width="190" height="65" rx="32" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <rect x="110" y="65" width="75" height="50" rx="8" fill="${p.secondary}" stroke="#111" stroke-width="3"/>
        <circle cx="85" cy="185" r="18" fill="#111827" stroke="${p.metal}" stroke-width="4"/>
        <circle cx="215" cy="185" r="18" fill="#111827" stroke="${p.metal}" stroke-width="4"/>
        <circle cx="195" cy="92" r="12" fill="#fff" stroke="#111" stroke-width="2"/>
      `;
      break;
    case "heatgun":
      shape = `
        <rect x="75" y="75" width="135" height="44" rx="10" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <rect x="210" y="83" width="46" height="28" rx="3" fill="${p.metal}" stroke="#111" stroke-width="3"/>
        <path d="M100,119 L88,185 L122,185 L132,119 Z" fill="${p.secondary}" stroke="#111" stroke-width="3"/>
      `;
      break;
    case "generator":
      shape = `
        <rect x="55" y="65" width="190" height="125" rx="10" fill="none" stroke="${p.secondary}" stroke-width="7"/>
        <rect x="70" y="72" width="160" height="32" rx="6" fill="${p.primary}" stroke="#111" stroke-width="2"/>
        <rect x="75" y="112" width="150" height="66" rx="8" fill="#374151" stroke="#111" stroke-width="2"/>
        <circle cx="195" cy="145" r="14" fill="${p.accent}"/>
      `;
      break;
    case "hammer":
      shape = `
        <rect x="138" y="85" width="24" height="125" rx="8" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <path d="M85,55 L205,55 L220,75 L205,88 L85,88 Z" fill="#374151" stroke="#111" stroke-width="3"/>
        <rect x="138" y="150" width="24" height="60" rx="6" fill="${p.secondary}"/>
      `;
      break;
    case "screwdriver":
      shape = `
        <rect x="132" y="115" width="36" height="90" rx="14" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <rect x="145" y="45" width="10" height="70" fill="${p.metal}" stroke="#111" stroke-width="2"/>
        <polygon points="143,45 157,45 154,32 146,32" fill="#374151"/>
        <line x1="142" y1="130" x2="142" y2="190" stroke="${p.secondary}" stroke-width="4"/>
        <line x1="158" y1="130" x2="158" y2="190" stroke="${p.secondary}" stroke-width="4"/>
      `;
      break;
    case "pliers":
      shape = `
        <path d="M115,120 Q95,165 105,205" fill="none" stroke="${p.primary}" stroke-width="14" stroke-linecap="round"/>
        <path d="M185,120 Q205,165 195,205" fill="none" stroke="${p.primary}" stroke-width="14" stroke-linecap="round"/>
        <path d="M135,55 L145,115 L155,115 L165,55 Z" fill="${p.metal}" stroke="#111" stroke-width="3"/>
        <circle cx="150" cy="115" r="12" fill="#374151" stroke="#111" stroke-width="3"/>
      `;
      break;
    case "wrench":
      shape = `
        <rect x="138" y="75" width="24" height="105" rx="6" fill="${p.metal}" stroke="#111" stroke-width="3"/>
        <circle cx="150" cy="65" r="26" fill="${p.metal}" stroke="#111" stroke-width="3"/>
        <rect x="140" y="38" width="20" height="26" fill="#ffffff"/>
        <circle cx="150" cy="185" r="22" fill="${p.metal}" stroke="#111" stroke-width="3"/>
        <circle cx="150" cy="185" r="10" fill="#ffffff" stroke="#111" stroke-width="2"/>
      `;
      break;
    case "tape":
      shape = `
        <rect x="85" y="75" width="120" height="110" rx="28" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <circle cx="145" cy="130" r="32" fill="${p.secondary}" stroke="#111" stroke-width="3"/>
        <rect x="195" y="155" width="48" height="14" fill="#fef08a" stroke="#111" stroke-width="2"/>
        <path d="M243,152 L243,176" stroke="#111" stroke-width="4"/>
      `;
      break;
    case "level":
      shape = `
        <rect x="45" y="102" width="210" height="36" rx="5" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <rect x="132" y="108" width="36" height="24" rx="4" fill="#ecfccb" stroke="#111" stroke-width="2"/>
        <circle cx="150" cy="120" r="5" fill="#16a34a"/>
        <rect x="45" y="102" width="16" height="36" fill="${p.secondary}"/>
        <rect x="239" y="102" width="16" height="36" fill="${p.secondary}"/>
      `;
      break;
    case "cement":
      shape = `
        <rect x="85" y="50" width="130" height="155" rx="10" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <rect x="98" y="78" width="104" height="58" rx="4" fill="${p.secondary}"/>
        <text x="150" y="105" fill="#ffffff" font-family="sans-serif" font-size="15" font-weight="900" text-anchor="middle">PRO MIX</text>
        <text x="150" y="125" fill="${p.primary}" font-family="sans-serif" font-size="13" font-weight="800" text-anchor="middle">25 / 50 KG</text>
      `;
      break;
    case "bucket":
      shape = `
        <polygon points="85,78 215,78 202,195 98,195" fill="#f9fafb" stroke="#111" stroke-width="3"/>
        <rect x="78" y="65" width="144" height="16" rx="4" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <rect x="102" y="105" width="96" height="54" rx="4" fill="${p.primary}"/>
        <text x="150" y="137" fill="#111" font-family="sans-serif" font-size="14" font-weight="900" text-anchor="middle">10 L / KG</text>
      `;
      break;
    case "foam":
      shape = `
        <rect x="122" y="78" width="56" height="125" rx="12" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <polygon points="135,78 165,78 156,55 144,55" fill="#374151" stroke="#111" stroke-width="2"/>
        <line x1="150" y1="55" x2="195" y2="38" stroke="#e5e7eb" stroke-width="5"/>
        <rect x="128" y="105" width="44" height="65" fill="${p.secondary}"/>
      `;
      break;
    case "cable":
      shape = `
        <circle cx="150" cy="122" r="62" fill="none" stroke="${p.secondary}" stroke-width="18"/>
        <circle cx="150" cy="122" r="44" fill="none" stroke="${p.primary}" stroke-width="10"/>
        <line x1="195" y1="165" x2="235" y2="195" stroke="${p.secondary}" stroke-width="10" stroke-linecap="round"/>
        <line x1="235" y1="195" x2="250" y2="202" stroke="#d97706" stroke-width="4"/>
      `;
      break;
    case "socket":
      shape = `
        <rect x="90" y="65" width="120" height="120" rx="14" fill="#f8fafc" stroke="#111" stroke-width="3"/>
        <circle cx="150" cy="125" r="38" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="136" cy="125" r="6" fill="#111827"/>
        <circle cx="164" cy="125" r="6" fill="#111827"/>
      `;
      break;
    case "breaker":
      shape = `
        <rect x="105" y="55" width="90" height="140" rx="8" fill="#f8fafc" stroke="#111" stroke-width="3"/>
        <rect x="118" y="75" width="64" height="24" rx="4" fill="${p.primary}"/>
        <rect x="132" y="112" width="36" height="22" rx="4" fill="${p.accent}" stroke="#111" stroke-width="2"/>
      `;
      break;
    case "led":
      shape = `
        <path d="M110,125 C110,75 190,75 190,125 C190,145 172,155 172,168 L128,168 C128,155 110,145 110,125 Z" fill="#fef9c3" stroke="#111" stroke-width="3"/>
        <rect x="130" y="168" width="40" height="28" rx="4" fill="${p.metal}" stroke="#111" stroke-width="3"/>
      `;
      break;
    case "faucet":
      shape = `
        <path d="M125,180 L125,115 Q125,65 170,65 Q205,65 205,105" fill="none" stroke="${p.metal}" stroke-width="18" stroke-linecap="round"/>
        <rect x="108" y="172" width="36" height="18" rx="4" fill="#374151"/>
        <rect x="88" y="135" width="45" height="10" rx="4" fill="${p.primary}" stroke="#111" stroke-width="2"/>
      `;
      break;
    case "pipe":
      shape = `
        <rect x="55" y="105" width="190" height="36" rx="4" fill="${p.metal}" stroke="#111" stroke-width="3"/>
        <rect x="48" y="99" width="22" height="48" rx="4" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <rect x="230" y="99" width="22" height="48" rx="4" fill="${p.primary}" stroke="#111" stroke-width="3"/>
      `;
      break;
    case "pump":
      shape = `
        <rect x="95" y="88" width="135" height="72" rx="12" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <circle cx="85" cy="124" r="36" fill="${p.secondary}" stroke="#111" stroke-width="3"/>
        <rect x="74" y="64" width="22" height="26" fill="${p.metal}" stroke="#111" stroke-width="2"/>
      `;
      break;
    case "helmet":
      shape = `
        <path d="M72,145 A78,72 0 0,1 228,145 Z" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <rect x="60" y="142" width="180" height="14" rx="7" fill="${p.secondary}" stroke="#111" stroke-width="2"/>
        <path d="M135,75 L165,75 L160,142 L140,142 Z" fill="rgba(255,255,255,0.35)"/>
      `;
      break;
    case "gloves":
      shape = `
        <path d="M95,190 L95,115 Q95,95 110,95 L110,125 L120,75 Q132,75 132,95 L136,70 Q148,70 148,95 L154,75 Q166,75 166,100 L182,110 Q192,120 175,145 L165,190 Z" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <rect x="95" y="170" width="70" height="22" fill="${p.secondary}"/>
      `;
      break;
    case "goggles":
      shape = `
        <rect x="62" y="95" width="78" height="48" rx="14" fill="#bae6fd" stroke="#111" stroke-width="3"/>
        <rect x="160" y="95" width="78" height="48" rx="14" fill="#bae6fd" stroke="#111" stroke-width="3"/>
        <path d="M140,115 Q150,105 160,115" fill="none" stroke="#111" stroke-width="4"/>
      `;
      break;
    case "boots":
      shape = `
        <path d="M95,65 L145,65 L145,145 L205,155 Q218,162 215,185 L90,185 Z" fill="${p.secondary}" stroke="#111" stroke-width="3"/>
        <rect x="88" y="182" width="130" height="14" rx="4" fill="${p.primary}" stroke="#111" stroke-width="2"/>
      `;
      break;
    case "handsaw":
      shape = `
        <polygon points="85,95 245,115 245,145 85,165" fill="${p.metal}" stroke="#111" stroke-width="3"/>
        <path d="M55,85 L95,85 L95,175 L55,175 Q45,130 55,85 Z" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <rect x="64" y="108" width="16" height="44" rx="6" fill="#ffffff"/>
      `;
      break;
    case "plane":
      shape = `
        <rect x="65" y="128" width="170" height="28" rx="4" fill="${p.secondary}" stroke="#111" stroke-width="3"/>
        <polygon points="135,128 165,75 182,82 152,128" fill="${p.metal}" stroke="#111" stroke-width="2"/>
        <circle cx="95" cy="112" r="14" fill="${p.primary}" stroke="#111" stroke-width="2"/>
        <rect x="188" y="95" width="20" height="34" rx="6" fill="${p.primary}" stroke="#111" stroke-width="2"/>
      `;
      break;
    default:
      shape = `
        <rect x="85" y="75" width="130" height="100" rx="16" fill="${p.primary}" stroke="#111" stroke-width="3"/>
        <circle cx="150" cy="125" r="28" fill="${p.secondary}"/>
      `;
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="300" height="240" viewBox="0 0 300 240">
      <defs>
        <radialGradient id="bgGrad_${visualType}_${variant}" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#f1f5f9"/>
        </radialGradient>
      </defs>
      <rect width="300" height="240" fill="url(#bgGrad_${visualType}_${variant})"/>
      <ellipse cx="150" cy="212" rx="85" ry="10" fill="rgba(15,23,42,0.12)"/>
      ${shape}
      <text x="150" y="230" fill="#64748b" font-family="Inter, sans-serif" font-size="10" font-weight="700" text-anchor="middle">${label.slice(0, 32)}</text>
    </svg>
  `.trim();

  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// ==========================================
// 4. 105 TA NOYOB PROFESSIONAL MAHSULOT BAZASI
// ==========================================
const RAW_PRODUCTS_BLUEPRINT = [
  // 1. ELEKTR ASBOBLAR (20 ta)
  ["Drel zarbali Bosch GSB 13 RE (600 Vt)", "elektr-asboblar", "BOSCH", 780000, 920000, "drill", "600 Vt quvvatli ixcham zarbali drel, metall va beton teshish uchun."],
  ["Drel-shurupovyort akkumulyatorli Makita DF333D", "elektr-asboblar", "MAKITA", 1150000, 1350000, "drill", "12V Li-Ion ikkita akkumulyatorli professional shurupovyort."],
  ["Drel tarmoqli DeWalt DWD024 (701 Vt)", "elektr-asboblar", "DEWALT", 940000, 1080000, "drill", "Tez qisuvchi patronli va tezlikni sozlovchi yengil drel."],
  ["Drel mikser TOTAL TD514126 (1400 Vt)", "elektr-asboblar", "TOTAL", 890000, 890000, "drill", "Qorishma aralashtirish va yirik diametrli teshiklar ochish uchun."],
  ["Perforator Bosch GBH 2-26 DRE SDS-Plus", "elektr-asboblar", "BOSCH", 1650000, 1950000, "perforator", "800 Vt, 2.7 J zarba kuchi, 3 rejimli afsonaviy perforator."],
  ["Perforator Makita HR2470 (780 Vt)", "elektr-asboblar", "MAKITA", 1720000, 1980000, "perforator", "Beton va g'isht devorlarni buzish hamda burg'ulash uchun."],
  ["Perforator og'ir SDS-Max INGCO RH150028", "elektr-asboblar", "INGCO", 1480000, 1750000, "perforator", "1500 Vt quvvat va 5.5 J zarba kuchiga ega og'ir perforator."],
  ["Bolgarka (Burchakli silliqlagich) Bosch GWS 750-125", "elektr-asboblar", "BOSCH", 690000, 810000, "grinder", "125 mm diskli, 750 Vt quvvatli yuqori aylanishli bolgarka."],
  ["Bolgarka katta DeWalt DWE492 (230 mm, 2200 Vt)", "elektr-asboblar", "DEWALT", 1590000, 1820000, "grinder", "Qalin metall va beton plitalarni kesish uchun kuchli bolgarka."],
  ["Bolgarka akkumulyatorli TOTAL TAGLI21154", "elektr-asboblar", "TOTAL", 1120000, 1290000, "grinder", "20V cho'tkasiz (Brushless) motorli avtonom bolgarka."],
  ["Elektr lobzik Makita 4329 (450 Vt)", "elektr-asboblar", "MAKITA", 880000, 990000, "jigsaw", "Yog'och, fanera va alyuminiyni figurali kesish uchun."],
  ["Elektr lobzik CROWN CT15189 (710 Vt)", "elektr-asboblar", "CROWN", 640000, 750000, "jigsaw", "Lazer yo'naltirgichli va mayatnik yurishli lobzik."],
  ["Elektr diskli arra (Sirkulyarka) Bosch GKS 190", "elektr-asboblar", "BOSCH", 1680000, 1890000, "circular_saw", "1400 Vt, 190 mm disk, 70 mm chuqurlikda kesish imkoniyati."],
  ["Elektr zanjirli arra Makita UC3541A (1800 Vt)", "elektr-asboblar", "MAKITA", 1540000, 1750000, "circular_saw", "Shina uzunligi 35 sm, avtomatik moylash tizimli arra."],
  ["Shurupovyort zarbali (Gaykovyort) DeWalt DCF887", "elektr-asboblar", "DEWALT", 1850000, 2150000, "drill", "18V XR Li-Ion, 205 Nm aylanish momentiga ega gaykovyort."],
  ["Payvandlash apparati invertor TOTAL TW22506 (250A)", "elektr-asboblar", "TOTAL", 1240000, 1450000, "welder", "IGBT texnologiyali, 1.6–5.0 mm elektrodlar bilan ishlaydi."],
  ["Payvandlash apparati yarim avtomat MIG/MMA INGCO", "elektr-asboblar", "INGCO", 2450000, 2850000, "welder", "Simli va elektrodli professional payvandlash uskunasi."],
  ["Havo kompressori moyli CROWN 50 L (2.2 kVt)", "elektr-asboblar", "CROWN", 2150000, 2400000, "compressor", "50 litrli resiver, bo'yash va pnevmo-asboblar uchun."],
  ["Qurilish feni texnik Bosch GHG 20-63 (2000 Vt)", "elektr-asboblar", "BOSCH", 980000, 1140000, "heatgun", "50°C dan 630°C gacha raqamli harorat boshqaruvli fen."],
  ["Elektr generator benzinli TOTAL TP135006 (3.5 kVt)", "elektr-asboblar", "TOTAL", 4350000, 4900000, "generator", "Mis o'ramli alternator, qurilish maydoni uchun zaxira energiya."],

  // 2. QO‘L ASBOBLARI (18 ta)
  ["Bolg'a duradgorlik Stanley FatMax 570 g", "qol-asboblari", "STANLEY", 145000, 175000, "hammer", "Tebranishni yutuvchi fiberglas dastali mustahkam bolg'a."],
  ["Bolg'a chilangarlik YATO YT-4505 (1000 g)", "qol-asboblari", "YATO", 115000, 115000, "hammer", "Chiniqtirilgan po'lat boshli og'ir chilangarlik bolg'asi."],
  ["Kuvolda (Og'ir bolg'a) TOTAL THT723006 (3 kg)", "qol-asboblari", "TOTAL", 195000, 230000, "hammer", "Beton va toshlarni sindirish uchun 3 kg lik kuvolda."],
  ["Otvyortkalar to'plami 8 dona magnitli Stanley", "qol-asboblari", "STANLEY", 165000, 195000, "screwdriver", "Cr-V po'lat, tekis va krest uchli ergonomik otvyortkalar."],
  ["Otvyortka indikatorli va dielektrik 1000V YATO", "qol-asboblari", "YATO", 135000, 160000, "screwdriver", "Elektriklar uchun VDE 1000V sertifikatlangan to'plam."],
  ["Ombir (Passatiji) professional INGCO 200 mm", "qol-asboblari", "INGCO", 78000, 95000, "pliers", "Ikki komponentli sirpanmaydigan dastali ombir."],
  ["Yon keskich (Kusachki) va uzun burunli ombir 3 dona", "qol-asboblari", "TOTAL", 155000, 185000, "pliers", "Sim kesish va mayda montaj ishlari uchun universal jamlanma."],
  ["Gayka kalitlari to'plami 12 dona (6–22 mm) YATO", "qol-asboblari", "YATO", 290000, 340000, "wrench", "Xrom-vanadiyli kombinatsiyalangan ochiq va halqali kalitlar."],
  ["Razvodnoy kalit (Shved kaliti) Stanley 250 mm", "qol-asboblari", "STANLEY", 130000, 155000, "wrench", "Millimetr shkalali keng ochiluvchi gayka kaliti."],
  ["Torsoviy golovkalar to'plami 46 dona YATO", "qol-asboblari", "YATO", 420000, 490000, "wrench", "Treshotka va bita uchliklari bilan chamadonli to'plam."],
  ["Ruletka o'lchov lentasi Stanley Tylon 5m x 19mm", "qol-asboblari", "STANLEY", 65000, 80000, "tape", "Neylon qoplamali yeyilmaydigan shkalali ruletka."],
  ["Ruletka magnitli TOTAL 8m x 25mm", "qol-asboblari", "TOTAL", 85000, 105000, "tape", "Avto-stop mexanizmli va ikki tomonlama shkalali ruletka."],
  ["Nivelir (Suv tarozi) magnitli 80 sm CROWN", "qol-asboblari", "CROWN", 140000, 170000, "level", "3 ta ko'zli, zarbaga chidamli alyuminiy profil nivelir."],
  ["Lazer nivelir 3D (12 chiziqli yashil nur) INGCO", "qol-asboblari", "INGCO", 1180000, 1390000, "level", "O'zini tekislovchi yashil lazerli qurilish niveliri."],
  ["Qurilish pichog'i metall korpusli 18 mm Stanley", "qol-asboblari", "STANLEY", 48000, 60000, "screwdriver", "Gipsokarton va gilam kesish uchun mustahkam pichoq."],
  ["Egovlar to'plami (metall va yog'och uchun) 5 dona", "qol-asboblari", "TOTAL", 110000, 130000, "wrench", "Yassi, yumaloq va uchburchak shakldagi chiniqtirilgan egovlar."],
  ["Metall kesish qo'l arrasi (Nojovka) 300 mm", "qol-asboblari", "INGCO", 68000, 82000, "handsaw", "Alyuminiy ramkali bi-metall polotnoli qo'l arrasi."],
  ["Qisqich (Strubsina) tez qisuvchi 300 mm YATO", "qol-asboblari", "YATO", 95000, 115000, "pliers", "Detallarni mahkam ushlab turish uchun F-simon qisqich."],

  // 3. QURILISH MATERIALLARI (15 ta)
  ["Sement M-500 yuqori mustahkamlikdagi (50 kg)", "qurilish-materiallari", "KNAUF", 62000, 70000, "cement", "Beton quyish va yuk ko'taruvchi konstruksiyalar uchun."],
  ["Shpaklyovka gipsli Knauf HP Finish (25 kg)", "qurilish-materiallari", "KNAUF", 74000, 85000, "cement", "Devor va shiftlarni bo'yoqqa silliq tayyorlash uchun."],
  ["Shpaklyovka tayyor akril Ceresit IN 46 (15 kg)", "qurilish-materiallari", "CERESIT", 145000, 170000, "bucket", "Oq rangli, qo'llashga tayyor super-finish shpaklyovka."],
  ["Qurilish gipsi (Alebastr) tez qotuvchi (20 kg)", "qurilish-materiallari", "KNAUF", 42000, 50000, "cement", "Elektrik podrozetniklar va yoriqlarni tez mahkamlash uchun."],
  ["Montaj ko'pigi professional pistolet uchun 750 ml", "qurilish-materiallari", "CERESIT", 58000, 68000, "foam", "Eshik va deraza romlarini o'rnatish uchun kam kengayuvchi ko'pik."],
  ["Montaj ko'pigi qishki (-18°C gacha) 850 ml", "qurilish-materiallari", "TOTAL", 64000, 75000, "foam", "Sovuq havoda ham zich struktura beruvchi montaj ko'pigi."],
  ["Silikon germetik sanitariya (oq, 280 ml) Ceresit CS 25", "qurilish-materiallari", "CERESIT", 45000, 54000, "foam", "Zamburug'ga qarshi himoyali suv o'tkazmas silikon."],
  ["Poliuretan germetik qurilish choklari uchun 600 ml", "qurilish-materiallari", "CERESIT", 69000, 82000, "foam", "Elastik va ob-havoga chidamli fasad germetigi."],
  ["Vodoemulsiya bo'yoq ichki devorlar uchun oq (10 L)", "qurilish-materiallari", "CERESIT", 210000, 245000, "bucket", "Yuvishga chidamli, hidsiz va tez quruvchi mat bo'yoq."],
  ["Fasad bo'yog'i akril ob-havoga chidamli (10 L)", "qurilish-materiallari", "CERESIT", 285000, 330000, "bucket", "Quyosh nuri va yomg'irdan himoyalovchi tashqi bo'yoq."],
  ["Gruntovka chuqur singuvchi Knauf Tiefengrund (10 L)", "qurilish-materiallari", "KNAUF", 135000, 158000, "bucket", "Sirtni mustahkamlaydi va bo'yoq/yelim sarfini kamaytiradi."],
  ["Betonokontakt yopishqoqlikni oshiruvchi grunt (15 kg)", "qurilish-materiallari", "KNAUF", 195000, 225000, "bucket", "Silliq beton yuzalarga suvoq va kafel yopishtirishdan oldin."],
  ["Kafel yelimi kuchaytirilgan Ceresit CM 11 (25 kg)", "qurilish-materiallari", "CERESIT", 78000, 92000, "cement", "Keramik plitka va kafelni ichki va tashqi yopishtirish uchun."],
  ["Keramogranit uchun elastik yelim Ceresit CM 16 (25 kg)", "qurilish-materiallari", "CERESIT", 115000, 135000, "cement", "Issiq pol va katta o'lchamli keramogranit plitalar uchun."],
  ["O'zi tekislanuvchi pol aralashmasi (Nalivnoy pol) 25 kg", "qurilish-materiallari", "KNAUF", 88000, 102000, "cement", "Laminat va linoleum ostini ideal tekislash aralashmasi."],

  // 4. ELEKTRIK UCHUN (15 ta)
  ["Elektr kabel mis VVGng-LS 3x2.5 (100 metr)", "elektrik", "IEK", 890000, 1020000, "cable", "Yonmaydigan izolyatsiyali, rozetka liniyalari uchun mis kabel."],
  ["Elektr kabel mis VVGng-LS 3x1.5 (100 metr)", "elektrik", "IEK", 560000, 640000, "cable", "Yoritish tizimlari uchun sof mis o'tkazgichli kabel."],
  ["Rozetka yerga ulangan (Zazemleniye) Schneider Asfora", "elektrik", "SCHNEIDER", 34000, 42000, "socket", "16A, 250V, bolalardan himoya pardali oq rozetka."],
  ["Ikki o'rinli rozetka tashqi o'rnatish IP54 namlikdan himoya", "elektrik", "IEK", 48000, 58000, "socket", "Garaj, ustaxona va tashqi devorlar uchun himoyalangan rozetka."],
  ["Vilka rezina zarbaga chidamli 16A 2P+E", "elektrik", "SCHNEIDER", 28000, 35000, "socket", "Qurilish maydonidagi og'ir yuklamali uskunalar uchun vilka."],
  ["Avtomat o'chirgich Schneider Easy9 1P 16A (C)", "elektrik", "SCHNEIDER", 36000, 44000, "breaker", "Qisqa tutashuv va ortiqcha yuklamadan ishonchli himoya."],
  ["Avtomat o'chirgich uch fazali IEK 3P 32A", "elektrik", "IEK", 85000, 102000, "breaker", "380V tarmoq va dastgohlar himoyasi uchun avtomat."],
  ["UZO (Differensial himoya) Schneider 2P 40A 30mA", "elektrik", "SCHNEIDER", 240000, 285000, "breaker", "Insonni tok urishidan va yong'indan himoyalovchi qurilma."],
  ["Elektr izolyatsiya lentasi PVX 19mm x 20m (5 dona)", "elektrik", "3M", 38000, 46000, "cable", "Yuqori yopishqoqlikka ega olovga chidamli izolyatsiya lentasi."],
  ["Uzaytirgich g'altakli (Katushka) 30 metr 4 rozetkali", "elektrik", "IEK", 385000, 445000, "cable", "Termo-himoyali, mis kabelli ustaxona uzaytirgichi."],
  ["LED projektor ko'cha va qurilish uchun 100 Vt IP65", "elektrik", "IEK", 145000, 175000, "led", "6500K yorqin oq nur, chang va yomg'irdan to'liq himoyalangan."],
  ["LED lampa E27 15 Vt (10 dona iqtisodiy paket)", "elektrik", "SCHNEIDER", 110000, 130000, "led", "Miltillamaydigan, uzoq xizmat muddatli LED chiroqlar."],
  ["Elektr shit qutisi ichki 24 modulli plastik IEK", "elektrik", "IEK", 125000, 148000, "breaker", "DIN-reykali va shaffof eshikli taqsimlash qutisi."],
  ["Vyklyuchatel (Kalit) ikki tugmali Schneider Asfora", "elektrik", "SCHNEIDER", 32000, 39000, "socket", "Zamonaviy dizaynli, uzoq muddatli mexanizmli kalit."],
  ["Kabel kanali (Korob) 40x25 mm (2 metr x 10 dona)", "elektrik", "IEK", 95000, 115000, "pipe", "Ochiq simlarni tartibli va xavfsiz yotqizish uchun kanal."],

  // 5. SANTEXNIKA (15 ta)
  ["Suv krani sharli latun Valtec 1/2\" (ichki-tashqi)", "santexnika", "VALTEC", 46000, 55000, "faucet", "Nikel qoplamali mustahkam latun sharli kran."],
  ["Suv krani sharli Valtec 3/4\" (Bochka dastali)", "santexnika", "VALTEC", 64000, 76000, "faucet", "Isitish va suv ta'minoti magistrali uchun kran."],
  ["Polipropilen truba PPR d25 PN20 (4 metr)", "santexnika", "VALTEC", 38000, 45000, "pipe", "Sovuq va issiq suv quvurlari montaji uchun PPR truba."],
  ["Metall-plastik truba PEX-AL-PEX d16 (10 metr)", "santexnika", "VALTEC", 145000, 170000, "pipe", "Issiq pol va radiator ulash uchun egiluvchan truba."],
  ["Mufta va burchaklik (Ugolnik) PPR d25 to'plami (20 dona)", "santexnika", "VALTEC", 42000, 50000, "pipe", "Quvurlarni payvandlab ulash uchun sifatli fitinglar."],
  ["Suv filtri qo'pol tozalash (Koso'y filtr) latun 1/2\"", "santexnika", "VALTEC", 39000, 47000, "faucet", "Hisoblagich va smesitellarni qum-zangdan himoya qiladi."],
  ["Ichimlik suvi filtri 3 bosqichli kran bilan", "santexnika", "GROHE", 690000, 810000, "faucet", "Xlor, og'ir metallar va hidlardan tozalovchi filtr tizimi."],
  ["Smesitel oshxona uchun baland buriluvchi Grohe", "santexnika", "GROHE", 850000, 990000, "faucet", "Keramik kartrijli, xrom qoplamali zamonaviy smesitel."],
  ["Smesitel vanna va dush uchun Grohe Eurosmart", "santexnika", "GROHE", 980000, 1150000, "faucet", "Avtomatik dush o'tkazgichli ishonchli nemis smesiteli."],
  ["Dush to'plami (Tropik dush + leyka + shtanga)", "santexnika", "GROHE", 760000, 890000, "faucet", "Zanglamaydigan po'latdan yasalgan to'liq dush tizimi."],
  ["Sifon rakovina uchun gofra va to'rli chiqish bilan", "santexnika", "VALTEC", 35000, 42000, "pipe", "Hid o'tkazmaydigan suv qulfli universal sifon."],
  ["Ventil radiator uchun burchakli 1/2\" Valtec", "santexnika", "VALTEC", 54000, 65000, "faucet", "Isitish batareyasi haroratini qo'lda sozlash ventili."],
  ["Suv nasosi sirtqi avtomatik 750 Vt (Stansiya)", "santexnika", "TOTAL", 1320000, 1520000, "pump", "Xususiy uylarda suv bosimini barqaror ushlab turuvchi nasos."],
  ["Sirkulyatsion nasos isitish tizimi uchun 25/60", "santexnika", "VALTEC", 540000, 630000, "pump", "Uch tezlikli, shovqinsiz ishlovchi isitish nasosi."],
  ["Sanitariya zig'ir tolasi (Lyon) + Unipak pasta to'plami", "santexnika", "VALTEC", 32000, 39000, "foam", "Rezba birikmalarini 100% zichlash uchun klassik germetik."],

  // 6. HIMOYA VOSITALARI (11 ta)
  ["Ishchi qo'lqoplar nitril qoplamali (12 juft)", "himoya", "3M", 72000, 88000, "gloves", "Moy va ishqalanishga chidamli, qo'lni sirpantirmaydi."],
  ["Payvandchi qo'lqoplari (Kragi) tabiiy charmdan", "himoya", "INGCO", 65000, 78000, "gloves", "Uchqun va yuqori haroratdan himoyalovchi uzun qo'lqop."],
  ["Himoya ko'zoynagi shaffof tirnalmaydigan 3M", "himoya", "3M", 45000, 55000, "goggles", "Bolgarka va drel bilan ishlaganda ko'zni uchqundan saqlaydi."],
  ["Payvandlash maskasi (Xameleon) avtomatik qorayuvchi", "himoya", "TOTAL", 290000, 345000, "helmet", "Quyosh batareyali, 0.0001 soniyada qorayuvchi xameleon maska."],
  ["Qurilish kaskasi zarbaga chidamli sariq 3M", "himoya", "3M", 75000, 90000, "helmet", "Ventilyatsiyali, bosh o'lchamiga moslanuvchi himoya kaskasi."],
  ["Respirator yarim maska ikki filtrli 3M 6200", "himoya", "3M", 260000, 310000, "goggles", "Bo'yoq bug'lari, chang va kimyoviy moddalardan himoya."],
  ["Changga qarshi respirator FFP2 klapanli (10 dona)", "himoya", "3M", 95000, 115000, "goggles", "Sement, shpaklyovka va yog'och changini 94% ushlab qoladi."],
  ["Maxsus ishchi kombinezon (Qora-sariq, ko'p cho'ntakli)", "himoya", "STANLEY", 280000, 330000, "boots", "Mustahkam rip-stop mato, asboblar uchun 10 ta cho'ntak."],
  ["Ishchi botinka po'lat tumshuqli (41–45 o'lcham)", "himoya", "INGCO", 320000, 375000, "boots", "200 J zarbaga chidamli metall tumshuq va teshilmas taglik."],
  ["Quloq himoyasi (Shovqinga qarshi naushnik) 3M Peltor", "himoya", "3M", 145000, 175000, "helmet", "Perforator va arra shovqinini 28 dB ga kamaytiradi."],
  ["Qurilish tizzaliklari gelli yumshoq qoplamali", "himoya", "STANLEY", 115000, 138000, "boots", "Kafel terish va pol ishlari uchun tizzani himoyalovchi vosita."],

  // 7. DURADGORLIK ASBOBLARI (11 ta)
  ["Qo'l randasi (Rubanok) metall korpusli 250 mm", "duradgorlik", "STANLEY", 185000, 220000, "plane", "Yog'och yuzasini silliqlash uchun sozlanuvchi tig'li randa."],
  ["Elektr randa Makita KP0800 (620 Vt, 82 mm)", "duradgorlik", "MAKITA", 1490000, 1720000, "plane", "Yuqori aniqlikda yog'och yo'nish uchun professional elektr randa."],
  ["Yog'och arrasi (Nojovka) 450 mm teflon qoplamali", "duradgorlik", "STANLEY", 95000, 115000, "handsaw", "3 qirrali o'tkir tishli, tez va toza kesuvchi yog'och arrasi."],
  ["Qurilish stepleri 3-in-1 metall korpusli + 1000 skoba", "duradgorlik", "STANLEY", 125000, 148000, "jigsaw", "Mebel matosi, fanera va izolyatsiyani qoqish uchun stepler."],
  ["Frezer vertikal Bosch POF 1200 AE (1200 Vt)", "duradgorlik", "BOSCH", 1580000, 1840000, "jigsaw", "Eshik qulfi o'yiqlari va dekorativ faskalar ochish uchun."],
  ["Duradgorlik qisqichi (Strubsina) 600 mm 2 dona", "duradgorlik", "YATO", 180000, 215000, "pliers", "Yog'och detallarni yelimlaganda mahkam siqib turish uchun."],
  ["Yog'och burg'ulari to'plami (Pero va spiral) 13 dona", "duradgorlik", "BOSCH", 135000, 160000, "drill", "6 mm dan 25 mm gacha aniq teshik ochuvchi burg'ular."],
  ["Forstner burg'ulari to'plami mebel petlyasi uchun 5 dona", "duradgorlik", "MAKITA", 145000, 170000, "drill", "15–35 mm o'lchamdagi tekis tubli teshiklar uchun."],
  ["Zımpara qog'ozlar to'plami (P60–P320) 25 varaq", "duradgorlik", "3M", 65000, 78000, "plane", "Yog'och va shpaklyovkani qo'lda va mashinada silliqlash uchun."],
  ["Orbital silliqlash mashinasi (Shlifmashina) Bosch GEX 125", "duradgorlik", "BOSCH", 1120000, 1290000, "grinder", "Chang yig'uvchi konteynerli ekssentrik silliqlagich."],
  ["Duradgorlik ugolnigi (Burchak o'lchagich) 300 mm alyuminiy", "duradgorlik", "STANLEY", 68000, 82000, "level", "90° va 45° burchaklarni aniq belgilash asbobi."]
];

// 105 ta mahsulotni to'liq obyektlarga aylantirish
const PRODUCTS = RAW_PRODUCTS_BLUEPRINT.map((item, idx) => {
  const [name, category, brand, price, oldPrice, visualType, description] = item;
  const discountPercent = oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : 0;
  const id = `UM-${1001 + idx}`;
  return {
    id,
    name,
    category,
    brand,
    price,
    oldPrice,
    discountPercent,
    rating: Number((4.5 + ((idx * 7) % 6) * 0.1).toFixed(1)),
    reviewsCount: 12 + ((idx * 13) % 85),
    stock: 4 + ((idx * 9) % 42),
    isNew: idx % 5 === 0,
    isBestseller: idx % 3 === 0 || discountPercent >= 15,
    description,
    image: generateStudioProductSVG(visualType, idx, name),
    specs: {
      "Artikul": id,
      "Brend": brand,
      "Kategoriya": CATEGORIES.find(c => c.id === category)?.name || category,
      "Kafolat": category === "elektr-asboblar" ? "12 oy rasmiy kafolat" : "Ishlab chiqaruvchi kafolati",
      "Holati": "Omborda mavjud"
    }
  };
});

// ==========================================
// 5. STATE MANAGEMENT (localStorage bilan)
// ==========================================
let state = {
  currentView: "home",
  activeCategory: "all",
  selectedProductId: null,
  searchQuery: "",
  selectedBrands: [],
  minPrice: null,
  maxPrice: null,
  onlyDiscount: false,
  onlyNew: false,
  onlyBestseller: false,
  sortBy: "default",
  cart: JSON.parse(localStorage.getItem("ustamarket_cart") || "[]"),
  favorites: JSON.parse(localStorage.getItem("ustamarket_favorites") || "[]"),
  compare: JSON.parse(localStorage.getItem("ustamarket_compare") || "[]")
};

function saveState() {
  localStorage.setItem("ustamarket_cart", JSON.stringify(state.cart));
  localStorage.setItem("ustamarket_favorites", JSON.stringify(state.favorites));
  localStorage.setItem("ustamarket_compare", JSON.stringify(state.compare));
  updateHeaderBadges();
}

function formatPrice(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// Buzilgan rasmlar uchun xavfsiz fallback
window.handleImgFallback = function(imgEl, title) {
  imgEl.onerror = null;
  imgEl.src = generateStudioProductSVG("default", 0, title || "USTA MARKET");
};

// ==========================================
// 6. NAVIGATSIYA VA SAHIFALARNI BOSHQARISH
// ==========================================
function navigateTo(target) {
  document.getElementById("mainNav").classList.remove("open");

  // Aktiv navigatsiya havolasini belgilash
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.nav === target);
  });

  // Barcha viewlarni yashirish
  document.querySelectorAll(".page-view").forEach(view => view.classList.remove("active"));

  const categoryIds = CATEGORIES.map(c => c.id);

  if (target === "home") {
    state.currentView = "home";
    document.getElementById("view-home").classList.add("active");
    renderHomePage();
  } else if (target === "all" || categoryIds.includes(target) || target === "discounts") {
    state.currentView = "catalog";
    document.getElementById("view-catalog").classList.add("active");

    if (target === "discounts") {
      state.activeCategory = "all";
      state.onlyDiscount = true;
      document.getElementById("filterDiscountOnly").checked = true;
    } else {
      state.activeCategory = target;
      if (target !== "all") {
        state.onlyDiscount = false;
        document.getElementById("filterDiscountOnly").checked = false;
      }
    }
    syncSidebarCategoryCheckboxes();
    renderCatalog();
  } else if (target === "favorites") {
    state.currentView = "favorites";
    document.getElementById("view-favorites").classList.add("active");
    renderFavoritesPage();
  } else if (target === "compare") {
    state.currentView = "compare";
    document.getElementById("view-compare").classList.add("active");
    renderComparePage();
  } else if (target === "cart") {
    state.currentView = "cart";
    document.getElementById("view-cart").classList.add("active");
    renderCartPage();
  } else if (target === "checkout") {
    if (state.cart.length === 0) {
      showToast("Avval savatchaga mahsulot qo'shing!");
      navigateTo("all");
      return;
    }
    state.currentView = "checkout";
    document.getElementById("view-checkout").classList.add("active");
    renderCheckoutPage();
  } else if (target === "about") {
    state.currentView = "about";
    document.getElementById("view-about").classList.add("active");
  } else if (target === "contact") {
    state.currentView = "contact";
    document.getElementById("view-contact").classList.add("active");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openProductDetail(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  state.selectedProductId = productId;
  document.querySelectorAll(".page-view").forEach(view => view.classList.remove("active"));
  document.getElementById("view-product-detail").classList.add("active");
  document.getElementById("detailBreadcrumbName").textContent = product.name;

  const isFav = state.favorites.includes(product.id);
  const isCmp = state.compare.includes(product.id);

  const specsHtml = Object.entries(product.specs).map(([k, v]) => `
    <div class="spec-row">
      <span>${k}:</span>
      <span>${v}</span>
    </div>
  `).join("");

  document.getElementById("productDetailContainer").innerHTML = `
    <div class="detail-grid">
      <div class="detail-image-box">
        <img src="${product.image}" alt="${product.name}" onerror="handleImgFallback(this, '${product.name.replace(/'/g, "")}')" />
      </div>
      <div class="detail-info">
        <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
          <span class="product-brand">${product.brand}</span>
          <span class="product-rating">⭐ ${product.rating} (${product.reviewsCount} ta sharh)</span>
          ${product.discountPercent > 0 ? `<span class="badge-discount">-${product.discountPercent}% CHEGIRMA</span>` : ""}
        </div>
        <h1>${product.name}</h1>
        <p style="color:#4b5563; font-size:15px;">${product.description}</p>

        <div style="margin: 18px 0; padding: 14px; background: #f9fafb; border-radius: 8px;">
          ${product.oldPrice > product.price ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}
          <div style="font-size: 28px; font-weight: 900; color: #0f1115;">${formatPrice(product.price)}</div>
          <div class="product-stock" style="margin:6px 0 0;">✔ Omborda mavjud: ${product.stock} dona</div>
        </div>

        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:18px;">
          <button class="btn btn-primary btn-lg" onclick="addToCart('${product.id}')">🛒 SAVATGA QO‘SHISH</button>
          <button class="btn btn-dark btn-lg" onclick="buyNow('${product.id}')">⚡ Tezkor xarid</button>
          <button class="btn btn-outline-dark" onclick="toggleFavorite('${product.id}'); openProductDetail('${product.id}')">
            ${isFav ? "❤️ Sevimlilarda" : "🤍 Sevimlilarga"}
          </button>
          <button class="btn btn-outline-dark" onclick="toggleCompare('${product.id}'); openProductDetail('${product.id}')">
            ${isCmp ? "⚖️ Solishtirishda" : "⚖️ Solishtirish"}
          </button>
        </div>

        <div class="detail-specs">
          <h4 style="margin-bottom:8px;">Texnik ma'lumotlar:</h4>
          ${specsHtml}
        </div>
      </div>
    </div>
  `;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================
// 7. MAHSULOT KARTOCHKASI SHABLONI
// ==========================================
function createProductCardHTML(product) {
  const isFav = state.favorites.includes(product.id);
  const isCmp = state.compare.includes(product.id);

  return `
    <article class="product-card">
      <div class="card-badges">
        ${product.discountPercent > 0 ? `<span class="badge-discount">-${product.discountPercent}%</span>` : ""}
        ${product.isNew ? `<span class="badge-new">YANGI</span>` : ""}
        ${product.isBestseller ? `<span class="badge-hit">XIT SAVDO</span>` : ""}
      </div>

      <div class="card-top-actions">
        <button class="icon-circle-btn ${isFav ? "active" : ""}" onclick="toggleFavorite('${product.id}')" title="Sevimlilarga qo'shish">
          ${isFav ? "❤️" : "🤍"}
        </button>
        <button class="icon-circle-btn ${isCmp ? "compare-active" : ""}" onclick="toggleCompare('${product.id}')" title="Solishtirishga qo'shish">
          ⚖️
        </button>
      </div>

      <div class="product-img-wrap" onclick="openProductDetail('${product.id}')">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="handleImgFallback(this, '${product.name.replace(/'/g, "")}')" />
      </div>

      <div class="product-body">
        <div class="product-meta-top">
          <span class="product-brand">${product.brand}</span>
          <span class="product-rating">⭐ ${product.rating}</span>
        </div>

        <h3 class="product-title" onclick="openProductDetail('${product.id}')">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-stock">✔ Omborda: ${product.stock} dona</div>

        <div class="product-price-box">
          ${product.oldPrice > product.price ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}
          <span class="current-price">${formatPrice(product.price)}</span>
        </div>

        <div class="card-buttons">
          <button class="btn btn-primary btn-sm" onclick="addToCart('${product.id}')">🛒 SAVATGA QO‘SHISH</button>
          <button class="btn btn-outline-dark btn-sm" onclick="openProductDetail('${product.id}')">BATAFSIL KO‘RISH</button>
        </div>
      </div>
    </article>
  `;
}

// ==========================================
// 8. BOSH SAHIFA RENDER
// ==========================================
function renderHomePage() {
  // Hero vitrinasi
  const heroItems = [PRODUCTS[0], PRODUCTS[4], PRODUCTS[7], PRODUCTS[15]];
  document.getElementById("heroToolsVisual").innerHTML = heroItems.map(p => `
    <div class="collage-item" style="cursor:pointer" onclick="openProductDetail('${p.id}')">
      <img src="${p.image}" alt="${p.name}" />
      <span>${p.name.split(" ").slice(0, 2).join(" ")}</span>
    </div>
  `).join("");

  // Kategoriyalar
  document.getElementById("homeCategoriesGrid").innerHTML = CATEGORIES.map(cat => {
    const count = PRODUCTS.filter(p => p.category === cat.id).length;
    const catImg = generateStudioProductSVG(cat.visualType, 0, cat.name);
    return `
      <div class="category-card" onclick="navigateTo('${cat.id}')">
        <div class="category-card-img">
          <img src="${catImg}" alt="${cat.name}" />
        </div>
        <h3>${cat.name}</h3>
        <span>${count} ta mahsulot</span>
      </div>
    `;
  }).join("");

  // Brendlar
  document.getElementById("brandsGrid").innerHTML = BRANDS.map(brand => `
    <div class="brand-pill" onclick="filterByBrandFromHome('${brand}')">${brand}</div>
  `).join("");

  // Chegirmadagi mahsulotlar (8 ta)
  const discounted = PRODUCTS.filter(p => p.discountPercent > 0).slice(0, 8);
  document.getElementById("homeDiscountProducts").innerHTML = discounted.map(createProductCardHTML).join("");

  // Yangi kelgan mahsulotlar (8 ta)
  const newest = PRODUCTS.filter(p => p.isNew).slice(0, 8);
  document.getElementById("homeNewProducts").innerHTML = newest.map(createProductCardHTML).join("");
}

function filterByBrandFromHome(brand) {
  state.selectedBrands = [brand];
  state.activeCategory = "all";
  state.onlyDiscount = false;
  navigateTo("all");
  renderSidebarFilters();
  renderCatalog();
}

// ==========================================
// 9. KATALOG, QIDIRUV VA FILTRLASH
// ==========================================
function renderSidebarFilters() {
  // Kategoriyalar radio
  const catList = document.getElementById("sidebarCategoryList");
  catList.innerHTML = `
    <label class="checkbox-label">
      <input type="radio" name="catRadio" value="all" ${state.activeCategory === "all" ? "checked" : ""} /> Barcha mahsulotlar (${PRODUCTS.length})
    </label>
  ` + CATEGORIES.map(cat => {
    const count = PRODUCTS.filter(p => p.category === cat.id).length;
    return `
      <label class="checkbox-label">
        <input type="radio" name="catRadio" value="${cat.id}" ${state.activeCategory === cat.id ? "checked" : ""} /> ${cat.name} (${count})
      </label>
    `;
  }).join("");

  catList.querySelectorAll("input[name='catRadio']").forEach(radio => {
    radio.addEventListener("change", (e) => {
      state.activeCategory = e.target.value;
      renderCatalog();
    });
  });

  // Brendlar checkbox
  const brandList = document.getElementById("sidebarBrandList");
  brandList.innerHTML = BRANDS.map(brand => `
    <label class="checkbox-label">
      <input type="checkbox" value="${brand}" ${state.selectedBrands.includes(brand) ? "checked" : ""} /> ${brand}
    </label>
  `).join("");

  brandList.querySelectorAll("input[type='checkbox']").forEach(cb => {
    cb.addEventListener("change", (e) => {
      if (e.target.checked) {
        if (!state.selectedBrands.includes(e.target.value)) state.selectedBrands.push(e.target.value);
      } else {
        state.selectedBrands = state.selectedBrands.filter(b => b !== e.target.value);
      }
      renderCatalog();
    });
  });
}

function syncSidebarCategoryCheckboxes() {
  const radios = document.querySelectorAll("input[name='catRadio']");
  radios.forEach(r => {
    r.checked = r.value === state.activeCategory;
  });
}

function renderCatalog() {
  let filtered = [...PRODUCTS];

  // Kategoriya filtri
  if (state.activeCategory !== "all") {
    filtered = filtered.filter(p => p.category === state.activeCategory);
  }

  // Qidiruv filtri
  if (state.searchQuery.trim() !== "") {
    const q = state.searchQuery.toLowerCase().trim();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q)
    );
  }

  // Brend filtri
  if (state.selectedBrands.length > 0) {
    filtered = filtered.filter(p => state.selectedBrands.includes(p.brand));
  }

  // Narx filtri
  if (state.minPrice !== null && !isNaN(state.minPrice)) {
    filtered = filtered.filter(p => p.price >= state.minPrice);
  }
  if (state.maxPrice !== null && !isNaN(state.maxPrice)) {
    filtered = filtered.filter(p => p.price <= state.maxPrice);
  }

  // Maxsus filtrlash
  if (state.onlyDiscount) {
    filtered = filtered.filter(p => p.discountPercent > 0);
  }
  if (state.onlyNew) {
    filtered = filtered.filter(p => p.isNew);
  }
  if (state.onlyBestseller) {
    filtered = filtered.filter(p => p.isBestseller);
  }

  // Saralash
  switch (state.sortBy) {
    case "price-asc":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "discount":
      filtered.sort((a, b) => b.discountPercent - a.discountPercent);
      break;
    case "bestseller":
      filtered.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
      break;
    case "newest":
      filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      break;
    case "rating":
      filtered.sort((a, b) => b.rating - a.rating);
      break;
  }

  // Sarlavha yangilash
  let title = "Barcha mahsulotlar";
  if (state.onlyDiscount && state.activeCategory === "all") {
    title = "🔥 Chegirmadagi mahsulotlar";
  } else if (state.activeCategory !== "all") {
    title = CATEGORIES.find(c => c.id === state.activeCategory)?.name || "Katalog";
  }
  if (state.searchQuery.trim() !== "") {
    title = `Qidiruv natijalari: "${state.searchQuery}"`;
  }

  document.getElementById("catalogTitle").textContent = title;
  document.getElementById("catalogResultCount").textContent = filtered.length;

  const grid = document.getElementById("catalogProductsGrid");
  const emptyState = document.getElementById("emptyCatalogState");

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");
    grid.innerHTML = filtered.map(createProductCardHTML).join("");
  }
}

// ==========================================
// 10. SAVATCHA, SEVIMLILAR VA SOLISHTIRISH
// ==========================================
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = state.cart.find(item => item.id === productId);
  if (existing) {
    if (existing.qty < product.stock) {
      existing.qty += 1;
      showToast(`"${product.name}" soni oshirildi (${existing.qty} dona)`);
    } else {
      showToast(`Omborda faqat ${product.stock} dona mavjud!`);
      return;
    }
  } else {
    state.cart.push({ id: productId, qty: 1 });
    showToast(`🛒 "${product.name}" savatchaga qo'shildi`);
  }

  saveState();
  if (state.currentView === "cart") renderCartPage();
}

function buyNow(productId) {
  const existing = state.cart.find(item => item.id === productId);
  if (!existing) {
    state.cart.push({ id: productId, qty: 1 });
    saveState();
  }
  navigateTo("checkout");
}

function updateCartQty(productId, delta) {
  const item = state.cart.find(i => i.id === productId);
  const product = PRODUCTS.find(p => p.id === productId);
  if (!item || !product) return;

  const nextQty = item.qty + delta;
  if (nextQty <= 0) {
    removeFromCart(productId);
    return;
  }
  if (nextQty > product.stock) {
    showToast(`Omborda maksimal ${product.stock} dona bor`);
    return;
  }

  item.qty = nextQty;
  saveState();
  renderCartPage();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(i => i.id !== productId);
  saveState();
  renderCartPage();
  showToast("Mahsulot savatchadan o'chirildi");
}

function toggleFavorite(productId) {
  const idx = state.favorites.indexOf(productId);
  if (idx > -1) {
    state.favorites.splice(idx, 1);
    showToast("Sevimlilardan olib tashlandi");
  } else {
    state.favorites.push(productId);
    showToast("❤️ Sevimlilar ro'yxatiga qo'shildi");
  }
  saveState();

  if (state.currentView === "home") renderHomePage();
  if (state.currentView === "catalog") renderCatalog();
  if (state.currentView === "favorites") renderFavoritesPage();
}

function toggleCompare(productId) {
  const idx = state.compare.indexOf(productId);
  if (idx > -1) {
    state.compare.splice(idx, 1);
    showToast("Solishtirish ro'yxatidan olib tashlandi");
  } else {
    if (state.compare.length >= 4) {
      showToast("Maksimal 4 ta mahsulotni solishtirish mumkin!");
      return;
    }
    state.compare.push(productId);
    showToast("⚖️ Solishtirish ro'yxatiga qo'shildi");
  }
  saveState();

  if (state.currentView === "home") renderHomePage();
  if (state.currentView === "catalog") renderCatalog();
  if (state.currentView === "compare") renderComparePage();
}

function updateHeaderBadges() {
  const totalCartItems = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const totalCartPrice = state.cart.reduce((sum, i) => {
    const p = PRODUCTS.find(prod => prod.id === i.id);
    return sum + (p ? p.price * i.qty : 0);
  }, 0);

  document.getElementById("cartCount").textContent = totalCartItems;
  document.getElementById("headerCartTotal").textContent = formatPrice(totalCartPrice);
  document.getElementById("favCount").textContent = state.favorites.length;
  document.getElementById("compareCount").textContent = state.compare.length;
}

// ==========================================
// 11. SAVATCHA, SEVIMLILAR, SOLISHTIRISH VA BUYURTMA SAHIFALARI
// ==========================================
function renderCartPage() {
  const layout = document.getElementById("cartContentLayout");
  const empty = document.getElementById("emptyCartState");

  if (state.cart.length === 0) {
    layout.classList.add("hidden");
    empty.classList.remove("hidden");
    return;
  }

  layout.classList.remove("hidden");
  empty.classList.add("hidden");

  let subtotal = 0;
  let totalDiscount = 0;

  const itemsHtml = state.cart.map(item => {
    const p = PRODUCTS.find(prod => prod.id === item.id);
    if (!p) return "";
    const lineTotal = p.price * item.qty;
    const lineSaved = (p.oldPrice - p.price) * item.qty;
    subtotal += lineTotal;
    totalDiscount += lineSaved;

    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" />
        <div>
          <span class="product-brand">${p.brand}</span>
          <h4 style="margin:4px 0; cursor:pointer;" onclick="openProductDetail('${p.id}')">${p.name}</h4>
          <small style="color:#6b7280;">Narxi: ${formatPrice(p.price)} / dona</small>
        </div>
        <div class="qty-control">
          <button onclick="updateCartQty('${p.id}', -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateCartQty('${p.id}', 1)">+</button>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:800; font-size:15px;">${formatPrice(lineTotal)}</div>
          <button class="btn-text" onclick="removeFromCart('${p.id}')" style="margin-top:4px;">🗑 O'chirish</button>
        </div>
      </div>
    `;
  }).join("");

  const deliveryFee = subtotal >= 1500000 ? 0 : 35000;
  const grandTotal = subtotal + deliveryFee;

  document.getElementById("cartItemsList").innerHTML = itemsHtml;
  document.getElementById("cartSummaryCard").innerHTML = `
    <h3 style="margin-bottom:16px;">Buyurtma hisob-kitobi</h3>
    <div class="summary-row">
      <span>Mahsulotlar (${state.cart.reduce((s, i) => s + i.qty, 0)} dona):</span>
      <strong>${formatPrice(subtotal)}</strong>
    </div>
    ${totalDiscount > 0 ? `
      <div class="summary-row" style="color:#10b981;">
        <span>Chegirma tejaldi:</span>
        <strong>-${formatPrice(totalDiscount)}</strong>
      </div>
    ` : ""}
    <div class="summary-row">
      <span>Yetkazib berish:</span>
      <strong>${deliveryFee === 0 ? "BEPUL (1.5 mln dan yuqori)" : formatPrice(deliveryFee)}</strong>
    </div>
    <div class="summary-row summary-total">
      <span>Jami to'lov:</span>
      <span>${formatPrice(grandTotal)}</span>
    </div>
    <button class="btn btn-primary btn-lg btn-block" onclick="navigateTo('checkout')">Buyurtma berish →</button>
  `;
}

function renderFavoritesPage() {
  const grid = document.getElementById("favoritesGrid");
  const empty = document.getElementById("emptyFavoritesState");

  const favProducts = PRODUCTS.filter(p => state.favorites.includes(p.id));
  if (favProducts.length === 0) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
  } else {
    empty.classList.add("hidden");
    grid.innerHTML = favProducts.map(createProductCardHTML).join("");
  }
}

function renderComparePage() {
  const wrapper = document.getElementById("compareContainer");
  const empty = document.getElementById("emptyCompareState");
  const items = PRODUCTS.filter(p => state.compare.includes(p.id));

  if (items.length === 0) {
    wrapper.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }

  empty.classList.add("hidden");
  wrapper.innerHTML = `
    <table class="compare-table">
      <tr>
        <th>Mahsulot</th>
        ${items.map(p => `
          <td>
            <img src="${p.image}" alt="${p.name}" style="height:110px; margin:0 auto 8px;" />
            <strong style="display:block; margin-bottom:6px;">${p.name}</strong>
            <button class="btn-text" onclick="toggleCompare('${p.id}')">✕ Olib tashlash</button>
          </td>
        `).join("")}
      </tr>
      <tr>
        <th>Brend</th>
        ${items.map(p => `<td><strong>${p.brand}</strong></td>`).join("")}
      </tr>
      <tr>
        <th>Narxi</th>
        ${items.map(p => `<td><strong style="font-size:16px;">${formatPrice(p.price)}</strong></td>`).join("")}
      </tr>
      <tr>
        <th>Chegirma</th>
        ${items.map(p => `<td>${p.discountPercent > 0 ? `-${p.discountPercent}%` : "Yo'q"}</td>`).join("")}
      </tr>
      <tr>
        <th>Reyting</th>
        ${items.map(p => `<td>⭐ ${p.rating} (${p.reviewsCount} sharh)</td>`).join("")}
      </tr>
      <tr>
        <th>Omborda</th>
        ${items.map(p => `<td>${p.stock} dona mavjud</td>`).join("")}
      </tr>
      <tr>
        <th>Tavsif</th>
        ${items.map(p => `<td>${p.description}</td>`).join("")}
      </tr>
      <tr>
        <th>Xarid</th>
        ${items.map(p => `<td><button class="btn btn-primary btn-sm" onclick="addToCart('${p.id}')">🛒 Savatga qo'shish</button></td>`).join("")}
      </tr>
    </table>
  `;
}

function getRegionDeliveryCost(region) {
  if (!region) return 35000;
  if (region.includes("Toshkent shahri")) return 30000;
  if (region.includes("Toshkent viloyati") || region.includes("Sirdaryo")) return 45000;
  if (region.includes("Jizzax")) return 50000;
  if (region.includes("Qoraqalpog'iston") || region.includes("Surxondaryo") || region.includes("Xorazm")) return 70000;
  return 55000;
}

function renderCheckoutPage() {
  const region = document.getElementById("custRegion").value;
  let subtotal = 0;

  const listHtml = state.cart.map(item => {
    const p = PRODUCTS.find(prod => prod.id === item.id);
    if (!p) return "";
    const sum = p.price * item.qty;
    subtotal += sum;
    return `
      <div class="summary-row" style="border-bottom:1px solid #f3f4f6; padding-bottom:8px;">
        <span>${p.name} <strong>× ${item.qty}</strong></span>
        <span>${formatPrice(sum)}</span>
      </div>
    `;
  }).join("");

  const deliveryCost = subtotal >= 1500000 ? 0 : getRegionDeliveryCost(region);
  const grandTotal = subtotal + deliveryCost;

  document.getElementById("checkoutSummaryBox").innerHTML = `
    <h3 style="margin-bottom:14px;">Sizning buyurtmangiz</h3>
    ${listHtml}
    <div class="summary-row" style="margin-top:12px;">
      <span>Mahsulotlar summasi:</span>
      <strong>${formatPrice(subtotal)}</strong>
    </div>
    <div class="summary-row">
      <span>Yetkazib berish (${region || "Hudud tanlanmagan"}):</span>
      <strong>${deliveryCost === 0 ? "BEPUL" : formatPrice(deliveryCost)}</strong>
    </div>
    <div class="summary-row summary-total">
      <span>Umumiy summa:</span>
      <span>${formatPrice(grandTotal)}</span>
    </div>
  `;
}

// ==========================================
// 12. BUYURTMANI YUBORISH VA TELEGRAM / BACKEND TAYYORGARLIGI
// ==========================================
async function submitOrder(event) {
  event.preventDefault();

  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const region = document.getElementById("custRegion").value;
  const payment = document.getElementById("custPayment").value;
  const address = document.getElementById("custAddress").value.trim();
  const comment = document.getElementById("custComment").value.trim();

  let subtotal = 0;
  const orderedItems = state.cart.map(item => {
    const p = PRODUCTS.find(prod => prod.id === item.id);
    const total = p.price * item.qty;
    subtotal += total;
    return { id: p.id, name: p.name, qty: item.qty, price: p.price, total };
  });

  const deliveryFee = subtotal >= 1500000 ? 0 : getRegionDeliveryCost(region);
  const grandTotal = subtotal + deliveryFee;
  const orderNumber = "UM-" + Math.floor(100000 + Math.random() * 900000);

  const orderPayload = {
    orderNumber,
    createdAt: new Date().toLocaleString("uz-UZ"),
    customer: { name, phone, region, address, payment, comment },
    items: orderedItems,
    subtotal,
    deliveryFee,
    grandTotal
  };

  // Telegram uchun tayyor matn
  const telegramMessageText =
    `🔨 YANGI BUYURTMA #${orderNumber}\n` +
    `👤 Mijoz: ${name}\n` +
    `📞 Tel: ${phone}\n` +
    `📍 Hudud: ${region}, ${address}\n` +
    `💳 To'lov: ${payment}\n` +
    `📦 Mahsulotlar:\n` +
    orderedItems.map((it, i) => `${i + 1}. ${it.name} (${it.qty} dona) — ${formatPrice(it.total)}`).join("\n") +
    `\n🚚 Yetkazish: ${formatPrice(deliveryFee)}\n` +
    `💰 JAMI: ${formatPrice(grandTotal)}`;

  // Agar haqiqiy backend yoki Telegram Bot ulangan bo'lsa:
  if (ORDER_INTEGRATION_CONFIG.backendConnected && ORDER_INTEGRATION_CONFIG.apiEndpoint) {
    try {
      await fetch(ORDER_INTEGRATION_CONFIG.apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload)
      });
    } catch (err) {
      console.error("Backend xatosi:", err);
    }
  }

  // Lokal buyurtmalar tarixiga saqlash
  const savedOrders = JSON.parse(localStorage.getItem("ustamarket_orders") || "[]");
  savedOrders.push(orderPayload);
  localStorage.setItem("ustamarket_orders", JSON.stringify(savedOrders));

  // Savatchani tozalash
  state.cart = [];
  saveState();

  // Tasdiqlash oynasini ko'rsatish (Backend ulanmaganligini halol ko'rsatgan holda)
  const modal = document.getElementById("orderModal");
  const modalBody = document.getElementById("orderModalBody");

  modalBody.innerHTML = `
    <div style="background:#fef3c7; border:1px solid #f59e0b; padding:12px; border-radius:8px; margin-bottom:14px; font-size:13px; color:#78350f;">
      <strong>Diqqat:</strong> Hozircha server (Backend) yoki Telegram Bot API ulanmaganligi sababli buyurtma avtomatik tarzda operator bazasiga yuborilmadi. Buyurtma cheki brauzeringizda shakllantirildi. Uni quyidagi tugma orqali Telegramga yuborishingiz mumkin:
    </div>
    <h3 style="margin-bottom:8px;">Buyurtma cheki #${orderNumber}</h3>
    <p style="font-size:13.5px; margin-bottom:4px;"><strong>Mijoz:</strong> ${name} (${phone})</p>
    <p style="font-size:13.5px; margin-bottom:10px;"><strong>Manzil:</strong> ${region}, ${address}</p>
    <div style="background:#f9fafb; padding:12px; border-radius:8px; font-size:13px; margin-bottom:14px;">
      ${orderedItems.map(it => `<div style="display:flex; justify-content:space-between; margin-bottom:4px;"><span>${it.name} × ${it.qty}</span><strong>${formatPrice(it.total)}</strong></div>`).join("")}
      <hr style="margin:8px 0; border:none; border-top:1px solid #e5e7eb;" />
      <div style="display:flex; justify-content:space-between; font-size:15px;"><strong>Jami summa:</strong><strong>${formatPrice(grandTotal)}</strong></div>
    </div>
    <div style="display:flex; gap:10px; flex-wrap:wrap;">
      <a href="https://t.me/ustamarket_uz?text=${encodeURIComponent(telegramMessageText)}" target="_blank" rel="noopener" class="btn btn-primary" style="flex:1;">✈️ Buyurtmani Telegramga yuborish</a>
      <button class="btn btn-dark" onclick="closeOrderModalAndGoHome()">Yopish</button>
    </div>
  `;

  modal.classList.remove("hidden");
}

function closeOrderModalAndGoHome() {
  document.getElementById("orderModal").classList.add("hidden");
  document.getElementById("checkoutForm").reset();
  navigateTo("home");
}

// ==========================================
// 13. EVENT LISTENERLAR VA ISHGA TUSHIRISH
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Navigatsiya tugmalari
  document.body.addEventListener("click", (e) => {
    const navTrigger = e.target.closest("[data-nav]");
    if (navTrigger) {
      e.preventDefault();
      navigateTo(navTrigger.dataset.nav);
    }
  });

  // Mobil menyu
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("mainNav").classList.toggle("open");
  });

  // Mobil filtrlar
  document.getElementById("mobileFilterToggle").addEventListener("click", () => {
    document.getElementById("catalogSidebar").classList.toggle("open");
  });

  // Global qidiruv
  const searchInput = document.getElementById("globalSearchInput");
  const triggerSearch = () => {
    state.searchQuery = searchInput.value;
    if (state.currentView !== "catalog") {
      navigateTo("all");
    } else {
      renderCatalog();
    }
  };

  document.getElementById("globalSearchBtn").addEventListener("click", triggerSearch);
  searchInput.addEventListener("keyup", (e) => {
    state.searchQuery = searchInput.value;
    if (e.key === "Enter" || state.currentView === "catalog") {
      if (state.currentView !== "catalog") navigateTo("all");
      else renderCatalog();
    }
  });

  // Saralash
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderCatalog();
  });

  // Narx filtri
  document.getElementById("applyPriceFilterBtn").addEventListener("click", () => {
    const minVal = parseInt(document.getElementById("minPriceInput").value, 10);
    const maxVal = parseInt(document.getElementById("maxPriceInput").value, 10);
    state.minPrice = isNaN(minVal) ? null : minVal;
    state.maxPrice = isNaN(maxVal) ? null : maxVal;
    renderCatalog();
  });

  // Maxsus checkbox filtrlar
  document.getElementById("filterDiscountOnly").addEventListener("change", (e) => {
    state.onlyDiscount = e.target.checked;
    renderCatalog();
  });
  document.getElementById("filterNewOnly").addEventListener("change", (e) => {
    state.onlyNew = e.target.checked;
    renderCatalog();
  });
  document.getElementById("filterBestsellerOnly").addEventListener("change", (e) => {
    state.onlyBestseller = e.target.checked;
    renderCatalog();
  });

  // Filtrlarni tozalash
  const resetAllFilters = () => {
    state.activeCategory = "all";
    state.searchQuery = "";
    state.selectedBrands = [];
    state.minPrice = null;
    state.maxPrice = null;
    state.onlyDiscount = false;
    state.onlyNew = false;
    state.onlyBestseller = false;
    state.sortBy = "default";

    searchInput.value = "";
    document.getElementById("minPriceInput").value = "";
    document.getElementById("maxPriceInput").value = "";
    document.getElementById("filterDiscountOnly").checked = false;
    document.getElementById("filterNewOnly").checked = false;
    document.getElementById("filterBestsellerOnly").checked = false;
    document.getElementById("sortSelect").value = "default";

    renderSidebarFilters();
    renderCatalog();
  };

  document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);
  document.getElementById("clearSearchAndFiltersBtn").addEventListener("click", resetAllFilters);

  // Tozalash tugmalari (Savatcha, Sevimlilar, Solishtirish)
  document.getElementById("clearCartBtn").addEventListener("click", () => {
    state.cart = [];
    saveState();
    renderCartPage();
    showToast("Savatcha tozalandi");
  });

  document.getElementById("clearFavoritesBtn").addEventListener("click", () => {
    state.favorites = [];
    saveState();
    renderFavoritesPage();
    showToast("Sevimlilar tozalandi");
  });

  document.getElementById("clearCompareBtn").addEventListener("click", () => {
    state.compare = [];
    saveState();
    renderComparePage();
    showToast("Solishtirish ro'yxati tozalandi");
  });

  // Viloyat o'zgarganda yetkazish narxini qayta hisoblash
  document.getElementById("custRegion").addEventListener("change", renderCheckoutPage);

  // Buyurtma formasi
  document.getElementById("checkoutForm").addEventListener("submit", submitOrder);
  document.getElementById("closeOrderModal").addEventListener("click", closeOrderModalAndGoHome);

  // Aloqa formasi
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const cName = document.getElementById("contactName").value.trim();
    const cPhone = document.getElementById("contactPhone").value.trim();
    const cMsg = document.getElementById("contactMessage").value.trim();
    const text = `Assalomu alaykum! Ismim: ${cName}, Tel: ${cPhone}. Savolim: ${cMsg}`;
    window.open(`https://t.me/ustamarket_uz?text=${encodeURIComponent(text)}`, "_blank");
    e.target.reset();
  });

  // Boshlang'ich yuklash
  updateHeaderBadges();
  renderSidebarFilters();
  renderHomePage();
});