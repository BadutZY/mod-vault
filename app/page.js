import Vault from "@/components/Vault";
import { getMods } from "@/lib/mods";
import JsonLd from "@/components/JsonLd";
import { listSchema } from "@/lib/seo";
export const revalidate = 900;
export default async function Page() {
  const data = await getMods();
  return (
    <>
      <Vault {...data} />
      <JsonLd data={listSchema(data.mods)} />
    </>
  );
}