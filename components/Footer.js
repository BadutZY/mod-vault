import Link from "next/link";
import Reveal, { SplitText } from "./Reveal";
import VaultLink from "./VaultLink";
import BlockWord from "./BlockWord";
import Logo from "./logos";
import { Icon, OUT } from "./ui";
import { MAIN_URL, MODRINTH_URL, CURSEFORGE_URL, GITHUB_URL } from "@/lib/site";

const Ext = ({ href, children }) => (
  <li><a href={href} target="_blank" rel="noreferrer">{children}<Icon d={OUT} size={14} /></a></li>
);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="cta">
          <p className="kicker"><i />The vault is always open</p>
          <h2><SplitText text="Mine it. Craft it." /><br /><span className="alt"><SplitText text="Play it." start={4} /></span></h2>
          <div className="cta-row">
            <a className="btn solid" href={MAIN_URL}>Visit rizkymp.my.id <Icon d={OUT} size={16} /></a>
            <VaultLink className="btn">Browse the mods</VaultLink>
          </div>
        </div>
        <Reveal>
        <div className="foot-grid">
          <div>
            <p className="foot-cap">Explore</p>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><VaultLink>All mods</VaultLink></li>
            </ul>
          </div>
          <div>
            <p className="foot-cap">Get the mods</p>
            <ul>
              <Ext href={MODRINTH_URL}><span><Logo name="Modrinth" size={15} /> Modrinth</span></Ext>
              <Ext href={CURSEFORGE_URL}><span><Logo name="CurseForge" size={15} /> CurseForge</span></Ext>
              <Ext href={GITHUB_URL}><span>GitHub</span></Ext>
            </ul>
          </div>
          <div>
            <p className="foot-cap">The creator</p>
            <ul>
              <Ext href={MAIN_URL}><span>Portfolio</span></Ext>
              <Ext href={`${MAIN_URL}/projects`}><span>Other projects</span></Ext>
              <Ext href={`${MAIN_URL}/contact`}><span>Contact</span></Ext>
            </ul>
          </div>
        </div>
        </Reveal>
      </div>
      <Reveal variant="fade"><BlockWord /></Reveal>
      <div className="wrap">
        <div className="foot-bottom">
          <span>&copy; {new Date().getFullYear()} Rizky Maulana Putra (BadutZY)</span>
          <span>Not affiliated with Mojang or Microsoft.</span>
        </div>
      </div>
    </footer>
  );
}