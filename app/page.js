import Vault from "@/components/Vault";
import { getMods } from "@/lib/mods";
export const revalidate = 900;
export default async function Page() {
  return <Vault {...await getMods()} />;
}
