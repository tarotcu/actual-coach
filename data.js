// Trendyol Süper Lig Güncel Takımlar, Stadyumlar ve Hakemler
const SUPER_LIG_TEAMS = [
  {
    id: "gs", name: "Galatasaray", short: "GS", color: "#a90432", color2: "#fdb912",
    stadium: "RAMS Park", budget: 25, strength: 88,
    squad: [
      { name: "MUSLERA", pos: "GK", speed: 60, atk: 20, def: 82, pass: 72, stamina: 88, gk: 89, price: 2.5 },
      { name: "SANCHEZ", pos: "DEF", speed: 80, atk: 55, def: 87, pass: 74, stamina: 86, gk: 10, price: 14.0 },
      { name: "BARDAKCI", pos: "DEF", speed: 72, atk: 58, def: 84, pass: 76, stamina: 85, gk: 10, price: 8.5 },
      { name: "JAKOBS", pos: "DEF", speed: 85, atk: 70, def: 80, pass: 76, stamina: 88, gk: 10, price: 8.0 },
      { name: "AYHAN", pos: "DEF", speed: 74, atk: 62, def: 81, pass: 78, stamina: 84, gk: 10, price: 5.0 },
      { name: "TORREIRA", pos: "MID", speed: 82, atk: 68, def: 86, pass: 84, stamina: 92, gk: 10, price: 16.0 },
      { name: "SARA", pos: "MID", speed: 79, atk: 80, def: 74, pass: 86, stamina: 88, gk: 10, price: 18.0 },
      { name: "YILMAZ B.", pos: "MID", speed: 89, atk: 82, def: 70, pass: 77, stamina: 91, gk: 10, price: 20.0 },
      { name: "MERTENS", pos: "MID", speed: 75, atk: 85, def: 58, pass: 87, stamina: 76, gk: 10, price: 2.0 },
      { name: "OSIMHEN", pos: "FWD", speed: 92, atk: 93, def: 48, pass: 74, stamina: 89, gk: 10, price: 65.0 },
      { name: "ICARDI", pos: "FWD", speed: 78, atk: 90, def: 42, pass: 76, stamina: 80, gk: 10, price: 15.0 },
      { name: "GUVENC", pos: "GK", speed: 55, atk: 15, def: 75, pass: 68, stamina: 82, gk: 78, price: 1.0 },
      { name: "AKGUN", pos: "MID", speed: 84, atk: 81, def: 62, pass: 80, stamina: 84, gk: 10, price: 11.0 },
      { name: "DEMIRBAY", pos: "MID", speed: 70, atk: 76, def: 72, pass: 83, stamina: 78, gk: 10, price: 3.5 },
      { name: "BATSHUAYI", pos: "FWD", speed: 81, atk: 84, def: 40, pass: 70, stamina: 80, gk: 10, price: 6.5 },
      { name: "NELSSON", pos: "DEF", speed: 71, atk: 45, def: 83, pass: 72, stamina: 85, gk: 10, price: 12.0 }
    ]
  },
  {
    id: "fb", name: "Fenerbahçe", short: "FB", color: "#002d72", color2: "#ffed00",
    stadium: "Ülker Stadyumu", budget: 24, strength: 87,
    squad: [
      { name: "LIVAKOVIC", pos: "GK", speed: 62, atk: 15, def: 82, pass: 74, stamina: 86, gk: 87, price: 10.0 },
      { name: "SKRINIAR", pos: "DEF", speed: 72, atk: 48, def: 87, pass: 75, stamina: 85, gk: 10, price: 16.0 },
      { name: "DJIKU", pos: "DEF", speed: 76, atk: 52, def: 84, pass: 77, stamina: 86, gk: 10, price: 8.5 },
      { name: "OSAYI", pos: "DEF", speed: 91, atk: 72, def: 79, pass: 74, stamina: 90, gk: 10, price: 9.0 },
      { name: "KOSTIC", pos: "DEF", speed: 83, atk: 78, def: 76, pass: 84, stamina: 87, gk: 10, price: 7.0 },
      { name: "FRED", pos: "MID", speed: 82, atk: 76, def: 82, pass: 85, stamina: 91, gk: 10, price: 15.0 },
      { name: "AMRABAT", pos: "MID", speed: 75, atk: 65, def: 85, pass: 82, stamina: 90, gk: 10, price: 17.0 },
      { name: "SZYMANSKI", pos: "MID", speed: 84, atk: 81, def: 72, pass: 83, stamina: 92, gk: 10, price: 18.0 },
      { name: "TADIC", pos: "MID", speed: 72, atk: 85, def: 52, pass: 90, stamina: 79, gk: 10, price: 4.0 },
      { name: "EN-NESYRI", pos: "FWD", speed: 84, atk: 88, def: 46, pass: 70, stamina: 86, gk: 10, price: 22.0 },
      { name: "DZEKO", pos: "FWD", speed: 68, atk: 87, def: 44, pass: 80, stamina: 76, gk: 10, price: 3.0 },
      { name: "EGIRIBAYAT", pos: "GK", speed: 58, atk: 12, def: 75, pass: 68, stamina: 84, gk: 79, price: 2.0 },
      { name: "KAHVECI", pos: "MID", speed: 76, atk: 82, def: 64, pass: 84, stamina: 80, gk: 10, price: 9.0 },
      { name: "MAXIMIN", pos: "FWD", speed: 92, atk: 83, def: 38, pass: 78, stamina: 78, gk: 10, price: 14.0 },
      { name: "YUKSEK", pos: "MID", speed: 78, atk: 66, def: 82, pass: 79, stamina: 89, gk: 10, price: 11.0 },
      { name: "SOYUNCU", pos: "DEF", speed: 74, atk: 46, def: 82, pass: 72, stamina: 83, gk: 10, price: 8.5 }
    ]
  },
  {
    id: "bjk", name: "Beşiktaş", short: "BJK", color: "#111111", color2: "#ffffff",
    stadium: "Tüpraş Stadyumu", budget: 16, strength: 82,
    squad: [
      { name: "GUNOK", pos: "GK", speed: 58, atk: 15, def: 80, pass: 74, stamina: 84, gk: 85, price: 2.0 },
      { name: "PAULISTA", pos: "DEF", speed: 72, atk: 48, def: 83, pass: 72, stamina: 82, gk: 10, price: 3.0 },
      { name: "UDUOKHAI", pos: "DEF", speed: 78, atk: 46, def: 82, pass: 74, stamina: 85, gk: 10, price: 8.0 },
      { name: "SVENSSON", pos: "DEF", speed: 80, atk: 64, def: 79, pass: 75, stamina: 87, gk: 10, price: 3.0 },
      { name: "MASUAKU", pos: "DEF", speed: 82, atk: 72, def: 75, pass: 79, stamina: 83, gk: 10, price: 4.0 },
      { name: "GEDSON", pos: "MID", speed: 86, atk: 76, def: 81, pass: 80, stamina: 92, gk: 10, price: 17.0 },
      { name: "AL-MUSRATI", pos: "MID", speed: 68, atk: 66, def: 81, pass: 83, stamina: 83, gk: 10, price: 11.0 },
      { name: "RAFA SILVA", pos: "MID", speed: 90, atk: 86, def: 58, pass: 84, stamina: 86, gk: 10, price: 14.0 },
      { name: "RASHICA", pos: "MID", speed: 85, atk: 77, def: 66, pass: 78, stamina: 87, gk: 10, price: 7.5 },
      { name: "IMMOBILE", pos: "FWD", speed: 78, atk: 86, def: 42, pass: 74, stamina: 79, gk: 10, price: 5.0 },
      { name: "KILICSOY", pos: "FWD", speed: 84, atk: 81, def: 48, pass: 74, stamina: 85, gk: 10, price: 14.0 },
      { name: "DESTANOGLU", pos: "GK", speed: 56, atk: 12, def: 74, pass: 68, stamina: 84, gk: 77, price: 2.0 },
      { name: "MUCI", pos: "MID", speed: 80, atk: 78, def: 56, pass: 79, stamina: 82, gk: 10, price: 10.0 },
      { name: "NDOR", pos: "MID", speed: 74, atk: 62, def: 78, pass: 78, stamina: 84, gk: 10, price: 4.5 },
      { name: "SANUC", pos: "DEF", speed: 73, atk: 44, def: 77, pass: 70, stamina: 83, gk: 10, price: 3.5 },
      { name: "HEKIMOGLU", pos: "FWD", speed: 82, atk: 74, def: 40, pass: 68, stamina: 82, gk: 10, price: 4.0 }
    ]
  },
  {
    id: "ts", name: "Trabzonspor", short: "TS", color: "#800020", color2: "#3bb9ff",
    stadium: "Papara Park", budget: 14, strength: 80,
    squad: [
      { name: "CAKIR", pos: "GK", speed: 60, atk: 16, def: 81, pass: 74, stamina: 88, gk: 86, price: 11.0 },
      { name: "SAVIC", pos: "DEF", speed: 70, atk: 46, def: 83, pass: 72, stamina: 80, gk: 10, price: 3.0 },
      { name: "DENSVIL", pos: "DEF", speed: 72, atk: 52, def: 78, pass: 74, stamina: 82, gk: 10, price: 2.5 },
      { name: "MALHEIRO", pos: "DEF", speed: 84, atk: 70, def: 76, pass: 76, stamina: 86, gk: 10, price: 6.5 },
      { name: "ELMALI", pos: "DEF", speed: 83, atk: 68, def: 77, pass: 74, stamina: 87, gk: 10, price: 5.5 },
      { name: "MENDY", pos: "MID", speed: 76, atk: 62, def: 82, pass: 78, stamina: 88, gk: 10, price: 9.0 },
      { name: "OKAY", pos: "MID", speed: 68, atk: 60, def: 81, pass: 79, stamina: 84, gk: 10, price: 4.5 },
      { name: "CHAM", pos: "MID", speed: 80, atk: 79, def: 58, pass: 81, stamina: 82, gk: 10, price: 6.5 },
      { name: "VISCA", pos: "MID", speed: 78, atk: 80, def: 56, pass: 82, stamina: 79, gk: 10, price: 2.5 },
      { name: "BANZA", pos: "FWD", speed: 81, atk: 84, def: 46, pass: 72, stamina: 85, gk: 10, price: 12.0 },
      { name: "NWAKAEME", pos: "FWD", speed: 74, atk: 81, def: 44, pass: 79, stamina: 74, gk: 10, price: 2.0 },
      { name: "TEPE", pos: "GK", speed: 55, atk: 12, def: 70, pass: 65, stamina: 80, gk: 74, price: 1.0 },
      { name: "OZAN", pos: "MID", speed: 75, atk: 72, def: 72, pass: 76, stamina: 83, gk: 10, price: 3.5 },
      { name: "DRAGUS", pos: "FWD", speed: 82, atk: 78, def: 48, pass: 72, stamina: 82, gk: 10, price: 4.5 },
      { name: "BATAGOV", pos: "DEF", speed: 74, atk: 44, def: 76, pass: 72, stamina: 83, gk: 10, price: 3.0 },
      { name: "BARDHI", pos: "MID", speed: 76, atk: 76, def: 62, pass: 80, stamina: 80, gk: 10, price: 4.0 }
    ]
  },
  { id: "svs", name: "Sivasspor", short: "SVS", color: "#cc0000", color2: "#ffffff", stadium: "BG Grup 4 Eylül", budget: 6, strength: 74 },
  { id: "bfk", name: "Başakşehir", short: "BFK", color: "#f37021", color2: "#002b5c", stadium: "Başakşehir Fatih Terim", budget: 10, strength: 78 },
  { id: "sam", name: "Samsunspor", short: "SAM", color: "#cc0000", color2: "#111111", stadium: "Samsun 19 Mayıs", budget: 8, strength: 77 },
  { id: "goz", name: "Göztepe", short: "GOZ", color: "#e30613", color2: "#ffd100", stadium: "Gürsel Aksel", budget: 7, strength: 76 },
  { id: "eyp", name: "Eyüpspor", short: "EYP", color: "#5e2a84", color2: "#ffd100", stadium: "Recep Tayyip Erdoğan", budget: 7, strength: 76 },
  { id: "kas", name: "Kasımpaşa", short: "KAS", color: "#0033a0", color2: "#ffffff", stadium: "Recep Tayyip Erdoğan", budget: 6, strength: 74 },
  { id: "kon", name: "Konyaspor", short: "KON", color: "#007a33", color2: "#ffffff", stadium: "MEDAŞ Konya BB", budget: 6, strength: 73 },
  { id: "ant", name: "Antalyaspor", short: "ANT", color: "#e30613", color2: "#ffffff", stadium: "Corendon Airlines Park", budget: 6, strength: 73 },
  { id: "ala", name: "Alanyaspor", short: "ALA", color: "#f37021", color2: "#007a33", stadium: "Gain Park", budget: 5, strength: 73 },
  { id: "riz", name: "Ç. Rizespor", short: "RIZ", color: "#005baa", color2: "#007a33", stadium: "Çaykur Didi", budget: 6, strength: 74 },
  { id: "gfk", name: "Gaziantep FK", short: "GFK", color: "#c8102e", color2: "#111111", stadium: "Kalyon Stadyumu", budget: 5, strength: 72 },
  { id: "kay", name: "Kayserispor", short: "KAY", color: "#e30613", color2: "#ffd100", stadium: "RHG Enertürk Enerji", budget: 5, strength: 72 },
  { id: "bod", name: "Bodrum FK", short: "BOD", color: "#007a33", color2: "#ffffff", stadium: "Bodrum İlçe", budget: 4, strength: 70 },
  { id: "hat", name: "Hatayspor", short: "HAT", color: "#800020", color2: "#ffffff", stadium: "Mersin Stadyumu", budget: 4, strength: 70 }
];

const TURKISH_NAMES = [
  "DEMIR", "KAYA", "YILMAZ", "CELIK", "SAHIN", "OZTURK", "AYDIN", "ARSLAN",
  "KILIC", "TAS", "AKTAS", "POLAT", "KOC", "KURT", "OZCAN", "YILDIRIM",
  "SILVA", "COSTA", "SANTOS", "LOPEZ", "DIALLO", "TRAORE", "NOVAK", "POPOV"
];

const REFEREES = [
  "Halil Umut Meler", "Atilla Karaoğlan", "Arda Kardeşler",
  "Cihan Aydın", "Zorbay Küçük", "Kadir Sağlam", "Mehmet Türkmen"
];

const WEATHERS = [
  "☀️ Güneşli +22°C", "⛅ Parçalı Bulutlu +18°C",
  "🌧️ Yağmurlu +13°C", "💨 Rüzgarlı +11°C", "❄️ Soğuk +3°C"
];

function generateSquadForTeam(team) {
  if (team.squad && team.squad.length >= 16) {
    return team.squad.map((p, idx) => ({
      ...p,
      id: `${team.id}_${idx}`,
      fatigue: 0,
      form: 70 + Math.floor(Math.random() * 20),
      yc: 0,
      goals: 0,
      injured: 0,
      suspended: 0,
      role: idx < 11 ? "xi" : idx < 15 ? "sub" : "res"
    }));
  }
  const base = team.strength || 72;
  const positions = ["GK", "DEF", "DEF", "DEF", "DEF", "MID", "MID", "MID", "MID", "FWD", "FWD", "GK", "DEF", "MID", "FWD", "MID"];
  return positions.map((pos, idx) => {
    const r = () => Math.min(92, Math.max(40, base + Math.floor(Math.random() * 14) - 7));
    const name = TURKISH_NAMES[(idx * 3 + team.id.charCodeAt(0)) % TURKISH_NAMES.length] + " " + (idx + 1);
    return {
      id: `${team.id}_${idx}`,
      name,
      pos,
      speed: r(),
      atk: pos === "FWD" ? r() + 4 : pos === "MID" ? r() : r() - 18,
      def: pos === "DEF" ? r() + 4 : pos === "MID" ? r() - 6 : r() - 22,
      pass: r(),
      stamina: r(),
      gk: pos === "GK" ? r() + 5 : 10,
      price: Number((1 + Math.random() * 4).toFixed(1)),
      fatigue: 0,
      form: 65 + Math.floor(Math.random() * 25),
      yc: 0,
      goals: 0,
      injured: 0,
      suspended: 0,
      role: idx < 11 ? "xi" : idx < 15 ? "sub" : "res"
    };
  });
}
