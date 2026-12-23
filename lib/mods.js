import fs from "node:fs";
import path from "node:path";
import local from "@/data/local-mods.json";

const USER = "BadutZY";
export const clean = (s = "") => s.replace(/\p{Extended_Pictographic}|\uFE0F/gu, "").replace(/\s*[-\u2013\u2014]+\s*/g, " ").trim();
export const cap = (s) => s === "neoforge" ? "NeoForge" : s[0].toUpperCase() + s.slice(1);
export const LOADERS = { 1: "Forge", 4: "Fabric", 5: "Quilt", 6: "NeoForge" };
export const newest = (v) => [...new Set(v)].sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));

export async function get(url, headers) {
  const res = await fetch(url, { headers, next: { revalidate: 900 }, signal: AbortSignal.timeout(10000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

async function modrinth() {
  const list = await get(`https://api.modrinth.com/v2/user/${USER}/projects`, { "User-Agent": `${USER}/mod-vault` });
  return list.filter((p) => p.project_type === "mod").map((p) => ({
    slug: p.slug, name: clean(p.title), summary: clean(p.description), image: p.icon_url,
    downloads: p.downloads, follows: p.followers, mrId: p.slug,
    tags: (p.categories ?? []).map(cap), env: p.server_side === "required" ? "Client and server" : "Client side", updated: p.updated, versions: newest(p.game_versions ?? []),
    loaders: (p.loaders ?? []).map(cap), links: { Modrinth: `https://modrinth.com/mod/${p.slug}` },
  }));
}

// CurseForge has no lookup by username, so find the author ID through known slugs first.
async function curseforge(slugs) {
  const key = process.env.CURSEFORGE_API_KEY;
  if (!key) throw new Error("CURSEFORGE_API_KEY is empty");
  const search = async (q) =>
    (await get(`https://api.curseforge.com/v1/mods/search?gameId=432&classId=6&pageSize=50&${q}`, { "x-api-key": key, Accept: "application/json" })).data;
  const mine = (a) => a.name.toLowerCase() === USER.toLowerCase();
  let id = process.env.CURSEFORGE_AUTHOR_ID;
  let found = [];
  if (!id) {
    for (const q of [`searchFilter=${USER}`, ...slugs.map((s) => `slug=${encodeURIComponent(s)}`)]) {
      found = await search(q);
      id = found.flatMap((m) => m.authors).find(mine)?.id;
      if (id) break;
    }
  }
  if (!id) return [];
  return (await search(`authorId=${id}&sortField=3&sortOrder=desc`)).map((m) => ({
    slug: m.slug, name: clean(m.name), summary: clean(m.summary), image: m.logo?.thumbnailUrl,
    downloads: m.downloadCount, follows: m.thumbsUpCount, cfId: m.id, tags: m.categories.map((c) => c.name), updated: m.dateModified,
    versions: newest(m.latestFilesIndexes.map((f) => f.gameVersion)),
    loaders: [...new Set(m.latestFilesIndexes.map((f) => LOADERS[f.modLoader]).filter(Boolean))],
    links: { CurseForge: m.links.websiteUrl },
  }));
}

// A local mod can ship several jars. Each entry in "files" is one version; empty fields follow the mod.
// The old single "file" field still works.
function localMod(m) {
  const builds = (m.files ?? [{ file: m.file, version: m.version }])
    // A jar that is not in /public yet is skipped, so there are no broken download buttons
    .filter((f) => f.file && fs.existsSync(path.join(process.cwd(), "public", f.file)))
    .map((f) => ({
      file: f.file,
      name: f.version || path.posix.basename(f.file, ".jar"),
      type: ["beta", "alpha"].includes(f.type) ? f.type : "release",
      game: f.game ?? m.versions ?? [],
      loaders: f.loaders ?? m.loaders ?? [],
      date: f.date || m.updated || new Date().toISOString().slice(0, 10),
    }))
    .sort((a, b) => b.date.localeCompare(a.date) || b.name.localeCompare(a.name, undefined, { numeric: true }));
  return {
    ...m, builds, slug: "local-" + m.id, downloads: null, sources: ["Local"],
    // The mod card and filters cover what every jar supports
    versions: newest([...(m.versions ?? []), ...builds.flatMap((b) => b.game)]),
    loaders: [...new Set([...(m.loaders ?? []), ...builds.flatMap((b) => b.loaders)])],
    updated: [m.updated, ...builds.map((b) => b.date)].filter(Boolean).sort().at(-1),
    links: Object.fromEntries(builds.map((b) => [builds.length > 1 ? `Download ${b.name} (${b.game.join(", ")})` : "Download file", b.file])),
  };
}

export async function getMods() {
  const errors = [];
  const safe = (name, p) => p.catch((e) => (console.error(e), errors.push(name), []));
  const mr = await safe("Modrinth", modrinth());
  const cf = await safe("CurseForge", curseforge(mr.map((m) => m.slug)));
  const all = new Map(mr.map((m) => [m.slug, { ...m, sources: ["Modrinth"] }]));
  for (const m of cf) {
    // Same slug, or same name when the slugs differ, so Modrinth stays the primary source
    const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
    const a = all.get(m.slug) ?? [...all.values()].find((x) => norm(x.name) === norm(m.name));
    if (!a) all.set(m.slug, { ...m, sources: ["CurseForge"] });
    else Object.assign(a, {
      downloads: a.downloads + m.downloads, cfId: m.cfId, links: { ...a.links, ...m.links }, sources: ["Modrinth", "CurseForge"],
      versions: newest([...a.versions, ...m.versions]), loaders: [...new Set([...a.loaders, ...m.loaders])],
    });
  }
  const mine = local.map(localMod);
  return { mods: [...all.values(), ...mine], errors };
}