"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pixel, toast } from "./Minecraft";
import Logo from "./logos";
import Reveal, { SplitText } from "./Reveal";
import { MineBlock, Tilt, CountUp } from "./Blocks";
import { LOADER_ICONS } from "./loaders";
import { Icon, Art, Chips, num, ago, DOWN, HEART, CLOCK, SEARCH } from "./ui";

const SLOTS = ["All", "Fabric", "Forge", "NeoForge", "Quilt"];

const chips = (m) => {
  const all = [...new Set([...m.loaders, ...(m.tags ?? [])])];
  return all.length > 4 ? [...all.slice(0, 3), `+${all.length - 3}`] : all;
};

const reveal = { duration: 1.1, ease: [0.16, 1, 0.3, 1] };
const memo = { q: "", src: "All", loader: "All" };
const spring = { type: "spring", stiffness: 170, damping: 24 };

export default function Vault({ mods, errors }) {
  const [q, setQ] = useState(memo.q);
  const [src, setSrc] = useState(memo.src);
  const [loader, setLoader] = useState(memo.loader);
  useEffect(() => { Object.assign(memo, { q, src, loader }); }, [q, src, loader]);
  const router = useRouter();
  const shown = mods.filter((m) => (src === "All" || m.sources.includes(src)) && (loader === "All" || m.loaders.includes(loader)) && m.name.toLowerCase().includes(q.toLowerCase()));
  const total = mods.reduce((s, m) => s + (m.downloads || 0), 0);

  const pick = (name) => { setLoader(name); toast("Hotbar equipped", name === "All" ? "Showing every loader" : `Showing ${name} mods`); };
  const loot = () => {
    const m = mods[Math.floor(Math.random() * mods.length)];
    if (!m) return;
    toast("Loot found", m.name);
    router.push(`/mod/${m.slug}`);
  };

  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <header className="hero">
        <span className="splash" aria-hidden="true">Now with more blocks!</span>
        <div>
          <h1><span>Mod</span><span>Vault</span></h1>
          <p className="bubble">Every Minecraft mod made by BadutZY, collected in one vault.</p>
          <dl>
            <div><dt>Mod</dt><dd><CountUp value={mods.length} /></dd></div>
            <div><dt>Downloads</dt><dd><CountUp value={total} /></dd></div>
          </dl>
          <div className="hero-actions">
            <button className="btn solid" onClick={loot} disabled={!mods.length}><Pixel name="chest" size={26} />Open a random mod</button>
          </div>
        </div>
        <MineBlock />
      </header>

      <div className="tape-wrap"><div className="tape" aria-hidden="true"><div>{Array(4).fill(["Forge", "Fabric", "NeoForge", "Quilt"]).flat().concat(Array(4).fill(["Forge", "Fabric", "NeoForge", "Quilt"]).flat()).map((t, i) => <span key={i}>{t}</span>)}</div></div></div>

      <main id="vault">
        <div className="sec-head">
          <Reveal variant="fade"><p>Choose your loader</p></Reveal>
          <h2><SplitText text="The vault" /></h2>
        </div>
        <Reveal variant="scale">
        <div className="hotbar" role="group" aria-label="Filter by loader">
          {SLOTS.map((name) => (
            <motion.button key={name} className="slot" aria-pressed={loader === name} onClick={() => pick(name)} whileTap={{ scale: 0.85 }}>
              {name === "All" ? <Pixel name="block" size={40} /> : LOADER_ICONS[name]}<b>{name}</b>
            </motion.button>
          ))}
        </div>
        </Reveal>
        <Reveal delay={80}>
        <div className="bar">
          <label className="search"><Icon d={SEARCH} /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search mod name" aria-label="Search mod name" /></label>
          <div className="tabs">
            {["All", "Modrinth", "CurseForge", "Local"].map((s) => (
              <button key={s} onClick={() => setSrc(s)} aria-pressed={src === s}>
                {src === s && <motion.i layoutId="tab" />}<span><Logo name={s} />{s === "Local" ? "Unreleased" : s}</span>
              </button>
            ))}
          </div>
        </div>
        </Reveal>
        {errors.length > 0 && <p className="warn">Failed to load {errors.join(" and ")}. Check your connection or API key, then reload.</p>}

        <ul className="list">
          <AnimatePresence mode="popLayout">
            {shown.map((m) => (
              <motion.li key={m.slug} layout initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} exit={{ opacity: 0, scale: 0.94 }} transition={reveal}>
                <Tilt><Link href={`/mod/${m.slug}`} className="row">
                  <Art m={m} />
                  <div className="row-body">
                    <h2>{m.name} {m.sources.map((s) => <Logo key={s} name={s} size={19} />)}</h2>
                    <p className="summary">{m.summary}</p>
                    <Chips items={chips(m)} />
                  </div>
                  <div className="stat">
                    {m.downloads != null && <span><Icon d={DOWN} />{num(m.downloads)}</span>}
                    {m.follows != null && <span><Icon d={HEART} />{num(m.follows)}</span>}
                    <span suppressHydrationWarning><Icon d={CLOCK} />{ago(m.updated)}</span>
                    <span className="go" aria-hidden="true"><Icon d="M4 12h15M13 6l6 6-6 6" size={16} /></span>
                  </div>
                </Link></Tilt>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {!shown.length && <p className="warn">No matching mods. Try another search or choose All in both filters.</p>}
      </main>
    </MotionConfig>
  );
}