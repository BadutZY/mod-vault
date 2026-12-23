import { Suspense } from "react";
import Link from "next/link";
import { BodySkeleton } from "@/components/Skeleton";
import { notFound } from "next/navigation";
import { getMods } from "@/lib/mods";
import { getDetail } from "@/lib/detail";
import ModTabs from "@/components/ModTabs";
import Sidebar from "@/components/Sidebar";
import { Nav, Art, Icon, num, DOWN, HEART } from "@/components/ui";

// Rendered per request so the skeleton can show at once. API responses are still cached by fetch().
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

export default async function ModPage({ params }) {
  const { slug } = await params;
  const { mods, errors } = await getMods();
  const mod = mods.find((m) => m.slug === slug);
  if (!mod) {
    if (errors.length) throw new Error("Failed to load mod sources"); // avoid caching a false 404
    notFound();
  }
  return (
    <>
      <Nav />
      <main className="page">
        <Link href="/#vault" className="back"><Icon d="M20 12H5M11 6l-6 6 6 6" size={16} />Back to Vault</Link>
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
        <Suspense fallback={<BodySkeleton />}><Details mod={mod} /></Suspense>
      </main>
    </>
  );
}
