// releases: every Minecraft release, oldest first. A range is returned as "from|to".
export function compact(versions, releases = []) {
  const has = new Set(versions);
  const groups = new Map();
  for (const v of releases) {
    const key = v.split(".").slice(0, 2).join(".");
    groups.set(key, [...(groups.get(key) ?? []), v]);
  }
  const out = [];
  for (const [key, all] of groups) {
    if (all.length > 1 && all.every((v) => has.has(v))) { out.push(`${key}.x`); continue; }
    let run = [];
    for (const v of [...all, null]) {
      if (has.has(v)) run.push(v);
      else if (run.length) { out.push(run.length > 1 ? `${run[0]}|${run.at(-1)}` : run[0]); run = []; }
    }
  }
  return out.length ? out.reverse() : versions; // snapshots only, or the release list failed to load
}
