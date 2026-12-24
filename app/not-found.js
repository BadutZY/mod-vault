import VaultLink from "@/components/VaultLink";
import { Pixel } from "@/components/Minecraft";

export default function NotFound() {
  return (
    <>
      <main className="page">
        <div className="box empty">
          <Pixel name="chest" size={96} />
          <h1>404: empty chest</h1>
          <p>This mod is not in the Vault.</p>
          <VaultLink restore className="btn solid">Back to Vault</VaultLink>
        </div>
      </main>
    </>
  );
}