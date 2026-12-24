import Link from "next/link";
import Image from "next/image";
import { MAIN_URL } from "@/lib/site";
import ThemeToggle from "./ThemeToggle";
import { LOADER_ICONS } from "./loaders";
export const DOWN = "M12 3v12M6 10l6 6 6-6M4 21h16";
export const HEART = "M12 21L3 12C0 6 8 1 12 7c4-6 12-1 9 5z";
export const CLOCK = "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l4 2";
export const SEARCH = "M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM15 15l6 6";
export const CLOSE = "M5 5l14 14M19 5L5 19";
const LOADER = { "Client side": "M3 4h18v12H3zM8 21h8M12 16v5", "Client and server": "M3 4h12v11H3zM7 20h5M17 10h4v11h-4z" };
export const num = (n) => new Intl.NumberFormat("en-US").format(n);
export function ago(date) {
  const days = Math.round((new Date(date) - Date.now()) / 864e5);
  const f = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  return Math.abs(days) < 30 ? f.format(days, "day") : Math.abs(days) < 365 ? f.format(Math.round(days / 30), "month") : f.format(Math.round(days / 365), "year");
}
export const Icon = ({ d, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d={d} /></svg>
);
export const Art = ({ m }) => m.image ? <Image className="icon" src={m.image} width={104} height={104} alt="" /> : <span className="icon">{m.name[0]}</span>;
const label = (t) => {
  const [from, to] = t.split("|");
  return to ? <>{from}<span className="sr">to</span><Icon d="M3 12h17M15 7l5 5-5 5" size={12} />{to}</> : t;
};
export const Chips = ({ items }) => (
  <div className="chips">{items.filter(Boolean).map((t) => (
    <span key={t} data-l={t}>{LOADER_ICONS[t] ?? (LOADER[t] && <Icon d={LOADER[t]} size={13} />)}{label(t)}</span>
  ))}</div>
);
export const OUT = "M7 17L17 7M8 7h9v9";
export const Nav = () => (
    <nav aria-label="Main">
      <Link href="/" className="brand"><i /><span><b>Mod Vault</b><small>by BadutZY</small></span></Link>
      <div className="nav-actions">
        <a className="btn home-link" href={MAIN_URL} aria-label="Go to the main site, rizkymp.my.id"><em>Portfolio</em><Icon d={OUT} size={16} /></a>
        <ThemeToggle />
      </div>
    </nav>
);