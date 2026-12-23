"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Icon, Chips, num, ago, DOWN } from "./ui";
import Filter from "./Filter";
import Logo from "./logos";
import Lightbox from "./Lightbox";
import { compact } from "@/lib/versions";

const STATUS = { release: "Release", beta: "Beta", alpha: "Alpha" };

export default function ModTabs({ detail }) {
  const [tab, setTab] = useState("Description");
  const [shot, setShot] = useState(null);
  const [f, setF] = useState({ q: "", channel: [], game: [], loader: [] });
  const all = detail.versions;
  const options = (key) => [...new Set(all.flatMap((v) => v[key]))].sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
  const rows = all.filter((v) => v.name.toLowerCase().includes(f.q.toLowerCase()) && (!f.channel.length || f.channel.includes(v.type)) && (!f.game.length || v.game.some((g) => f.game.includes(g))) && (!f.loader.length || v.loaders.some((l) => f.loader.includes(l))));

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
              <div className="filters">
                <input placeholder={`Search ${all.length} versions`} aria-label="Search versions" value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} />
                {[
                  ["channel", "Channel", Object.entries(STATUS).map(([value, text]) => ({ value, text }))],
                  ["game", "Game version", options("game").map((o) => ({ value: o, text: o }))],
                  ["loader", "Platform", options("loaders").map((o) => ({ value: o, text: o }))],
                ].map(([key, label, list]) => (
                  <Filter key={key} label={label} options={list} selected={f[key]} onChange={(value) => setF((old) => ({ ...old, [key]: value }))} />
                ))}
              </div>
              <div className="box scroll">
                <table>
                  <thead><tr>{["Version", "Game version", "Platform", "Published", "Downloads", "File"].map((h) => <th key={h}>{h}</th>)}</tr></thead>
                  <tbody>
                    {rows.map((v) => (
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
                {!rows.length && <p>No matching versions.</p>}
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
      <Lightbox images={detail.gallery} index={shot} onChange={setShot} />
    </section>
  );
}