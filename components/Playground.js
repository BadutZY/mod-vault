"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Pixel, toast } from "./Minecraft";

const MATS = [["plank", "Plank"], ["stick", "Stick"], ["gem", "Gem"], ["string", "Thread"]];
// 9 cells, "." = empty, one letter per material
const CODE = { plank: "p", stick: "s", gem: "g", string: "t" };
const RECIPES = [
  { name: "Pickaxe", out: "pickaxe", grid: "ggg.s..s." },
  { name: "Sword", out: "sword", grid: ".g..g..s." },
  { name: "Chest", out: "chest", grid: "ppppgpppp" },
  { name: "Block", out: "block", grid: "pp.pp...." },
  { name: "Potion", out: "potion", grid: ".t..g...." },
];
const EMPTY = Array(9).fill(null);

function Crafting() {
  const [hand, setHand] = useState("gem");
  const [grid, setGrid] = useState(EMPTY);
  const [done, setDone] = useState([]);
  const key = grid.map((m) => (m ? CODE[m] : ".")).join("");
  const result = RECIPES.find((r) => r.grid === key);

  const put = (i) => setGrid((g) => g.map((m, n) => (n === i ? (m === hand ? null : hand) : m)));
  const fill = (r) => setGrid([...r.grid].map((c) => Object.keys(CODE).find((k) => CODE[k] === c) ?? null));
  const take = () => {
    if (!result) return;
    setDone((d) => [...new Set([...d, result.name])]);
    setGrid(EMPTY);
    toast("Item crafted", result.name);
  };

  return (
    <div className="tile craft">
      <h3>Crafting table</h3>
      <p>Pick a material, tap the slots, then collect the result. Stuck? Tap a recipe.</p>
      <div className="inv" role="group" aria-label="Materials">
        {MATS.map(([id, label]) => (
          <button key={id} aria-pressed={hand === id} onClick={() => setHand(id)}><Pixel name={id} />{label}</button>
        ))}
      </div>
      <div className="bench">
        <div className="grid3">
          {grid.map((m, i) => (
            <button key={i} className="cell" onClick={() => put(i)} aria-label={`Slot ${i + 1}: ${m ?? "empty"}`}>
              {m && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}><Pixel name={m} size={36} /></motion.span>}
            </button>
          ))}
        </div>
        <span className="arrow" aria-hidden="true">&gt;</span>
        <button className={`cell output ${result ? "ready" : ""}`} onClick={take} disabled={!result} aria-label={result ? `Collect ${result.name}` : "No result yet"}>
          <AnimatePresence mode="popLayout">
            {result && <motion.span key={result.out} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}><Pixel name={result.out} size={52} /></motion.span>}
          </AnimatePresence>
        </button>
      </div>
      <div className="recipes">
        {RECIPES.map((r) => (
          <button key={r.name} className={done.includes(r.name) ? "done" : ""} onClick={() => fill(r)}>{r.name}</button>
        ))}
      </div>
      <p className="pixel">Crafted {done.length} / {RECIPES.length}</p>
    </div>
  );
}

function Tnt() {
  const [state, setState] = useState("idle");
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const light = () => {
    if (state !== "idle") return;
    setState("lit");
    timer.current = setTimeout(() => {
      setState("boom");
      document.querySelector(".play")?.classList.add("shake");
      toast("Kaboom", "The TNT went off");
      timer.current = setTimeout(() => { setState("idle"); document.querySelector(".play")?.classList.remove("shake"); }, 1400);
    }, 1600);
  };
  return (
    <div className="tile">
      <h3>TNT</h3>
      <div className="well">
        {state === "boom" ? (
          <div className="boom" aria-hidden="true">
            {Array.from({ length: 24 }, (_, i) => <i key={i} style={{ "--x": `${Math.cos(i * 0.52) * (50 + (i % 4) * 18)}px`, "--y": `${Math.sin(i * 0.52) * (40 + (i % 3) * 16)}px` }} />)}
          </div>
        ) : (
          <button className={`tnt ${state}`} onClick={light} aria-label="Light the TNT"><b>TNT</b></button>
        )}
      </div>
      <button className="btn" onClick={light} disabled={state !== "idle"}>{state === "idle" ? "Light the fuse" : state === "lit" ? "Take cover!" : "Rebuilding"}</button>
    </div>
  );
}

// A short original chiptune loop, synthesised in the browser (no audio files)
const TUNE = [392, 523, 659, 587, 523, 440, 494, 0, 349, 440, 523, 659, 587, 494, 392, 0];

function Jukebox() {
  const [on, setOn] = useState(false);
  const audio = useRef(null);
  const stop = () => {
    if (!audio.current) return;
    clearInterval(audio.current.timer);
    audio.current.ctx.close();
    audio.current = null;
  };
  useEffect(() => stop, []);
  const toggle = () => {
    if (on) { stop(); return setOn(false); }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return toast("Jukebox", "This browser cannot play sound");
    const ctx = new Ctx();
    let step = 0;
    const note = () => {
      const f = TUNE[step++ % TUNE.length];
      if (!f) return;
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = "square"; o.frequency.value = f;
      g.gain.setValueAtTime(0.04, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      o.connect(g).connect(ctx.destination);
      o.start(t); o.stop(t + 0.24);
    };
    note();
    audio.current = { ctx, timer: setInterval(note, 230) };
    setOn(true);
    toast("Now playing", "Vault theme, 8 bit");
  };
  return (
    <div className="tile">
      <h3>Jukebox</h3>
      <div className={`well ${on ? "playing" : ""}`}>
        <div className="juke"><div className="disc" /></div>
        <div className="eq" aria-hidden="true">{Array.from({ length: 7 }, (_, i) => <i key={i} />)}</div>
      </div>
      <button className="btn" onClick={toggle} aria-pressed={on}>{on ? "Stop the disc" : "Play the disc"}</button>
    </div>
  );
}

function Lamp() {
  const [on, setOn] = useState(false);
  return (
    <div className="tile">
      <h3>Redstone lamp</h3>
      <div className="well">
        <div className="lamp-stack">
          <div className={`lamp ${on ? "on" : ""}`} />
          <button className="lever" onClick={() => setOn(!on)} aria-pressed={on} aria-label="Lever"><i /></button>
        </div>
      </div>
      <button className="btn" onClick={() => setOn(!on)}>{on ? "Power off" : "Pull the lever"}</button>
    </div>
  );
}

export default function Playground() {
  return (
    <section className="play" id="playground">
      <div className="wrap">
        <div className="sec-head"><p>Take a break</p><h2>Block playground</h2></div>
        <div className="play-grid">
          <Crafting />
          <Tnt />
          <Jukebox />
          <Lamp />
        </div>
      </div>
    </section>
  );
}
