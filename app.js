let state = {
  lang: "TR",
  userTeamId: null,
  week: 0,
  teams: [],
  fixtures: [],
  tactics: { strategy: 5, aggression: 5, intensity: 5 },
  cup: null,
  news: [],
  social: []
};

let selectedPlayerId = null;
let selectedListType = null;
let liveMatch = null;
let matchTimer = null;
let matchPaused = false;
let cameFromMatch = false;
let activeNego = null;

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function getTeam(id) {
  return state.teams.find(t => t.id === id);
}

function getUserTeam() {
  return getTeam(state.userTeamId);
}

function renderCrest(el, team) {
  el.style.background = `linear-gradient(135deg, ${team.color} 50%, ${team.color2} 50%)`;
  el.textContent = team.short;
}

function toggleLanguage() {
  state.lang = state.lang === "TR" ? "EN" : "TR";
  document.getElementById("lang-btn").textContent = `Language: ${state.lang}`;
}

function showInfoModal(type) {
  const modal = document.getElementById("info-modal");
  const title = document.getElementById("modal-title");
  const body = document.getElementById("modal-body");
  if (type === "about") {
    title.textContent = "About COACH";
    body.innerHTML = "<b>Actual Coach — Trendyol Süper Lig</b><br><br>Klasik Windows 98 / 2000 COACH arayüzünün pazarlıklı transfer, spor gazetesi ve taraftar sosyal medya destekli sürümü.";
  } else {
    title.textContent = "Help";
    body.innerHTML = "1. Kulüp seç ve kariyerine başla.<br>2. <b>Team</b> ekranından ilk 11 ve 3 taktik çubuğunu ayarla.<br>3. <b>Transfers</b> bölümünden kulüplerle bonservis ve maaş pazarlığı yap.<br>4. <b>Gazete</b> ve <b>Sosyal Medya</b> ekranlarından gündemi takip et.<br>5. Puan durumunda <b>son 4 takım küme düşer</b> (kırmızı satırlar).";
  }
  modal.style.display = "flex";
}

function addNews(headline, body, tag = "TRANSFER") {
  state.news.unshift({
    week: state.week + 1,
    tag,
    headline,
    body
  });
  if (state.news.length > 25) state.news.pop();
}

function addSocialPost(handle, text, sentiment = "neutral") {
  const likes = 40 + Math.floor(Math.random() * 1400);
  const rts = 5 + Math.floor(Math.random() * 250);
  state.social.unshift({
    week: state.week + 1,
    handle,
    text,
    likes,
    rts,
    sentiment
  });
  if (state.social.length > 30) state.social.pop();
}

function generateInitialMedia() {
  const ut = getUserTeam();
  addNews(
    `BOMBA İDDİA: ${ut.name} transferde gaza bastı!`,
    `Yeni sezon öncesi ${ut.name} yönetimi teknik heyetin raporu doğrultusunda pazarlık masasına oturmaya hazırlanıyor. Bütçe: €${ut.budget.toFixed(1)}M.`,
    "SON DAKİKA"
  );
  addSocialPost(`@${ut.short.toLowerCase()}tayfa_58`, `Bu sene ${ut.name} yönetimi iyi transfer yapmazsa işimiz zor, hocaya güveniyoruz!`);
  addSocialPost(`@futbol_dedektifi`, `Süper Lig'de son 4 takımın küme düşecek olması alt sıraları alev topuna çevirecek.`);
}

function openClubSelect() {
  const list = document.getElementById("club-select-list");
  list.innerHTML = "";
  SUPER_LIG_TEAMS.forEach(t => {
    const card = document.createElement("div");
    card.className = "club-card";
    card.onclick = () => startNewGame(t.id);
    card.innerHTML = `
      <div class="mini-crest" style="background:linear-gradient(135deg, ${t.color} 50%, ${t.color2} 50%)">${t.short}</div>
      <div>
        <div style="font-weight:bold;color:#000080;">${t.name}</div>
        <div style="font-size:11px;color:#444;">Güç: ${t.strength} | €${t.budget}M</div>
      </div>
    `;
    list.appendChild(card);
  });
  showScreen("club-select-screen");
}

function startNewGame(teamId) {
  state.userTeamId = teamId;
  state.week = 0;
  state.tactics = { strategy: 5, aggression: 5, intensity: 5 };
  state.news = [];
  state.social = [];
  state.teams = SUPER_LIG_TEAMS.map(t => ({
    ...t,
    played: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0,
    players: generateSquadForTeam(t)
  }));
  state.fixtures = buildRoundRobinFixtures(state.teams);
  generateCup();
  generateInitialMedia();
  saveGameToLocal(false);
  updateHub();
  showScreen("hub-screen");
}

function updateHub() {
  const ut = getUserTeam();
  if (!ut) return;
  renderCrest(document.getElementById("hub-club-crest"), ut);
  document.getElementById("hub-club-name").textContent = ut.name;
  document.getElementById("hub-club-meta").textContent = `Hafta ${state.week + 1}/${state.fixtures.length} | Bütçe: €${ut.budget.toFixed(1)}M`;

  const fixtureCard = document.getElementById("hub-fixture-card");
  if (state.week >= state.fixtures.length) {
    const sorted = sortStandings(state.teams);
    const pos = sorted.findIndex(t => t.id === ut.id) + 1;
    const relText = pos > sorted.length - 4 ? "<br><span style='color:#cc0000;'>Küme Düştünüz!</span>" : "<br><span style='color:#006600;'>Ligde Kaldınız!</span>";
    fixtureCard.innerHTML = `Sezon Tamamlandı! Lig Sırası: #${pos}${relText}`;
    document.getElementById("hub-next-match").textContent = "Sezon Sonu";
  } else {
    const round = state.fixtures[state.week];
    const m = round.find(x => x.home === ut.id || x.away === ut.id);
    if (m) {
      const h = getTeam(m.home), a = getTeam(m.away);
      fixtureCard.innerHTML = `${h.name} vs ${a.name}<br><small>${h.stadium}</small>`;
      document.getElementById("hub-next-match").textContent = `Hafta ${state.week + 1}: ${h.short} - ${a.short}`;
    }
  }

  const mini = document.getElementById("hub-mini-table");
  const sorted = sortStandings(state.teams).slice(0, 6);
  mini.innerHTML = `<tr><th>#</th><th>Kulüp</th><th>O</th><th>P</th></tr>` +
    sorted.map((t, i) => `<tr class="${t.id === ut.id ? 'user-row' : ''}"><td>${i + 1}</td><td>${t.name}</td><td>${t.played}</td><td>${t.pts}</td></tr>`).join("");
}

/* TEAM MANAGEMENT */
function openTeamManagement() {
  cameFromMatch = false;
  document.getElementById("tac-strategy").value = state.tactics.strategy;
  document.getElementById("tac-aggression").value = state.tactics.aggression;
  document.getElementById("tac-intensity").value = state.tactics.intensity;
  renderTeamLists();
  showScreen("team-screen");
}

function openTeamFromMatch() {
  cameFromMatch = true;
  matchPaused = true;
  renderTeamLists();
  showScreen("team-screen");
}

function closeTeamManagement() {
  if (cameFromMatch) {
    showScreen("match-screen");
    matchPaused = false;
  } else {
    updateHub();
    showScreen("hub-screen");
  }
}

function updateTactics() {
  state.tactics.strategy = Number(document.getElementById("tac-strategy").value);
  state.tactics.aggression = Number(document.getElementById("tac-aggression").value);
  state.tactics.intensity = Number(document.getElementById("tac-intensity").value);
}

function renderTeamLists() {
  const ut = getUserTeam();
  const fill = (id, arr) => {
    const el = document.getElementById(id);
    el.innerHTML = arr.map(p => `<option value="${p.id}">${p.name} (${p.pos})</option>`).join("");
  };
  fill("tm-sub-list", ut.players.filter(p => p.role === "sub" && p.injured === 0 && p.suspended === 0));
  fill("tm-res-list", ut.players.filter(p => p.role === "res" && p.injured === 0 && p.suspended === 0));
  fill("tm-gk-list", ut.players.filter(p => p.role === "xi" && p.pos === "GK"));
  fill("tm-def-list", ut.players.filter(p => p.role === "xi" && p.pos === "DEF"));
  fill("tm-mid-list", ut.players.filter(p => p.role === "xi" && p.pos === "MID"));
  fill("tm-fwd-list", ut.players.filter(p => p.role === "xi" && p.pos === "FWD"));
  fill("tm-miss-list", ut.players.filter(p => p.injured > 0 || p.suspended > 0));
}

function selectPlayerFromList(type, id) {
  selectedPlayerId = id;
  selectedListType = type;
  const p = getUserTeam().players.find(x => x.id === id);
  if (!p) return;
  document.getElementById("tm-player-stats").innerHTML = `
    <div><u>${p.name} (${p.pos})</u></div>
    <div>Speed: ${p.speed} | Attack: ${p.atk}</div>
    <div>Defense: ${p.def} | Pass: ${p.pass}</div>
    <div>Stamina: ${p.stamina} | Fatigue: ${p.fatigue}%</div>
    <div>Form: ${p.form} | G.Keeper: ${p.gk}</div>
    <div>Price: €${p.price}M | Y.C.: ${p.yc}</div>
  `;
}

function tmSwapPlayer() {
  const ut = getUserTeam();
  const xiSel = ["tm-gk-list", "tm-def-list", "tm-mid-list", "tm-fwd-list"]
    .map(id => document.getElementById(id).value).find(v => v);
  const subSel = document.getElementById("tm-sub-list").value || document.getElementById("tm-res-list").value;
  if (!xiSel || !subSel) return alert("İlk 11'den ve yedeklerden birer oyuncu seçin.");
  const pXi = ut.players.find(p => p.id === xiSel);
  const pSub = ut.players.find(p => p.id === subSel);
  const tmp = pXi.role;
  pXi.role = pSub.role;
  pSub.role = tmp;
  renderTeamLists();
}

function tmAutoLineup() {
  const ut = getUserTeam();
  const avail = ut.players.filter(p => p.injured === 0 && p.suspended === 0);
  avail.forEach(p => p.role = "res");
  const pick = (pos, count) => avail.filter(p => p.pos === pos).sort((a, b) => (b.atk + b.def + b.gk) - (a.atk + a.def + a.gk)).slice(0, count);
  pick("GK", 1).forEach(p => p.role = "xi");
  pick("DEF", 4).forEach(p => p.role = "xi");
  pick("MID", 4).forEach(p => p.role = "xi");
  pick("FWD", 2).forEach(p => p.role = "xi");
  avail.filter(p => p.role === "res").slice(0, 4).forEach(p => p.role = "sub");
  renderTeamLists();
}

/* CANLI MAÇ */
function startNextMatch() {
  if (state.week >= state.fixtures.length) return alert("Sezon bitti!");
  const ut = getUserTeam();
  const round = state.fixtures[state.week];
  const m = round.find(x => x.home === ut.id || x.away === ut.id);
  const home = getTeam(m.home), away = getTeam(m.away);

  liveMatch = { fixture: m, home, away, min: 0, hScore: 0, aScore: 0 };
  matchPaused = false;

  document.getElementById("match-stadium").textContent = home.stadium;
  document.getElementById("match-referee").textContent = "Referee: " + REFEREES[Math.floor(Math.random() * REFEREES.length)];
  document.getElementById("match-weather").textContent = WEATHERS[Math.floor(Math.random() * WEATHERS.length)];
  document.getElementById("match-round").textContent = `${state.week + 1}. Hafta`;
  document.getElementById("sb-home-name").textContent = home.name;
  document.getElementById("sb-away-name").textContent = away.name;
  renderCrest(document.getElementById("sb-home-crest"), home);
  renderCrest(document.getElementById("sb-away-crest"), away);
  document.getElementById("sb-score").textContent = "0 : 0";
  document.getElementById("match-events-log").innerHTML = "";
  document.getElementById("match-ok-btn").disabled = true;
  document.getElementById("match-pause-btn").textContent = "Pause";

  showScreen("match-screen");
  clearInterval(matchTimer);
  matchTimer = setInterval(tickMatch, 180);
}

function logMatchEvent(text, cls) {
  const box = document.getElementById("match-events-log");
  const div = document.createElement("div");
  div.className = cls || "";
  div.textContent = text;
  box.prepend(div);
}

function tickMatch() {
  if (matchPaused || !liveMatch) return;
  liveMatch.min++;
  document.getElementById("match-time").textContent = `Time: ${liveMatch.min}'`;

  const hPow = getTeamPower(liveMatch.home, liveMatch.home.id === state.userTeamId ? state.tactics : null) + 3;
  const aPow = getTeamPower(liveMatch.away, liveMatch.away.id === state.userTeamId ? state.tactics : null);

  if (Math.random() < 0.032) {
    const isHome = Math.random() < (hPow / (hPow + aPow));
    const scorerTeam = isHome ? liveMatch.home : liveMatch.away;
    const pool = scorerTeam.players.filter(p => p.role === "xi" && p.pos !== "GK");
    const scorer = pool[Math.floor(Math.random() * pool.length)] || scorerTeam.players[0];
    if (isHome) liveMatch.hScore++; else liveMatch.aScore++;
    scorer.goals++;
    document.getElementById("sb-score").textContent = `${liveMatch.hScore} : ${liveMatch.aScore}`;
    logMatchEvent(`${liveMatch.min}'  ${scorer.name} ${liveMatch.hScore}:${liveMatch.aScore}`, "ev-goal");
  } else if (Math.random() < 0.025) {
    const t = Math.random() < 0.5 ? liveMatch.home : liveMatch.away;
    const p = t.players[Math.floor(Math.random() * 11)];
    p.yc++;
    logMatchEvent(`${liveMatch.min}'  ${p.name} Yellow Card`, "ev-yellow");
  }

  if (liveMatch.min >= 90) {
    clearInterval(matchTimer);
    logMatchEvent(`90'  MAÇ SONA ERDİ (${liveMatch.hScore}:${liveMatch.aScore})`, "ev-goal");
    document.getElementById("match-ok-btn").disabled = false;
  }
}

function toggleMatchPause() {
  matchPaused = !matchPaused;
  document.getElementById("match-pause-btn").textContent = matchPaused ? "Resume" : "Pause";
}

function finishMatchInstant() {
  if (!liveMatch) return;
  while (liveMatch.min < 90) tickMatch();
}

function closeMatchScreen() {
  if (!liveMatch) return;
  const { fixture, home, away, hScore, aScore } = liveMatch;
  fixture.played = true;
  fixture.hScore = hScore;
  fixture.aScore = aScore;
  applyMatchTableResult(home, away, hScore, aScore);

  const ut = getUserTeam();
  const isUserHome = home.id === ut.id;
  const userGoals = isUserHome ? hScore : aScore;
  const oppGoals = isUserHome ? aScore : hScore;
  const opp = isUserHome ? away : home;

  if (userGoals > oppGoals) {
    addSocialPost(`@${ut.short.toLowerCase()}ruhu`, `Helal olsun çocuklar! ${opp.name} karşısında ${hScore}-${aScore} tertemiz galibiyet! 🔥`);
    addNews(`${ut.name} fırtına gibi esti!`, `${home.name} - ${away.name} maçı ${hScore}-${aScore} bitti. Taraftarlar hocayı ayakta alkışladı.`, "MAÇ SONU");
  } else if (userGoals < oppGoals) {
    addSocialPost(`@${ut.short.toLowerCase()}taraftar`, `${opp.name} maçında bu oyun yakışmadı hoca! Acil taktik ve transfer şart.`);
    addNews(`${ut.name}'da alarm zilleri`, `${home.name} - ${away.name} karşılaşmasından ${hScore}-${aScore} ayrılan ${ut.name}'da eleştiriler yükseldi.`, "KULİS");
  } else {
    addSocialPost(`@tribun_sesi`, `${home.name} ile ${away.name} ${hScore}-${aScore} berabere kaldı. İki takım da 1 puana razı.`);
  }

  state.fixtures[state.week].forEach(m => {
    if (!m.played) {
      const h = getTeam(m.home), a = getTeam(m.away);
      const res = simulateQuickMatch(h, a);
      m.played = true; m.hScore = res.hScore; m.aScore = res.aScore;
      applyMatchTableResult(h, a, res.hScore, res.aScore);
    }
  });

  recoverWeekPlayers(state.teams);
  state.week++;
  liveMatch = null;
  saveGameToLocal(false);
  updateHub();
  showScreen("hub-screen");
}

/* STANDINGS (SON 4 KÜME DÜŞER) */
function openStandings() {
  const ut = getUserTeam();
  const sorted = sortStandings(state.teams);
  const relStart = sorted.length - 4;
  document.getElementById("full-standings-table").innerHTML =
    `<tr><th>#</th><th>Club</th><th>Pts</th><th>G</th><th>W</th><th>D</th><th>L</th><th>Gf</th><th>Ga</th></tr>` +
    sorted.map((t, i) => {
      const classes = [];
      if (t.id === ut.id) classes.push("user-row");
      if (i >= relStart) classes.push("relegation-row");
      return `<tr class="${classes.join(" ")}"><td>${i + 1}</td><td>${t.name}${i >= relStart ? " (D)" : ""}</td><td>${t.pts}</td><td>${t.played}</td><td>${t.w}</td><td>${t.d}</td><td>${t.l}</td><td>${t.gf}</td><td>${t.ga}</td></tr>`;
    }).join("");
  showScreen("standings-screen");
}

function openStats() {
  const all = [];
  state.teams.forEach(t => t.players.forEach(p => { if (p.goals > 0) all.push({ name: p.name, club: t.name, goals: p.goals }); }));
  all.sort((a, b) => b.goals - a.goals);
  document.getElementById("top-scorers-table").innerHTML =
    `<tr><th>#</th><th>Name</th><th>Club</th><th>Goals</th></tr>` +
    all.slice(0, 25).map((p, i) => `<tr><td>${i + 1}</td><td>${p.name}</td><td>${p.club}</td><td>${p.goals}</td></tr>`).join("");
  showScreen("stats-screen");
}

/* PAZARLIKLI TRANSFERLER */
function openTransfers() {
  const ut = getUserTeam();
  document.getElementById("transfer-header").textContent = `Transfers (Bütçe: €${ut.budget.toFixed(1)}M)`;
  const rows = [];
  state.teams.filter(t => t.id !== ut.id).forEach(t => {
    t.players.slice(0, 3).forEach(p => {
      rows.push(`<tr><td>${p.name}</td><td>${p.pos}</td><td>${t.name}</td><td>€${p.price}M</td><td><button class="coach-btn" onclick="openNegotiation('${t.id}','${p.id}')">Pazarlık</button></td></tr>`);
    });
  });
  document.getElementById("transfers-table").innerHTML = `<tr><th>Name</th><th>Pos</th><th>Club</th><th>Piyasa</th><th>İşlem</th></tr>` + rows.join("");
  showScreen("transfers-screen");
}

function openNegotiation(fromTeamId, playerId) {
  const ft = getTeam(fromTeamId);
  const p = ft.players.find(x => x.id === playerId);
  if (!p) return;
  const minFee = Number((p.price * (0.9 + Math.random() * 0.25)).toFixed(1));
  const minWage = Number((0.4 + p.price * 0.08).toFixed(1));
  activeNego = { fromTeamId, playerId, p, ft, minFee, minWage, attempts: 0 };

  document.getElementById("nego-player-info").textContent = `${p.name} (${p.pos}) — ${ft.name} | Piyasa: €${p.price}M`;
  document.getElementById("nego-offer-input").value = p.price;
  document.getElementById("nego-wage-input").value = minWage;
  document.getElementById("nego-status").textContent = `${ft.name} yönetimi ve oyuncu menajeri masada. Teklifinizi verin.`;
  document.getElementById("nego-modal").style.display = "flex";
}

function closeNegoModal() {
  document.getElementById("nego-modal").style.display = "none";
  activeNego = null;
}

function submitNegotiationOffer() {
  if (!activeNego) return;
  const ut = getUserTeam();
  const offer = Number(document.getElementById("nego-offer-input").value);
  const wage = Number(document.getElementById("nego-wage-input").value);
  const statusEl = document.getElementById("nego-status");

  if (offer > ut.budget) {
    statusEl.textContent = `Yetersiz bütçe! Kasanızda sadece €${ut.budget.toFixed(1)}M var.`;
    return;
  }

  activeNego.attempts++;
  const { ft, p, minFee, minWage } = activeNego;

  if (offer >= minFee && wage >= minWage) {
    ut.budget -= offer;
    const idx = ft.players.findIndex(x => x.id === p.id);
    ft.players.splice(idx, 1);
    p.role = "sub";
    ut.players.push(p);

    addNews(
      `RESMEN AÇIKLANDI: ${p.name}, ${ut.name}'da!`,
      `${ut.name}, ${ft.name} forması giyen ${p.name} için €${offer.toFixed(1)}M bonservis ve yıllık €${wage.toFixed(1)}M maaş karşılığında anlaşmaya vardı.`,
      "İMZA"
    );
    addSocialPost(`@${ut.short.toLowerCase()}haber`, `🚨 ${p.name} resmen ${ut.name}'da! €${offer.toFixed(1)}M bonservis ödendi. Hayırlı olsun!`);
    alert(`Anlaşma sağlandı! ${p.name} artık ${ut.name} kadrosunda.`);
    closeNegoModal();
    openTransfers();
    return;
  }

  if (activeNego.attempts >= 3) {
    addNews(
      `${p.name} transferi yattı!`,
      `${ut.name} ile ${ft.name} arasındaki ${p.name} pazarlıkları olumsuz sonuçlandı.`,
      "KULİS"
    );
    addSocialPost(`@transfer_gurmesi`, `${ut.name} yönetimi ${p.name} için ${ft.name} ile anlaşamadı, taraftar tepkili.`);
    alert("Kulüp pazarlıktan çekildi! Görüşme sona erdi.");
    closeNegoModal();
    return;
  }

  let msg = "";
  if (offer < minFee) {
    msg += `${ft.name}: "Bonservis düşük. En az €${minFee.toFixed(1)}M civarı bekliyoruz." `;
  }
  if (wage < minWage) {
    msg += `Menajer: "Oyuncu yıllık en az €${minWage.toFixed(1)}M istiyor."`;
  }
  statusEl.textContent = msg + ` (Kalan hak: ${3 - activeNego.attempts})`;
}

/* GAZETE & SOSYAL MEDYA */
function openNews() {
  const box = document.getElementById("news-feed");
  box.innerHTML = state.news.map(n => `
    <div class="news-card">
      <div class="news-meta">Hafta ${n.week} | ${n.tag}</div>
      <div class="news-headline">${n.headline}</div>
      <div>${n.body}</div>
    </div>
  `).join("") || "<p>Henüz haber yok.</p>";
  showScreen("news-screen");
}

function openSocial() {
  const box = document.getElementById("social-feed");
  box.innerHTML = state.social.map(s => `
    <div class="tweet-card">
      <div class="tweet-header">
        <span class="tweet-user">${s.handle}</span>
        
