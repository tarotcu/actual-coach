// Fikstür, Büyük/Anadolu Takım Olasılık Motoru ve Lig Mantığı
const BIG_FOUR = ["gs", "fb", "bjk", "ts"];

function isBigClub(teamId) {
  return BIG_FOUR.includes(teamId);
}

function buildRoundRobinFixtures(teams) {
  const ids = teams.map(t => t.id);
  const n = ids.length;
  const rounds = [];
  const half = [];

  for (let r = 0; r < n - 1; r++) {
    const matches = [];
    for (let i = 0; i < n / 2; i++) {
      const home = ids[i];
      const away = ids[n - 1 - i];
      matches.push(r % 2 === 0 ? { home, away, played: false, hScore: 0, aScore: 0 } : { home: away, away: home, played: false, hScore: 0, aScore: 0 });
    }
    half.push(matches);
    const fixed = ids[0];
    const rest = ids.slice(1);
    rest.unshift(rest.pop());
    ids.splice(0, ids.length, fixed, ...rest);
  }

  half.forEach(m => rounds.push(m));
  half.forEach(m => rounds.push(m.map(x => ({ home: x.away, away: x.home, played: false, hScore: 0, aScore: 0 }))));
  return rounds;
}

// Taktik bonus/dezavantaj hesabı
function getTacticModifier(tactics) {
  if (!tactics) return { atkMod: 0, defMod: 0, winBonus: 0, cardRisk: 0 };
  const s = tactics.strategy;     // 1-10
  const a = tactics.aggression;   // 1-10
  const inten = tactics.intensity;// 1-10

  // Dengeli-hücum avantaj, aşırı uçlar risk getirir
  const atkMod = (s - 5) * 0.02 + (inten - 5) * 0.015;
  const defMod = (5 - s) * 0.018 + (a - 5) * 0.01;
  let winBonus = 0;

  if (s >= 6 && s <= 8) winBonus += 0.04;
  if (s >= 9) winBonus -= 0.03; // Çok açık verirse kontra yer
  if (s <= 2) winBonus -= 0.04; // Aşırı defansta gol bulamaz
  if (inten >= 7) winBonus += 0.04;
  if (inten <= 3) winBonus -= 0.04;
  if (a >= 8) winBonus -= 0.02; // Çok agresifse kart/penaltı riski

  return { atkMod, defMod, winBonus, cardRisk: (a - 5) * 0.004 };
}

// Büyük takım vs Anadolu takımı kazanma ihtimali (İç saha %80, Deplasman %70 + Taktik)
function calculateWinProbability(homeTeam, awayTeam, userTeamId, userTactics) {
  const hBig = isBigClub(homeTeam.id);
  const aBig = isBigClub(awayTeam.id);

  let homeWinProb = 0.45; // Varsayılan denk maç

  if (hBig && !aBig) {
    homeWinProb = 0.80; // Büyük takım iç sahada Anadolu'ya karşı %80
  } else if (!hBig && aBig) {
    homeWinProb = 0.30; // Büyük takım deplasmanda Anadolu'ya karşı %70 -> Ev sahibi %30
  } else if (hBig && aBig) {
    homeWinProb = 0.48; // Derbi
  } else {
    // Anadolu takımları arası güç farkı
    const diff = (homeTeam.strength || 72) - (awayTeam.strength || 72);
    homeWinProb = Math.min(0.68, Math.max(0.28, 0.45 + diff * 0.015));
  }

  // Kullanıcı taktiğini uygula
  if (homeTeam.id === userTeamId) {
    homeWinProb += getTacticModifier(userTactics).winBonus;
  } else if (awayTeam.id === userTeamId) {
    homeWinProb -= getTacticModifier(userTactics).winBonus;
  }

  return Math.min(0.92, Math.max(0.08, homeWinProb));
}

function getTeamPower(team, tactics) {
  const xi = team.players.filter(p => p.role === "xi" && p.injured === 0 && p.suspended === 0);
  if (xi.length === 0) return team.strength - 15;
  let atk = 0, def = 0, form = 0;
  xi.forEach(p => {
    atk += p.atk;
    def += p.def;
    form += p.form - p.fatigue * 0.4;
  });
  let base = ((atk + def) / (xi.length * 2)) + (form / xi.length - 70) * 0.2;
  if (isBigClub(team.id)) base += 10;
  if (tactics) {
    base += getTacticModifier(tactics).winBonus * 45;
  }
  return base;
}

function simulateQuickMatch(homeTeam, awayTeam) {
  const hWinProb = calculateWinProbability(homeTeam, awayTeam, null, null);
  const roll = Math.random();
  let hScore = 0, aScore = 0;

  if (roll < hWinProb) {
    hScore = 1 + Math.floor(Math.random() * 3);
    aScore = Math.floor(Math.random() * Math.min(2, hScore));
  } else if (roll < hWinProb + 0.14) {
    const drawG = Math.floor(Math.random() * 3);
    hScore = drawG; aScore = drawG;
  } else {
    aScore = 1 + Math.floor(Math.random() * 3);
    hScore = Math.floor(Math.random() * Math.min(2, aScore));
  }

  assignRandomScorers(homeTeam, hScore);
  assignRandomScorers(awayTeam, aScore);

  return { hScore, aScore };
}

function assignRandomScorers(team, count) {
  const pool = team.players.filter(p => p.role === "xi" && p.pos !== "GK");
  if (!pool.length) return;
  for (let i = 0; i < count; i++) {
    const fwds = pool.filter(p => p.pos === "FWD");
    const chosen = (fwds.length && Math.random() < 0.6)
      ? fwds[Math.floor(Math.random() * fwds.length)]
      : pool[Math.floor(Math.random() * pool.length)];
    chosen.goals += 1;
    chosen.form = Math.min(99, chosen.form + 2);
  }
}

function applyMatchTableResult(homeTeam, awayTeam, hScore, aScore) {
  homeTeam.played++; awayTeam.played++;
  homeTeam.gf += hScore; homeTeam.ga += aScore;
  awayTeam.gf += aScore; awayTeam.ga += hScore;
  if (hScore > aScore) {
    homeTeam.w++; homeTeam.pts += 3; awayTeam.l++;
  } else if (aScore > hScore) {
    awayTeam.w++; awayTeam.pts += 3; homeTeam.l++;
  } else {
    homeTeam.d++; awayTeam.d++; homeTeam.pts += 1; awayTeam.pts += 1;
  }
}

function sortStandings(teams) {
  return [...teams].sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    const gdA = a.gf - a.ga, gdB = b.gf - b.ga;
    if (gdB !== gdA) return gdB - gdA;
    return b.gf - a.gf;
  });
}

function recoverWeekPlayers(teams) {
  teams.forEach(t => {
    t.players.forEach(p => {
      if (p.injured > 0) p.injured--;
      if (p.suspended > 0) p.suspended--;
      if (p.role === "xi") {
        p.fatigue = Math.min(60, p.fatigue + 6);
      } else {
        p.fatigue = Math.max(0, p.fatigue - 10);
      }
    });
  });
}
