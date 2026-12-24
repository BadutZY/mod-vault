import { VAULT_URL, MAIN_URL, MODRINTH_URL, CURSEFORGE_URL, GITHUB_URL } from "./site";

export const TITLE = "Rizky's Mod Vault: Minecraft Mods by BadutZY";
export const DESCRIPTION = "Download Minecraft mods for Fabric, Forge, NeoForge and Quilt, made by BadutZY (Rizky Maulana Putra). Browse versions, changelogs and official links.";
export const KEYWORDS = ["Minecraft mods", "BadutZY", "Rizky Maulana Putra", "Fabric mods", "Forge mods", "NeoForge mods", "Quilt mods", "Mod Vault"];

const person = {
  "@type": "Person",
  "@id": `${MAIN_URL}/#person`,
  name: "Rizky Maulana Putra",
  alternateName: "BadutZY",
  url: MAIN_URL,
  sameAs: [MODRINTH_URL, CURSEFORGE_URL, GITHUB_URL],
};
const site = { "@id": `${VAULT_URL}/#website` };

export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    { "@type": "WebSite", ...site, url: VAULT_URL, name: "Mod Vault", alternateName: "Rizky's Mod Vault", description: DESCRIPTION, inLanguage: "en", author: { "@id": person["@id"] }, publisher: { "@id": person["@id"] } },
  ],
};

export const listSchema = (mods) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  url: VAULT_URL,
  name: TITLE,
  isPartOf: site,
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: mods.length,
    itemListElement: mods.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.name, url: `${VAULT_URL}/mod/${m.slug}` })),
  },
});

const abs = (src) => new URL(src, VAULT_URL).href;

export const modSchema = (m) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: m.name,
      description: m.summary,
      url: `${VAULT_URL}/mod/${m.slug}`,
      applicationCategory: "GameApplication",
      applicationSubCategory: "Minecraft mod",
      operatingSystem: "Minecraft: Java Edition",
      ...(m.image && { image: abs(m.image) }),
      ...(m.updated && { dateModified: m.updated }),
      ...(m.links && { sameAs: Object.values(m.links) }),
      author: { "@id": `${MAIN_URL}/#person` },
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Mod Vault", item: VAULT_URL },
        { "@type": "ListItem", position: 2, name: m.name, item: `${VAULT_URL}/mod/${m.slug}` },
      ],
    },
  ],
});

export const modMetadata = (m) => {
  const title = `${m.name} Minecraft Mod`;
  const description = `${m.summary} ${m.loaders?.length ? `For ${m.loaders.join(", ")}.` : ""}`.trim().slice(0, 160);
  const url = `/mod/${m.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Mod Vault", type: "website", ...(m.image && { images: [abs(m.image)] }) },
    twitter: { card: "summary", title, description, ...(m.image && { images: [abs(m.image)] }) },
  };
};