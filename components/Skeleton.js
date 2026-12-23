import { Nav } from "./ui";

const Bar = ({ w = "100%", h = 18 }) => <div className="sk" style={{ width: w, height: h }} />;

export function BodySkeleton() {
  return (
    <div className="cols" role="status" aria-label="Loading mod details">
      <section>
        <div className="sk-row"><Bar w={120} h={46} /><Bar w={100} h={46} /><Bar w={110} h={46} /></div>
        <div className="box sk-stack">
          <Bar w="55%" h={32} /><Bar /><Bar w="92%" /><Bar h={220} /><Bar w="80%" /><Bar w="65%" />
        </div>
      </section>
      <aside>
        {[3, 3, 1].map((lines, i) => (
          <div className="box sk-stack" key={i}>
            <Bar w="60%" h={24} />
            {Array.from({ length: lines }, (_, n) => <Bar key={n} w={`${90 - n * 15}%`} />)}
          </div>
        ))}
      </aside>
    </div>
  );
}

export default function PageSkeleton() {
  return (
    <>
      <Nav />
      <main className="page">
        <Bar w={140} />
        <div className="head">
          <Bar w={104} h={104} />
          <div className="sk-stack" style={{ flex: 1 }}><Bar w="45%" h={40} /><Bar w="65%" /><Bar w="30%" /></div>
        </div>
        <BodySkeleton />
      </main>
    </>
  );
}
