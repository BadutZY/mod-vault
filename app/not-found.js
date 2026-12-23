import Link from "next/link";
import { Nav } from "@/components/ui";
import { Pixel } from "@/components/Minecraft";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="page">
        <div className="box empty">
          <Pixel name="chest" size={96} />
          <h1>404: empty chest</h1>
          <p>This mod is not in the Vault.</p>
          <Link href="/#vault" className="btn solid">Back to Vault</Link>
        </div>
      </main>
    </>
  );
}