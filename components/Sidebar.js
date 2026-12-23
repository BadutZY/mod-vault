import { Chips, Icon } from "./ui";
import { compact } from "@/lib/versions";
import Logo from "./logos";
import PayPal from "./PayPal";

const OUT = "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6";
const icon = (label, url) =>
  label.startsWith("Report") ? "M12 3L2 21h20zM12 10v5M12 17v2"
  : label.startsWith("View source") ? "M8 6l-6 6 6 6M16 6l6 6-6 6"
  : label.startsWith("Donate") ? "M12 2v20M17 5H10a3.5 3.5 0 0 0 0 7h4a3.5 3.5 0 0 1 0 7H6"
  : "M4 8l8-5 8 5v8l-8 5-8-5zM4 8l8 5 8-5M12 13v8";

export default function Sidebar({ mod, detail }) {
  const links = [...detail.links, ...Object.entries(mod.links)];
  const donate = links.filter(([l]) => l.startsWith("Donate"));
  const main = links.filter(([l]) => !l.startsWith("Donate"));
  const list = (items) => items.map(([label, url]) => (
    <a key={label + url} href={url} target="_blank" rel="noreferrer">{/paypal/i.test(label + url) ? <PayPal /> : label === "Modrinth" || label === "CurseForge" ? <Logo name={label} /> : <Icon d={icon(label, url)} />}<span>{label}</span><Icon d={OUT} size={15} /></a>
  ));
  return (
    <aside>
      <div className="box">
        <h3>Compatibility</h3>
        <h4>Minecraft: Java Edition</h4><Chips items={compact(detail.game ?? mod.versions, detail.releases)} />
        <h4>Platforms</h4><Chips items={mod.loaders} />
        <h4>Supported environments</h4><Chips items={detail.env ?? [mod.env ?? "Client side"]} />
      </div>
      {links.length > 0 && (
        <div className="box links-box">
          <h3>Links</h3>
          {list(main)}
          {donate.length > 0 && <hr />}
          {list(donate)}
        </div>
      )}
      {mod.tags?.length > 0 && <div className="box"><h3>Tags</h3><Chips items={mod.tags} /></div>}
      <div className="box">
        <h3>Creators</h3>
        <div className="creator">
          {detail.avatar ? <img src={detail.avatar} alt="" /> : <span>B</span>}
          <div>
            <b>BadutZY <Icon d="M3 18L2 6l6 5 4-8 4 8 6-5-1 12zM3 22h18" size={16} /></b>
            <small>Owner</small>
          </div>
        </div>
      </div>
    </aside>
  );
}
