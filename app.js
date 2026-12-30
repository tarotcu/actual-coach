let state = {
  userTeamId: null,
  week: 0,
  teams: [],
  fixtures: [],
  tactics: { strategy: 5, aggression: 5, intensity: 5 },
  news: [],
  social: []
};

let liveMatch = null;
let matchTimer = null;
let matchPaused = false;
let activeNego = null;

function posToTr(p) {
  return { GK: "KL", DEF: "DF", MID: "OS", FWD: "FV" }[p] || p;
}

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

function renderCrest(el, t) {
  el.style.background = `linear-gradient(135deg, ${t.color} 50%, ${t.color2} 50%)`;
  el.textContent = t.short;
}

function addNews(headline, body, tag = "TRANSFER") {
  state.news.unshift({ week: state.week + 1, tag, headline, body });
}

function addSocial(handle, text) {
  state.social.unshift({
    week: state.week + 1,
    handle,
    text,
    likes: 120 + Math.floor(Math.random() * 4000),
    rts: 20 + Math.floor(Math.random() * 600)
  });
}

function generateInitialMedia() {
  const ut = getUserTeam();
  if (!ut) return;
  addNews(`BOMBA İDDİA: ${ut.name} transferde gaza bastı!`, `${ut.name} yönetimi pazarlık masasına oturuyor. Kasa: €${ut.budget.toFixed(1)}M.`, "SON DAKİKA");
  addNews(`Süper Lig'de ateş hattı!`, `Bu sezon son 4 takım doğrudan küme düşüyor. Her puan altın değerinde.`, "GÜNDEM");
  addSocial(`@${ut.short.toLowerCase()}tayfa`, `Beyler bu sene ${ut.name} için tamam mı devam mı senesi. Hoca düzgün 11 çıkarırsa yürürüz.`);
  addSocial(`@futbol_delisi`, `Büyük takımlar iç sahada %80, deplasmanda %70 favori ama hocanın taktiği işi değiştirir!`);
}

function openClubSelect() {
  const list = document.getElementById("club-select-list");
  list.innerHTML = "";
  SUPER_LIG_TEAMS.forEach(t => {
    const d = document.createElement("div");
    d.className = "club-card";
    d.onclick = () => startNewGame(t.id);
    d.innerHTML = `<div class="mini-crest" style="background:linear-gradient(135deg,${t.color} 50%,${t.color2} 50%)">${t.short}</div><div><b>${t.name}</b><br><small>Güç: ${t.strength} | €${t.budget}M</small></div>`;
    list.appendChild(d);
  });
  showScreen("club-select-screen");
}

function startNewGame(id) {
  state = {
    userTeamId: id,
    week: 0,
    tactics: { strategy: 5, aggression: 5, intensity: 5 },
    news: [],
    social: [],
    teams: SUPER_LIG_TEAMS.map(t => ({
      ...t,
      played: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, pts: 0,
      players: generateSquad(t)
    }))
  };
  state.fixtures = buildFixtures(state.teams);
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

  const fc = document.getElementById("hub-fixture-card");
  if (state.week >= state.fixtures.length) {
    fc.innerHTML = "Sezon Bitti!";
  } else {
    const m = state.fixtures[state.week].find(x => x.home === ut.id || x.away === ut.id);
    const h = getTeam(m.home), a = getTeam(m.away);
    const hp = Math.round(winProb(h, a, ut.id, state.tactics) * 100);
    fc.innerHTML = `${h.name} - ${a.name}<br><small>${h.stadium} | Kazanma Şansın: %${m.home === ut.id ? hp : 100 - hp}</small>`;
    document.getElementById("hub-next-match").textContent = `Hafta ${state.week + 1}: ${h.short}-${a.short}`;
  }

  const s = sortStandings(state.teams).slice(0, 6);
  document.getElementById("hub-mini-table").innerHTML = `<tr><th>#</th><th>Kulüp</th><th>O</th><th>P</th></tr>` +
    s.map((t, i) => `<tr class="${t.id === ut.id ? 'user-row' : ''}"><td>${i + 1}</td><td>${t.name}</td><td>${t.played}</td><td>${t.pts}</td></tr>`).join("");
}

function openTeamManagement() {
  document.getElementById("tac-strategy").value = state.tactics.strategy;
  document.getElementById("tac-aggression").value = state.tactics.aggression;
  document.getElementById("tac-intensity").value = state.tactics.intensity;
  renderTeamLists();
  showScreen("team-screen");
}

function closeTeamManagement() { updateHub(); showScreen("hub-screen"); }

function updateTactics() {
  state.tactics.strategy = Number(document.getElementById("tac-strategy").value);
  state.tactics.aggression = Number(document.getElementById("tac-aggression").value);
  state.tactics.intensity = Number(document.getElementById("tac-intensity").value);
}

function renderTeamLists() {
  const ut = getUserTeam();
  const fill = (id, arr) => {
    document.getElementById(id).innerHTML = arr.map(p => `<option value="${p.id}">${p.name} (${posToTr(p.pos)})</option>`).join("");
  };
  fill("tm-sub-list", ut.players.filter(p => p.role === "sub"));
  fill("tm-res-list", ut.players.filter(p => p.role === "res"));
  fill("tm-gk-list", ut.players.filter(p => p.role === "xi" && p.pos === "GK"));
  fill("tm-def-list", ut.players.filter(p => p.role === "xi" && p.pos === "DEF"));
  fill("tm-mid-list", ut.players.filter(p => p.role === "xi" && p.pos === "MID"));
  fill("tm-fwd-list", ut.players.filter(p => p.role === "xi" && p.pos === "FWD"));
}

function selectPlayer(id) {
  const p = getUserTeam().players.find(x => x.id === id);
  if (!p) return;
  document.getElementById("tm-player-stats").innerHTML = `<u>${p.name} (${posToTr(p.pos)})</u><br>Hız:${p.speed} | Hücum:${p.atk}<br>Savunma:${p.def} | Pas:${p.pass}<br>Form:${p.form} | Değer:€${p.price}M`;
}

function tmSwapPlayer() {
  const ut = getUserTeam();
  const xi = ["tm-gk-list", "tm-def-list", "tm-mid-list", "tm-fwd-list"].map(i => document.getElementById(i).value).find(v => v);
  const sub = document.getElementById("tm-sub-list").value || document.getElementById("tm-res-list").value;
  if (!xi || !sub) return alert("İlk 11'den ve yedeklerden birer oyuncu seçin.");
  const a = ut.players.find(p => p.id === xi), b = ut.players.find(p => p.id === sub);
  [a.role, b.role] = [b.role, a.role];
  renderTeamLists();
}

function tmAutoLineup() {
  const ut = getUserTeam();
  ut.players.forEach(p => p.role = "res");
  const pick = (pos, c) => ut.players.filter(p => p.pos === pos).sort((a, b) => (b.atk + b.def + b.gk) - (a.atk + a.def + a.gk)).slice(0, c);
  pick("GK", 1).forEach(p => p.role = "xi");
  pick("DEF", 4).forEach(p => p.role = "xi");
  pick("MID", 4).forEach(p => p.role = "xi");
  pick("FWD", 2).forEach(p => p.role = "xi");
  ut.players.filter(p => p.role === "res").slice(0, 4).forEach(p => p.role = "sub");
  renderTeamLists();
}

function startNextMatch() {
  if (state.week >= state.fixtures.length) return alert("Sezon bitti!");
  const ut = getUserTeam(), m = state.fixtures[state.week].find(x => x.home === ut.id || x.away === ut.id);
  const home = getTeam(m.home), away = getTeam(m.away);
  liveMatch = { fixture: m, home, away, min: 0, hScore: 0, aScore: 0, hWinProb: winProb(home, away, ut.id, state.tactics) };
  matchPaused = false;
  document.getElementById("match-stadium").textContent = home.stadium;
  document.getElementById("match-referee").textContent = "Hakem: " + REFEREES[Math.floor(Math.random() * REFEREES.length)];
  document.getElementById("match-weather").textContent = WEATHERS[Math.floor(Math.random() * WEATHERS.length)];
  document.getElementById("match-round").textContent = `${state.week + 1}. Hafta`;
  document.getElementById("sb-home-name").textContent = home.name;
  document.getElementById("sb-away-name").textContent = away.name;
  renderCrest(document.getElementById("sb-home-crest"), home);
  renderCrest(document.getElementById("sb-away-crest"), away);
  document.getElementById("sb-score").textContent = "0 : 0";
  document.getElementById("match-events-log").innerHTML = "";
  document.getElementById("match-ok-btn").disabled = true;
  showScreen("match-screen");
  clearInterval(matchTimer);
  matchTimer = setInterval(tickMatch, 180);
}

function tickMatch() {
  if (matchPaused || !liveMatch) return;
  liveMatch.min++;
  document.getElementById("match-time").textContent = `Dakika: ${liveMatch.min}'`;
  if (Math.random() < 0.035) {
    const isH = Math.random() < liveMatch.hWinProb;
    const t = isH ? liveMatch.home : liveMatch.away;
    const sc = t.players[Math.floor(Math.random() * 11)];
    if (isH) liveMatch.hScore++; else liveMatch.aScore++;
    sc.goals++;
    document.getElementById("sb-score").textContent = `${liveMatch.hScore} : ${liveMatch.aScore}`;
    document.getElementById("match-events-log").prepend(Object.assign(document.createElement("div"), { className: "ev-goal", textContent: `${liveMatch.min}' GOL! ${sc.name} ${liveMatch.hScore}:${liveMatch.aScore}` }));
  }
  if (liveMatch.min >= 90) {
    clearInterval(matchTimer);
    document.getElementById("match-ok-btn").disabled = false;
  }
}

function toggleMatchPause() {
  matchPaused = !matchPaused;
  document.getElementById("match-pause-btn").textContent = matchPaused ? "Devam" : "Duraklat";
}

function finishMatchInstant() {
  while (liveMatch && liveMatch.min < 90) tickMatch();
}

function closeMatchScreen() {
  const { fixture, home, away, hScore, aScore } = liveMatch;
  fixture.played = true;
  applyResult(home, away, hScore, aScore);

  const ut = getUserTeam();
  const ug = home.id === ut.id ? hScore : aScore;
  const og = home.id === ut.id ? aScore : hScore;

  if (ug > og) {
    addSocial(`@${ut.short.toLowerCase()}_ruhu`, `HOCA NE YAPTIN SEN YA?? Prime Barça gibi top oynadık! ${hScore}-${aScore} tertemiz galibiyet 🔥`);
    addNews(`${ut.name} ŞOV YAPTI!`, `${home.name}-${away.name} ${hScore}-${aScore} bitti.`, "MANŞET");
  } else if (ug < og) {
    addSocial(`@${ut.short.toLowerCase()}_isyan`, `BÖYLE FUTBOL OLMAZ! Takım sahada yürüdü, hoca bu taktik şaka mı?? İSTİFA!`);
    addNews(`${ut.name}'DA DEPREM!`, `${hScore}-${aScore} sonrası taraftar isyanda.`, "KULİS");
  } else {
    addSocial(`@tribun_sesi`, `${home.name}-${away.name} ${hScore}-${aScore}. 2 puan çöpe gitti.`);
  }

  state.fixtures[state.week].forEach(m => {
    if (!m.played) {
      const h = getTeam(m.home), a = getTeam(m.away), hp = winProb(h, a, null, null), r = Math.random();
      let hs = 0, as = 0;
      if (r < hp) { hs = 1 + Math.floor(Math.random() * 3); as = Math.floor(Math.random() * hs); }
      else if (r < hp + 0.15) { hs = as = Math.floor(Math.random() * 3); }
      else { as = 1 + Math.floor(Math.random() * 3); hs = Math.floor(Math.random() * as); }
      m.played = true;
      applyResult(h, a, hs, as);
    }
  });

  state.week++;
  liveMatch = null;
  saveGameToLocal(false);
  updateHub();
  showScreen("hub-screen");
}

function openStandings() {
  const ut = getUserTeam(), s = sortStandings(state.teams), rs = s.length - 4;
  document.getElementById("full-standings-table").innerHTML = `<tr><th>#</th><th>Kulüp</th><th>P</th><th>O</th><th>G</th><th>B</th><th>M</th><th>A</th><th>Y</th></tr>` +
    s.map((t, i) => `<tr class="${t.id === ut.id ? 'user-row' : ''} ${i >= rs ? 'relegation-row' : ''}"><td>${i + 1}</td><td>${t.name}${i >= rs ? ' (D)' : ''}</td><td>${t.pts}</td><td>${t.played}</td><td>${t.w}</td><td>${t.d}</td><td>${t.l}</td><td>${t.gf}</td><td>${t.ga}</td></tr>`).join("");
  showScreen("standings-screen");
}

function openStats() {
  const all = [];
  state.teams.forEach(t => t.players.forEach(p => { if (p.goals > 0) all.push({ n: p.name, c: t.name, g: p.goals }); }));
  all.sort((a, b) => b.g - a.g);
  document.getElementById("top-scorers-table").innerHTML = `<tr><th>#</th><th>Oyuncu</th><th>Kulüp</th><th>Gol</th></tr>` +
    all.slice(0, 20).map((p, i) => `<tr><td>${i + 1}</td><td>${p.n}</td><td>${p.c}</td><td>${p.g}</td></tr>`).join("");
  showScreen("stats-screen");
}

function openTransfers() {
  const ut = getUserTeam();
  document.getElementById("transfer-header").textContent = `Transferler (Bütçe: €${ut.budget.toFixed(1)}M)`;
  const rows = [];
  state.teams.filter(t => t.id !== ut.id).forEach(t => t.players.slice(0, 2).forEach(p => {
    rows.push(`<tr><td>${p.name}</td><td>${posToTr(p.pos)}</td><td>${t.name}</td><td>€${p.price}M</td><td><button class="coach-btn" onclick="openNego('${t.id}','${p.id}')">Pazarlık</button></td></tr>`);
  }));
  document.getElementById("transfers-table").innerHTML = `<tr><th>Oyuncu</th><th>Mevki</th><th>Kulüp</th><th>Değer</th><th>İşlem</th></tr>` + rows.join("");
  showScreen("transfers-screen");
}

function openNego(tid, pid) {
  const ft = getTeam(tid), p = ft.players.find(x => x.id === pid);
  activeNego = { ft, p, minFee: Number((p.price * 0.95).toFixed(1)), minWage: Number((0.4 + p.price * 0.08).toFixed(1)), attempts: 0 };
  document.getElementById("nego-player-info").textContent = `${p.name} (${ft.name}) | Değer: €${p.price}M`;
  document.getElementById("nego-offer-input").value = p.price;
  document.getElementById("nego-wage-input").value = activeNego.minWage;
  document.getElementById("nego-status").textContent = "Teklifinizi verin.";
  document.getElementById("nego-modal").style.display = "flex";
}

function closeNegoModal() { document.getElementById("nego-modal").style.display = "none"; }

function submitNegotiationOffer() {
  const ut = getUserTeam();
  const off = Number(document.getElementById("nego-offer-input").value);
  const wage = Number(document.getElementById("nego-wage-input").value);
  if (off > ut.budget) return document.getElementById("nego-status").textContent = "Yetersiz bütçe!";
  activeNego.attempts++;
  if (off >= activeNego.minFee && wage >= activeNego.minWage) {
    ut.budget -= off;
    activeNego.ft.players = activeNego.ft.players.filter(x => x.id !== activeNego.p.id);
    activeNego.p.role = "sub";
    ut.players.push(activeNego.p);
    addNews(`KAP: ${activeNego.p.name}, ${ut.name}'da!`, `€${off}M bonservisle anlaşıldı.`, "İMZA");
    addSocial(`@${ut.short.toLowerCase()}haber`, `🚨 ${activeNego.p.name} resmen ${ut.name}'da! Ligin içinden geçeriz!`);
    closeNegoModal();
    openTransfers();
    return;
  }
  if (activeNego.attempts >= 3) {
    alert("Kulüp pazarlıktan çekildi!");
    closeNegoModal();
    return;
  }
  document.getElementById("nego-status").textContent = `Teklif düşük! Bonservis en az €${activeNego.minFee}M, maaş €${activeNego.minWage}M.`;
}

function openNews() {
  if (!state.news.length) generateInitialMedia();
  document.getElementById("news-feed").innerHTML = state.news.map(n =>
    `<div class="news-card"><div class="news-meta">Hafta ${n.week} | ${n.tag}</div><div class="news-headline">${n.headline}</div><div>${n.body}</div></div>`
  ).join("");
  showScreen("news-screen");
}

function openSocial() {
  if (!state.social.length) generateInitialMedia();
  document.getElementById("social-feed").innerHTML = state.social.map(s =>
    `<div class="tweet-card"><div class="tweet-header"><span class="tweet-user">${s.handle}</span><span>Hafta ${s.week}</span></div><div class="tweet-text">${s.text}</div><div class="tweet-actions">❤️ ${s.likes} 🔁 ${s.rts}</div></div>`
  ).join("");
  showScreen("social-screen");
}

function showInfoModal(t) {
  document.getElementById("modal-title").textContent = t === "about" ? "Hakkında" : "Yardım";
  document.getElementById("modal-body").innerHTML = t === "about"
    ? "<b>COACH Süper Lig</b> — %100 Türkçe 5 dosyalık modüler sürüm."
    : "1. Yeni Oyun ile takım seç.<br>2. Takım ekranından taktik ayarla.<br>3. Gazete ve Sosyal Medya ile gündemi takip et.";
  document.getElementById("info-modal").style.display = "flex";
}

function saveGameToLocal(n) {
  localStorage.setItem("coach_tr_sav", JSON.stringify(state));
  if (n) alert("Kaydedildi!");
}

function loadGameFromLocal() {
  const r = localStorage.getItem("coach_tr_sav");
  if (!r) return alert("Kayıt yok!");
  state = JSON.parse(r);
  updateHub();
  showScreen("hub-screen");
}
