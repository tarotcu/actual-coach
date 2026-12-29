// Fikstür, Maç Simülasyonu ve Lig Mantığı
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
  if (tactics) {
    base += (tactics.intensity - 5) * 0.6;
  }
  return base;
}

function simulateQuickMatch(homeTeam, awayTeam) {
  const hp = getTeamPower(homeTeam) + 3.5; // Ev sahibi avantajı
  const ap = getTeamPower(awayTeam);
  const diff = hp - ap;
  const hExp = Math.max(0.25, 1.35 + diff * 0.06);
  const aExp = Math.max(0.2, 1.05 - diff * 0.05);

  const hScore = poissonGoals(hExp);
  const aScore = poissonGoals(aExp);

  assignRandomScorers(homeTeam, hScore);
  assignRandomScorers(awayTeam, aScore);

  return { hScore, aScore };
}

function poissonGoals(lambda) {
  let g = 0;
  for (let i = 0; i < 6; i++) {
    if (Math.random() < lambda / 6) g++;
  }
  return g;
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
