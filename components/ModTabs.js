"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Icon, Chips, num, ago, DOWN } from "./ui";
import Filter from "./Filter";
import Logo from "./logos";
import Lightbox from "./Lightbox";
import { compact } from "@/lib/versions";

const PER_PAGE = 10;
const EASE = [0.22, 1, 0.36, 1];
const slide = {
  enter: (dir) => ({ opacity: 0, x: dir * 32 }),
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } },
  exit: (dir) => ({ opacity: 0, x: dir * -32, transition: { duration: 0.18, ease: "easeIn" } }),
};

function SmoothHeight({ children }) {
  const inner = useRef(null);
  const [height, setHeight] = useState("auto");
  const reduced = useReducedMotion();
  useEffect(() => {
    const ro = new ResizeObserver(() => setHeight(inner.current.offsetHeight));
    ro.observe(inner.current);
    return () => ro.disconnect();
  }, []);
  return (
    <motion.div initial={false} animate={{ height }} transition={{ duration: reduced ? 0 : 0.45, ease: EASE }} style={{ overflowY: "clip" }}>
      <div ref={inner} style={{ display: "flow-root" }}>{children}</div>
    </motion.div>
  );
}
const STATUS = { release: "Release", beta: "Beta", alpha: "Alpha" };

export default function ModTabs({ detail }) {
  const [tab, setTab] = useState("Description");
  const [shot, setShot] = useState(null);
  const [f, setF] = useState({ q: "", channel: [], game: [], loader: [] });
  const [page, setPage] = useState(0);
  const top = useRef(null);
  const [dir, setDir] = useState(1);
  const all = detail.versions;
  const options = (key) => [...new Set(all.flatMap((v) => v[key]))].sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
  const rows = all.filter((v) => v.name.toLowerCase().includes(f.q.toLowerCase()) && (!f.channel.length || f.channel.includes(v.type)) && (!f.game.length || v.game.some((g) => f.game.includes(g))) && (!f.loader.length || v.loaders.some((l) => f.loader.includes(l)))).sort((a, b) => String(b.date ?? "").localeCompare(String(a.date ?? "")));
  const pages = Math.max(1, Math.ceil(rows.length / PER_PAGE));
  const current = Math.min(page, pages - 1);
  const start = current * PER_PAGE;
  const filter = (key, value) => { setF((old) => ({ ...old, [key]: value })); setPage(0); };
  const go = (next) => {
    setDir(next > current ? 1 : -1);
    setPage(next);
    if (top.current?.getBoundingClientRect().top < 0) {
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      top.current.scrollIntoView({ behavior: still ? "auto" : "smooth" });
    }
  };

  return (
    <section>
      <div className="tabs">
        {["Description", "Gallery", "Versions"].map((t) => (
          <button key={t} onClick={() => setTab(t)} aria-pressed={tab === t}>{tab === t && <motion.i layoutId="detail-tab" />}<span>{t}</span></button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.22 }}>
          {tab === "Description" && <article className="box prose" dangerouslySetInnerHTML={{ __html: detail.body }} />}
          {tab === "Gallery" && (detail.gallery.length ? (
            <div className="shots">
              {detail.gallery.map((g, i) => (
                <button key={g.url} onClick={() => setShot(i)}>
                  <img src={g.url} alt={g.title || "Mod screenshot"} />
                  {g.title && <b>{g.title}</b>}
                </button>
              ))}
            </div>
          ) : <p className="warn">This mod has no gallery images yet.</p>)}
          {tab === "Versions" && (
            <>
              <div className="filters" ref={top}>
                <input placeholder={`Search ${all.length} versions`} aria-label="Search versions" value={f.q} onChange={(e) => filter("q", e.target.value)} />
                {[
                  ["channel", "Channel", Object.entries(STATUS).map(([value, text]) => ({ value, text }))],
                  ["game", "Game version", options("game").map((o) => ({ value: o, text: o }))],
                  ["loader", "Platform", options("loaders").map((o) => ({ value: o, text: o }))],
                ].map(([key, label, list]) => (
                  <Filter key={key} label={label} options={list} selected={f[key]} onChange={(value) => filter(key, value)} />
                ))}
              </div>
              <div className="box scroll">
                <SmoothHeight>
                <AnimatePresence mode="wait" initial={false} custom={dir}>
                <motion.div key={current} custom={dir} variants={slide} initial="enter" animate="show" exit="exit">
                <table>
                  <thead><tr>{["Version", "Game version", "Platform", "Published", "Downloads", "File"].map((h) => <th key={h}>{h}</th>)}</tr></thead>
                  <tbody>
                    {rows.slice(start, start + PER_PAGE).map((v) => (
                      <tr key={v.source + v.id}>
                        <td>
                          <div className={`ver ${v.type}`}>
                            <span className="badge" title={STATUS[v.type]} aria-hidden="true">{STATUS[v.type]?.[0]}</span>
                            <div><b>{v.name}</b><small><em>{STATUS[v.type]}</em>, <Logo name={v.source} size={14} /> {v.source}</small></div>
                          </div>
                        </td>
                        <td><Chips items={compact(v.game, detail.releases)} /></td>
                        <td><Chips items={v.loaders} /></td>
                        <td suppressHydrationWarning>{ago(v.date)}</td>
                        <td>{v.downloads != null && num(v.downloads)}</td>
                        <td>{v.url && <a href={v.url} aria-label={`Download ${v.name}`}><Icon d={DOWN} /></a>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                </motion.div>
                </AnimatePresence>
                {!rows.length && <p>No matching versions.</p>}
                </SmoothHeight>
              </div>
              {pages > 1 && (
                <nav className="pager" aria-label="Version pages">
                  <button className="btn" onClick={() => go(current - 1)} disabled={current === 0} aria-label="Newer versions"><Icon d="M20 12H5M11 6l-6 6 6 6" /></button>
                  <p aria-live="polite">{start + 1} to {Math.min(start + PER_PAGE, rows.length)} of {rows.length}</p>
                  <button className="btn" onClick={() => go(current + 1)} disabled={current === pages - 1} aria-label="Older versions"><Icon d="M4 12h15M13 6l6 6-6 6" /></button>
                </nav>
              )}
            </>
          )}
        </motion.div>
      </AnimatePresence>
      <Lightbox images={detail.gallery} index={shot} onChange={setShot} />
    </section>
  );
}