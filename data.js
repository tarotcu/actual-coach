const BIG_FOUR = ["gs", "fb", "bjk", "ts"];

const SUPER_LIG_TEAMS = [
  { id: "gs", name: "Galatasaray", short: "GS", color: "#a90432", color2: "#fdb912", stadium: "RAMS Park", budget: 25, strength: 88 },
  { id: "fb", name: "Fenerbahçe", short: "FB", color: "#002d72", color2: "#ffed00", stadium: "Ülker Stadyumu", budget: 24, strength: 87 },
  { id: "bjk", name: "Beşiktaş", short: "BJK", color: "#111111", color2: "#ffffff", stadium: "Tüpraş Stadyumu", budget: 16, strength: 82 },
  { id: "ts", name: "Trabzonspor", short: "TS", color: "#800020", color2: "#3bb9ff", stadium: "Papara Park", budget: 14, strength: 80 },
  { id: "svs", name: "Sivasspor", short: "SVS", color: "#cc0000", color2: "#ffffff", stadium: "BG Grup 4 Eylül", budget: 6, strength: 74 },
  { id: "bfk", name: "Başakşehir", short: "BFK", color: "#f37021", color2: "#002b5c", stadium: "Fatih Terim", budget: 10, strength: 78 },
  { id: "sam", name: "Samsunspor", short: "SAM", color: "#cc0000", color2: "#111111", stadium: "Samsun 19 Mayıs", budget: 8, strength: 77 },
  { id: "goz", name: "Göztepe", short: "GOZ", color: "#e30613", color2: "#ffd100", stadium: "Gürsel Aksel", budget: 7, strength: 76 },
  { id: "eyp", name: "Eyüpspor", short: "EYP", color: "#5e2a84", color2: "#ffd100", stadium: "Kasımpaşa", budget: 7, strength: 76 },
  { id: "kas", name: "Kasımpaşa", short: "KAS", color: "#0033a0", color2: "#ffffff", stadium: "Recep Tayyip Erdoğan", budget: 6, strength: 74 },
  { id: "kon", name: "Konyaspor", short: "KON", color: "#007a33", color2: "#ffffff", stadium: "MEDAŞ Konya BB", budget: 6, strength: 73 },
  { id: "ant", name: "Antalyaspor", short: "ANT", color: "#e30613", color2: "#ffffff", stadium: "Corendon Park", budget: 6, strength: 73 },
  { id: "ala", name: "Alanyaspor", short: "ALA", color: "#f37021", color2: "#007a33", stadium: "Gain Park", budget: 5, strength: 73 },
  { id: "riz", name: "Ç. Rizespor", short: "RIZ", color: "#005baa", color2: "#007a33", stadium: "Çaykur Didi", budget: 6, strength: 74 },
  { id: "gfk", name: "Gaziantep FK", short: "GFK", color: "#c8102e", color2: "#111111", stadium: "Kalyon", budget: 5, strength: 72 },
  { id: "kay", name: "Kayserispor", short: "KAY", color: "#e30613", color2: "#ffd100", stadium: "RHG Enertürk", budget: 5, strength: 72 },
  { id: "bod", name: "Bodrum FK", short: "BOD", color: "#007a33", color2: "#ffffff", stadium: "Bodrum İlçe", budget: 4, strength: 70 },
  { id: "hat", name: "Hatayspor", short: "HAT", color: "#800020", color2: "#ffffff", stadium: "Mersin", budget: 4, strength: 70 }
];

const PLAYER_NAMES = [
  "OSIMHEN", "ICARDI", "EN-NESYRI", "TORREIRA", "FRED", "SZYMANSKI",
  "RAFA SILVA", "GEDSON", "BANZA", "CAKIR", "LIVAKOVIC", "SANCHEZ",
  "SKRINIAR", "KILICSOY", "YILMAZ", "DEMIR", "KAYA", "CELIK",
  "SAHIN", "AYDIN", "SILVA", "COSTA", "SANTOS", "DIALLO"
];

const REFEREES = ["Halil Umut Meler", "Atilla Karaoğlan", "Arda Kardeşler", "Cihan Aydın", "Zorbay Küçük"];
const WEATHERS = ["☀️ Güneşli +22°C", "⛅ Parçalı Bulutlu +18°C", "🌧️ Yağmurlu +13°C", "❄️ Soğuk +3°C"];

function generateSquad(team) {
  const posList = ["GK", "DEF", "DEF", "DEF", "DEF", "MID", "MID", "MID", "MID", "FWD", "FWD", "GK", "DEF", "MID", "FWD", "MID"];
  return posList.map((pos, i) => {
    const r = () => Math.min(94, Math.max(40, team.strength + Math.floor(Math.random() * 14) - 7));
    const name = PLAYER_NAMES[(i * 3 + team.id.charCodeAt(0)) % PLAYER_NAMES.length] + (i > 10 ? " " + (i + 1) : "");
    return {
      id: `${team.id}_${i}`,
      name,
      pos,
      speed: r(),
      atk: pos === "FWD" ? r() + 5 : r(),
      def: pos === "DEF" ? r() + 5 : r() - 10,
      pass: r(),
      stamina: r(),
      gk: pos === "GK" ? r() + 5 : 10,
      price: Number((1.5 + Math.random() * 8).toFixed(1)),
      fatigue: 0,
      form: 75,
      yc: 0,
      goals: 0,
      role: i < 11 ? "xi" : i < 15 ? "sub" : "res"
    };
  });
}
