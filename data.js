const BIG_FOUR = ["gs", "fb", "bjk", "ts"];

// 2026-2027 Trendyol Süper Lig Gerçek 18 Takım (Aralık 2026 Transfermarkt Güncellemesi)
const SUPER_LIG_TEAMS = [
  { id: "gs", name: "Galatasaray", short: "GS", color: "#a90432", color2: "#fdb912", stadium: "RAMS Park", budget: 36, strength: 89 },
  { id: "bjk", name: "Beşiktaş", short: "BJK", color: "#111111", color2: "#ffffff", stadium: "Tüpraş Stadyumu", budget: 26, strength: 86 },
  { id: "fb", name: "Fenerbahçe", short: "FB", color: "#002d72", color2: "#ffed00", stadium: "Chobani Stadyumu", budget: 25, strength: 86 },
  { id: "ts", name: "Trabzonspor", short: "TS", color: "#800020", color2: "#3bb9ff", stadium: "Papara Park", budget: 18, strength: 83 },
  { id: "bfk", name: "Başakşehir", short: "BFK", color: "#f37021", color2: "#002b5c", stadium: "Fatih Terim", budget: 12, strength: 78 },
  { id: "amd", name: "Amed SFK", short: "AMD", color: "#007a33", color2: "#cc0000", stadium: "Diyarbakır Stadyumu", budget: 10, strength: 78 },
  { id: "koc", name: "Kocaelispor", short: "KOC", color: "#007a33", color2: "#111111", stadium: "Yıldız Entegre Kocaeli", budget: 9, strength: 77 },
  { id: "goz", name: "Göztepe", short: "GOZ", color: "#e30613", color2: "#ffd100", stadium: "Gürsel Aksel", budget: 8, strength: 76 },
  { id: "kas", name: "Kasımpaşa", short: "KAS", color: "#0033a0", color2: "#ffffff", stadium: "Recep Tayyip Erdoğan", budget: 8, strength: 76 },
  { id: "riz", name: "Ç. Rizespor", short: "RIZ", color: "#005baa", color2: "#007a33", stadium: "Çaykur Didi", budget: 7, strength: 75 },
  { id: "sam", name: "Samsunspor", short: "SAM", color: "#cc0000", color2: "#111111", stadium: "Yeni 19 Mayıs", budget: 7, strength: 74 },
  { id: "kon", name: "Konyaspor", short: "KON", color: "#007a33", color2: "#ffffff", stadium: "MEDAŞ Konya BB", budget: 7, strength: 74 },
  { id: "gen", name: "Gençlerbirliği", short: "GEN", color: "#cc0000", color2: "#111111", stadium: "Eryaman Stadyumu", budget: 6, strength: 74 },
  { id: "ala", name: "Alanyaspor", short: "ALA", color: "#f37021", color2: "#007a33", stadium: "Alanya Oba", budget: 6, strength: 73 },
  { id: "cor", name: "Çorum FK", short: "COR", color: "#cc0000", color2: "#111111", stadium: "Çorum Şehir", budget: 6, strength: 73 },
  { id: "gfk", name: "Gaziantep FK", short: "GFK", color: "#c8102e", color2: "#111111", stadium: "Gaziantep BB", budget: 6, strength: 72 },
  { id: "erz", name: "Erzurumspor FK", short: "ERZ", color: "#005baa", color2: "#ffffff", stadium: "Kâzım Karabekir", budget: 5, strength: 72 },
  { id: "eyp", name: "Eyüpspor", short: "EYP", color: "#5e2a84", color2: "#ffd100", stadium: "Recep Tayyip Erdoğan", budget: 6, strength: 71 }
];

// Güncel 2026-2027 Takım Kadroları (Transfermarkt verileriyle doğrulanan yıldızlar dahil)
const REAL_SQUADS = {
  gs: [
    ["Muslera", "GK"], ["Davinson Sánchez", "DEF"], ["Abdülkerim Bardakcı", "DEF"], ["Jakobs", "DEF"], ["Kaan Ayhan", "DEF"],
    ["Lucas Torreira", "MID"], ["Gabriel Sara", "MID"], ["Barış Alper Yılmaz", "MID"], ["Yunus Akgün", "MID"],
    ["Victor Osimhen", "FWD"], ["Mauro Icardi", "FWD"],
    ["Günay Güvenç", "GK"], ["Metehan Baltacı", "DEF"], ["Berkan Kutlu", "MID"], ["Roland Sallai", "FWD"], ["Kerem Demirbay", "MID"]
  ],
  bjk: [
    ["Mert Günok", "GK"], ["Gabriel Paulista", "DEF"], ["Felix Uduokhai", "DEF"], ["Arthur Masuaku", "DEF"], ["Jonas Svensson", "DEF"],
    ["Orkun Kökçü", "MID"], ["Gedson Fernandes", "MID"], ["Rafa Silva", "MID"], ["Milot Rashica", "MID"],
    ["Dušan Vlahović", "FWD"], ["Semih Kılıçsoy", "FWD"],
    ["Ersin Destanoğlu", "GK"], ["Emirhan Topçu", "DEF"], ["Al-Musrati", "MID"], ["Mustafa Hekimoğlu", "FWD"], ["João Mário", "MID"]
  ],
  fb: [
    ["Dominik Livaković", "GK"], ["Milan Škriniar", "DEF"], ["Çağlar Söyüncü", "DEF"], ["Jayden Oosterwolde", "DEF"], ["Mert Müldür", "DEF"],
    ["Fred", "MID"], ["Sofyan Amrabat", "MID"], ["İrfan Can Kahveci", "MID"], ["Mason Greenwood", "MID"],
    ["Youssef En-Nesyri", "FWD"], ["Oğuz Aydın", "FWD"],
    ["İrfan Can Eğribayat", "GK"], ["Alexander Djiku", "DEF"], ["İsmail Yüksek", "MID"], ["Cenk Tosun", "FWD"], ["Sebastian Szymański", "MID"]
  ],
  ts: [
    ["Uğurcan Çakır", "GK"], ["Chibuike Nwaiwu", "DEF"], ["Stefan Savić", "DEF"], ["Arseniy Batagov", "DEF"], ["Eren Elmalı", "DEF"],
    ["Batista Mendy", "MID"], ["Ozan Tufan", "MID"], ["Muhammed Cham", "MID"], ["Edin Višća", "MID"],
    ["Richarlison", "FWD"], ["Simon Banza", "FWD"],
    ["Muhammet Taha", "GK"], ["Pedro Malheiro", "DEF"], ["Okay Yokuşlu", "MID"], ["Denis Drăguș", "FWD"], ["Anthony Nwakaeme", "FWD"]
  ],
  bfk: [
    ["Muhammed Şengezer", "GK"], ["Léo Duarte", "DEF"], ["Jerome Opoku", "DEF"], ["Lucas Lima", "DEF"], ["Ömer Ali Şahiner", "DEF"],
    ["Berat Özdemir", "MID"], ["Olivier Kemen", "MID"], ["Miguel Crespo", "MID"], ["Deniz Türüç", "MID"],
    ["Krzysztof Piątek", "FWD"], ["João Figueiredo", "FWD"],
    ["Deniz Dilmen", "GK"], ["Ousseynou Ba", "DEF"], ["Berkay Özcan", "MID"], ["Philippe Kény", "FWD"], ["Hamza Güreler", "DEF"]
  ],
  amd: [
    ["Nurullah Aslan", "GK"], ["Mehmet Yeşil", "DEF"], ["Veli Çetin", "DEF"], ["Ömer Bayram", "DEF"], ["Murat Uçar", "DEF"],
    ["Adama Traoré", "MID"], ["Bruno Lourenço", "MID"], ["Yohan Cassubie", "MID"], ["Max Gradel", "MID"],
    ["Britt Assombalonga", "FWD"], ["Yakup Alkan", "FWD"],
    ["Veysel Sapan", "GK"], ["Batuhan Tur", "DEF"], ["Sinan Kurt", "MID"], ["Çekdar Orhan", "FWD"], ["Oktay Aydın", "MID"]
  ],
  koc: [
    ["Gökhan Değirmenci", "GK"], ["Aaron Appindangoyé", "DEF"], ["Caner Osmanpaşa", "DEF"], ["Muharrem Cinan", "DEF"], ["Ahmet Oğuz", "DEF"],
    ["Pedrinho", "MID"], ["Yusuf Cihat Çelik", "MID"], ["Ryan Mendes", "MID"], ["Barış Alıcı", "MID"],
    ["Bruno Petković", "FWD"], ["Oğulcan Çağlayan", "FWD"],
    ["Harun Tekin", "GK"], ["Tarkan Serbest", "DEF"], ["Josip Vuković", "MID"], ["Markao", "FWD"], ["Mesut Can Tunalı", "MID"]
  ],
  goz: [
    ["Mateusz Lis", "GK"], ["Jonathan Costa", "DEF"], ["Héliton", "DEF"], ["Koray Günter", "DEF"], ["Ogün Bayrak", "DEF"],
    ["Anthony Dennis", "MID"], ["Isaac Solet", "MID"], ["David Tijanić", "MID"], ["Djalma Silva", "MID"],
    ["Rômulo", "FWD"], ["Juan", "FWD"],
    ["Arda Özçimen", "GK"], ["Taha Altıkardeş", "DEF"], ["Doğan Erdoğan", "MID"], ["Kubilay Kanatsızkuş", "FWD"], ["Matsuki", "MID"]
  ],
  kas: [
    ["Andreas Gianniotis", "GK"], ["Kenneth Omeruo", "DEF"], ["Yasin Özcan", "DEF"], ["Kevin Rodrigues", "DEF"], ["Cláudio Winck", "DEF"],
    ["Jesurun Rak-Sakyi", "MID"], ["Haris Hajradinović", "MID"], ["Aytaç Kara", "MID"], ["Mortadha Ben Ouanes", "MID"],
    ["Nuno Da Costa", "FWD"], ["Mamadou Fall", "FWD"],
    ["Ali Emre Yanar", "GK"], ["Sadık Çiftpınar", "DEF"], ["Antonín Barák", "MID"], ["Can Keleş", "FWD"], ["Yunus Emre Gedik", "DEF"]
  ],
  riz: [
    ["Ivo Grbić", "GK"], ["Attila Mocsi", "DEF"], ["Husniddin Aliqulov", "DEF"], ["Casper Højer", "DEF"], ["Taha Şahin", "DEF"],
    ["Taylan Antalyalı", "MID"], ["Ibrahim Olawoyin", "MID"], ["Dal Varešanović", "MID"], ["David Akintola", "MID"],
    ["Ali Sowe", "FWD"], ["Rachid Ghezzal", "FWD"],
    ["Tarık Çetin", "GK"], ["Anıl Yaşar", "DEF"], ["Giannis Papanikolaou", "MID"], ["Vaclav Jurecka", "FWD"], ["Emrecan Bulut", "MID"]
  ],
  sam: [
    ["Okan Kocuk", "GK"], ["Rick van Drongelen", "DEF"], ["Ľubomír Šatka", "DEF"], ["Zeki Yavru", "DEF"], ["Marc Bola", "DEF"],
    ["Olivier Ntcham", "MID"], ["Youssef Aït Bennasser", "MID"], ["Carlo Holse", "MID"], ["Josafat Wooding Mendes", "MID"],
    ["Marius Mouandilmadji", "FWD"], ["Landry Dimata", "FWD"],
    ["Halil Yeral", "GK"], ["Yunus Emre Çift", "DEF"], ["Soner Aydoğdu", "MID"], ["Gaëtan Laura", "FWD"], ["Emre Kılınç", "MID"]
  ],
  kon: [
    ["Jakub Słowik", "GK"], ["Adil Demirbağ", "DEF"], ["Riechedly Bazoer", "DEF"], ["Guilherme", "DEF"], ["Nikola Boranijašević", "DEF"],
    ["Marko Jevtović", "MID"], ["Jean-Luc Dompé", "MID"], ["Pedrinho", "MID"], ["Yusuf Erdoğan", "MID"],
    ["Blaž Kramer", "FWD"], ["Umut Nayir", "FWD"],
    ["Deniz Ertaş", "GK"], ["Uğurcan Yazğılı", "DEF"], ["Oğulcan Ülgün", "MID"], ["Melih İbrahimoğlu", "MID"], ["Alassane Ndao", "FWD"]
  ],
  gen: [
    ["Erhan Erentürk", "GK"], ["Sinan Osmanoğlu", "DEF"], ["Žan Žužek", "DEF"], ["Yasin Güreler", "DEF"], ["Fıratcan Üzüm", "DEF"],
    ["Peter Etebo", "MID"], ["Mikail Okyar", "MID"], ["Buğra Çağıran", "MID"], ["Amilton", "MID"],
    ["Moussa Djitté", "FWD"], ["Sami Gökhan", "FWD"],
    ["Osman Ertuğrul", "GK"], ["Alperen Babacan", "DEF"], ["Ensar Kemaloğlu", "MID"], ["Oğuzhan Berber", "DEF"], ["Ahmet Yazar", "MID"]
  ],
  ala: [
    ["Ertuğrul Taşkıran", "GK"], ["Fidan Aliti", "DEF"], ["Nuno Lima", "DEF"], ["Florent Hadergjonaj", "DEF"], ["Yusuf Özdemir", "DEF"],
    ["Richard", "MID"], ["Gaius Makouta", "MID"], ["Metehan Mimaroğlu", "MID"], ["Efecan Karaca", "MID"],
    ["Sergio Córdova", "FWD"], ["Hwang Ui-jo", "FWD"],
    ["Yusuf Karagöz", "GK"], ["Fatih Aksoy", "DEF"], ["Nicolas Janvier", "MID"], ["Rony Lopes", "FWD"], ["Loide Augusto", "MID"]
  ],
  cor: [
    ["Hasan Hüseyin Akınay", "GK"], ["Zargo Touré", "DEF"], ["Loïck Landre", "DEF"], ["Erkan Kaş", "DEF"], ["Kerem Kalafat", "DEF"],
    ["Fredy", "MID"], ["Ferhat Yazgan", "MID"], ["Atakan Akkaynak", "MID"], ["Geraldo", "MID"],
    ["Thomas Verheydt", "FWD"], ["Suat Kaya", "FWD"],
    ["Mahmut Eren", "GK"], ["Mehmet Tayfun", "DEF"], ["Atakan Cangöz", "MID"], ["Eren Karadağ", "FWD"], ["Ozan Sol", "MID"]
  ],
  gfk: [
    ["Sokratis Dioudis", "GK"], ["Bruno Viana", "DEF"], ["Arda Kızıldağ", "DEF"], ["Ertuğrul Ersoy", "DEF"], ["Kerim Çalhanoğlu", "DEF"],
    ["Alexandru Maxim", "MID"], ["Kacper Kozłowski", "MID"], ["Badou Ndiaye", "MID"], ["Deian Sorescu", "MID"],
    ["David Okereke", "FWD"], ["Kenan Kodro", "FWD"],
    ["Burak Bozan", "GK"], ["Saborit", "DEF"], ["Ogün Özçiçek", "MID"], ["Halil Dervişoğlu", "FWD"], ["Mustafa Eskihellaç", "MID"]
  ],
  erz: [
    ["Göktuğ Bakırbaş", "GK"], ["Mustafa Yumlu", "DEF"], ["Orhan Ovacıklı", "DEF"], ["Gökhan Akkan", "DEF"], ["Yakup Kırtay", "DEF"],
    ["Giovanni Crociata", "MID"], ["Sefa Akgün", "MID"], ["Tonio Teklić", "MID"], ["Odise Roshi", "MID"],
    ["Eren Tozlu", "FWD"], ["Streli Mamba", "FWD"],
    ["Rıdvan Oğuzhan", "GK"], ["Mustafa Akbaş", "DEF"], ["Batuhan Artarslan", "MID"], ["Koray Kılınç", "FWD"], ["Furkan Özhan", "MID"]
  ],
  eyp: [
    ["Berke Özer", "GK"], ["Lucas Calegari", "DEF"], ["Robin Yalçın", "DEF"], ["Rúben Vezo", "DEF"], ["Caner Erkin", "DEF"],
    ["Melih Kabasakal", "MID"], ["Tayfur Bingöl", "MID"], ["Emre Mor", "MID"], ["Samuel Saiz", "MID"],
    ["Mame Thiam", "FWD"], ["Ahmed Kutucu", "FWD"],
    ["Birkan Tetik", "GK"], ["Luccas Claro", "DEF"], ["Taşkın İlter", "MID"], ["Gianni Bruno", "FWD"], ["Halil Akbunar", "MID"]
  ]
};

const REFEREES = ["Halil Umut Meler", "Atilla Karaoğlan", "Arda Kardeşler", "Cihan Aydın", "Zorbay Küçük"];
const WEATHERS = ["☀️ Güneşli +22°C", "⛅ Parçalı Bulutlu +18°C", "🌧️ Yağmurlu +13°C", "❄️ Soğuk +3°C"];

function generateSquad(team) {
  const realList = REAL_SQUADS[team.id] || REAL_SQUADS.gs;
  return realList.map(([name, pos], i) => {
    const r = () => Math.min(94, Math.max(45, team.strength + Math.floor(Math.random() * 10) - 5));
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
      price: Number((1.5 + Math.max(0, team.strength - 70) * 0.6 + Math.random() * 4).toFixed(1)),
      fatigue: 0,
      form: 75,
      yc: 0,
      goals: 0,
      role: i < 11 ? "xi" : i < 15 ? "sub" : "res"
    };
  });
}
