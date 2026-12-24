import { Suspense } from "react";
import VaultLink from "@/components/VaultLink";
import { BodySkeleton } from "@/components/Skeleton";
import { notFound } from "next/navigation";
import { getMods } from "@/lib/mods";
import { getDetail } from "@/lib/detail";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { modSchema, modMetadata } from "@/lib/seo";
import ModTabs from "@/components/ModTabs";
import Sidebar from "@/components/Sidebar";
import { Art, Icon, num, DOWN, HEART } from "@/components/ui";

async function Details({ mod }) {
  const d = await getDetail(mod);
  return (
    <>
      {d.errors.length > 0 && <p className="warn">Some data failed to load from {d.errors.join(" and ")}. Please reload later.</p>}
      <div className="cols">
        <ModTabs detail={d} />
        <Sidebar mod={mod} detail={d} />
      </div>
    </>
  );
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const mod = (await getMods()).mods.find((m) => m.slug === slug);
  return mod ? modMetadata(mod) : {};
}

export default async function ModPage({ params }) {
  const { slug } = await params;
  const { mods, errors } = await getMods();
  const mod = mods.find((m) => m.slug === slug);
  if (!mod) {
    if (errors.length) throw new Error("Failed to load mod sources");
    notFound();
  }
  return (
    <>
      <main className="page">
        <VaultLink restore className="back"><Icon d="M20 12H5M11 6l-6 6 6 6" size={16} />Back to Vault</VaultLink>
        <Reveal>
        <div className="head">
          <Art m={mod} />
          <div>
            <h1>{mod.name}</h1>
            <p>{mod.summary}</p>
            <div className="meta">
              {mod.downloads != null && <span><Icon d={DOWN} />{num(mod.downloads)} downloads</span>}
              {mod.follows != null && <span><Icon d={HEART} />{num(mod.follows)} followers</span>}
            </div>
          </div>
        </div>
        </Reveal>
        <Reveal delay={120}>
          <Suspense fallback={<BodySkeleton />}><Details mod={mod} /></Suspense>
        </Reveal>
        <JsonLd data={modSchema(mod)} />
      </main>
    </>
  );
}