import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import sanitize from "sanitize-html";
import { get, clean, cap, newest, LOADERS } from "./mods";

// Descriptions are untrusted HTML: keep the layout tags Modrinth allows, drop scripts and handlers.
const css = [/^[#\w\s.,%()+]+$/];
// A fixed height next to a width stretches images once a narrow screen shrinks the width, so keep only the width.
function fitImage(a, base) {
  const out = { ...a, ...(base && a.src && !/^(https?:|\/)/.test(a.src) && { src: base + a.src }) };
  if (out.width || /(^|;)\s*(max-)?width\s*:/i.test(out.style ?? "")) {
    delete out.height;
    if (out.style) out.style = out.style.replace(/(^|;)\s*height\s*:[^;]*/gi, "$1");
  } else if (parseInt(out.height) > 120) {
    // Height only: treat it as a ceiling, so a narrow screen leaves no empty space
    out.style = `${out.style ? out.style + ";" : ""}max-height:${parseInt(out.height)}px`;
    delete out.height;
  }
  return out;
}
// Some descriptions contain an escaped <center> tag that would otherwise show up as text
const dropStrayCenter = (html) => html.replace(/<p>\s*(&lt;\/?center&gt;\s*)+<\/p>/gi, "");
const safeHtml = (html, base) => dropStrayCenter(sanitize(html.replace(/(?![©®™])\p{Extended_Pictographic}|\uFE0F/gu, ""), {
  allowedTags: [...sanitize.defaults.allowedTags, "img", "h1", "h2", "center", "iframe", "details", "summary", "del", "ins", "picture", "source", "video", "font"],
  allowedAttributes: {
    "*": ["align", "style", "title", "id"], a: ["href", "rel", "target", "name"], img: ["src", "alt", "width", "height"],
    iframe: ["src", "width", "height", "allowfullscreen"], details: ["open"], source: ["src", "srcset", "type", "media"],
    video: ["src", "controls", "loop", "muted", "poster", "width"], font: ["color", "size"], td: ["colspan", "rowspan", "width"], th: ["colspan", "rowspan", "width"],
  },
  allowedStyles: { "*": Object.fromEntries(["color", "background-color", "text-align", "width", "height", "max-width", "max-height", "font-size", "font-weight", "font-style", "text-decoration", "margin", "padding", "float", "display", "vertical-align", "border-radius"].map((k) => [k, css])) },
  allowedIframeHostnames: ["www.youtube.com", "www.youtube-nocookie.com", "discord.com"],
  transformTags: {
    a: (tagName, a) => ({ tagName, attribs: { ...a, ...(a.href && !a.href.startsWith("#") && { href: a.href.startsWith("/linkout") ? "https://www.curseforge.com" + a.href : a.href, target: "_blank", rel: "noreferrer noopener" }) } }),
    // Lets a local .md use ![](gambar.png) for files next to it in public/mods
    img: (tagName, a) => ({ tagName, attribs: fitImage(a, base) }),
  },
}));

// Local mods: the description is read from public/mods/deskripsi/<id>.md.
// "description" in local-mods.json may also point to another .md file.
function localText(mod) {
  const file = mod.description?.endsWith(".md") ? mod.description : `/mods/deskripsi/${mod.id}.md`;
  try {
    return { text: fs.readFileSync(path.join(process.cwd(), "public", file), "utf8"), base: path.posix.dirname(file) + "/" };
  } catch {
    return { text: mod.description || mod.summary, base: "/mods/deskripsi/" };
  }
}

// Local gallery: every image in public/mods/gallery/<id>/ is shown, sorted by file name.
// "01-menu-block.png" gets the title "Menu block".
function localGallery(id) {
  const dir = `/mods/gallery/${id}`;
  try {
    return fs.readdirSync(path.join(process.cwd(), "public", dir))
      .filter((f) => /\.(png|jpe?g|webp|gif|avif)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((f) => {
        const name = f.replace(/\.[^.]+$/, "").replace(/^\d+[-_. ]*/, "").replace(/[-_]+/g, " ").trim();
        return { url: `${dir}/${encodeURIComponent(f)}`, title: name && cap(name) };
      });
  } catch {
    return []; // No folder yet
  }
}

async function modrinth(id) {
  const api = `https://api.modrinth.com/v2/project/${id}`, h = { "User-Agent": "BadutZY/mod-vault" };
  const [p, list] = await Promise.all([get(api, h), get(`${api}/version?include_changelog=false`, h)]);
  return {
    env: p.server_side === "required" ? ["Client and server"] : p.server_side === "optional" ? ["Client side", "Client and server"] : ["Client side"],
    body: marked.parse(p.body || ""),
    gallery: [...p.gallery].sort((a, b) => a.ordering - b.ordering).map((g) => ({ url: g.url, title: g.title, date: g.created })),
    links: [["Report issues", p.issues_url], ["View source", p.source_url], ...(p.donation_urls ?? []).map((d) => [`Donate on ${d.platform}`, d.url])].filter((l) => l[1]?.startsWith("http")),
    versions: list.map((v) => {
      const file = v.files.find((f) => f.primary) ?? v.files[0];
      return { id: v.id, name: v.version_number, type: v.version_type, game: v.game_versions, loaders: v.loaders.map(cap), date: v.date_published, downloads: v.downloads, url: file?.url, source: "Modrinth" };
    }),
  };
}

async function curseforge(id, site) {
  const api = `https://api.curseforge.com/v1/mods/${id}`, h = { "x-api-key": process.env.CURSEFORGE_API_KEY, Accept: "application/json" };
  const [mod, desc] = await Promise.all([get(api, h), get(`${api}/description`, h)]);
  const files = [];
  for (let index = 0; ; index += 50) {
    const page = await get(`${api}/files?pageSize=50&index=${index}`, h);
    files.push(...page.data);
    if (!page.data.length || files.length >= page.pagination.totalCount) break;
  }
  const loaderNames = Object.values(LOADERS);
  return {
    body: desc.data,
    gallery: mod.data.screenshots.map((s) => ({ url: s.url, title: s.title })),
    links: [["Report issues", mod.data.links.issuesUrl], ["View source", mod.data.links.sourceUrl]].filter((l) => l[1]?.startsWith("http")),
    versions: files.map((f) => ({
      id: f.id, name: f.displayName, type: ["", "release", "beta", "alpha"][f.releaseType],
      game: f.gameVersions.filter((g) => /^\d/.test(g)), loaders: f.gameVersions.filter((g) => loaderNames.includes(g)),
      date: f.fileDate, downloads: f.downloadCount, url: f.downloadUrl || `${site}/files/${f.id}`, source: "CurseForge",
    })),
  };
}

export async function getDetail(mod) {
  if (mod.sources.includes("Local")) {
    const { text, base } = localText(mod);
    return { errors: [], links: [], body: safeHtml(marked.parse(text), base), gallery: mod.gallery ?? localGallery(mod.id),
      versions: mod.builds.map((b) => ({ id: b.file, name: b.name, type: b.type, game: b.game, loaders: b.loaders, date: b.date, url: b.file, source: "Local" })) };
  }
  const errors = [];
  const safe = (name, p) => p.catch((e) => (console.error(e), errors.push(name), null));
  const [tags, user, mr, cf] = await Promise.all([
    get("https://api.modrinth.com/v2/tag/game_version", { "User-Agent": "BadutZY/mod-vault" }).catch(() => []),
    get("https://api.modrinth.com/v2/user/BadutZY", { "User-Agent": "BadutZY/mod-vault" }).catch(() => null),
    mod.mrId ? safe("Modrinth", modrinth(mod.mrId)) : null,
    mod.cfId ? safe("CurseForge", curseforge(mod.cfId, mod.links.CurseForge)) : null,
  ]);
  return {
    errors,
    avatar: user?.avatar_url,
    releases: tags.filter((t) => t.version_type === "release").map((t) => t.version).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })),
    env: mr?.env,
    body: safeHtml(mr?.body || cf?.body || clean(mod.summary)),
    gallery: mr?.gallery.length ? mr.gallery : cf?.gallery ?? [],
    links: mr?.links.length ? mr.links : cf?.links ?? [],
    versions: [...(mr?.versions ?? []), ...(cf?.versions ?? [])].sort((a, b) => b.date.localeCompare(a.date)),
    game: newest([...(mr?.versions ?? []), ...(cf?.versions ?? [])].flatMap((v) => v.game)),
  };
}