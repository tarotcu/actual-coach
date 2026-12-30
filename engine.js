function isBigClub(id) {
  return BIG_FOUR.includes(id);
}

function buildFixtures(teams) {
  const ids = teams.map(t => t.id);
  const n = ids.length;
  const half = [];
  const rounds = [];

  for (let r = 0; r < n - 1; r++) {
    const m = [];
    for (let i = 0; i < n / 2; i++) {
      m.push(r % 2 === 0
        ? { home: ids[i], away: ids[n - 1 - i], played: false }
        : { home: ids[n - 1 - i], away: ids[i], played: false }
      );
    }
    half.push(m);
    const f = ids[0];
    const rest = ids.slice(1);
    rest.unshift(rest.pop());
    ids.splice(0, ids.length, f, ...rest);
  }

  half.forEach(m => rounds.push(m));
  half.forEach(m => rounds.push(m.map(x => ({ home: x.away, away: x.home, played: false }))));
  return rounds;
}

function tacticBonus(tac) {
  if (!tac) return 0;
  let b = 0;
  if (tac.strategy >= 6 && tac.strategy <= 8) b += 0.04;
  if (tac.strategy >= 9) b -= 0.03;
  if (tac.strategy <= 2) b -= 0.04;
  if (tac.intensity >= 7) b += 0.04;
  if (tac.intensity <= 3) b -= 0.04;
  if (tac.aggression >= 8) b -= 0.02;
  return b;
}

function winProb(h, a, uid, tac) {
  const hb = isBigClub(h.id);
  const ab = isBigClub(a.id);
  let p = 0.45;
  if (hb && !ab) p = 0.80;
  else if (!hb && ab) p = 0.30;
  else if (hb && ab) p = 0.48;
  else p = Math.min(0.65, Math.max(0.30, 0.45 + (h.strength - a.strength) * 0.015));

  if (h.id === uid) p += tacticBonus(tac);
  else if (a.id === uid) p -= tacticBonus(tac);
  return Math.min(0.92, Math.max(0.08, p));
}

function sortStandings(teams) {
  return [...teams].sort((a, b) => b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga) || b.gf - a.gf);
}

function applyResult(h, a, hs, as) {
  h.played++; a.played++;
  h.gf += hs; h.ga += as;
  a.gf += as; a.ga += hs;
  if (hs > as) { h.w++; h.pts += 3; a.l++; }
  else if (as > hs) { a.w++; a.pts += 3; h.l++; }
  else { h.d++; a.d++; h.pts++; a.pts++; }
}
