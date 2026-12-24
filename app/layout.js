import "./globals.css";
import "./minecraft.css";
import { Bricolage_Grotesque, Dela_Gothic_One, Silkscreen } from "next/font/google";
import Effects from "@/components/Minecraft";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SmoothScroll from "@/components/SmoothScroll";
import JsonLd from "@/components/JsonLd";
import { VAULT_URL } from "@/lib/site";
import { TITLE, DESCRIPTION, KEYWORDS, siteSchema } from "@/lib/seo";

const body = Bricolage_Grotesque({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap", variable: "--f-body" });
const display = Dela_Gothic_One({ subsets: ["latin"], weight: "400", display: "swap", variable: "--f-display" });
const pixel = Silkscreen({ subsets: ["latin"], weight: ["400", "700"], display: "swap", variable: "--f-pixel", preload: false });

export const metadata = {
  metadataBase: new URL(VAULT_URL),
  title: { default: TITLE, template: "%s | Mod Vault" },
  description: DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: "Mod Vault",
  authors: [{ name: "Rizky Maulana Putra", url: "https://www.rizkymp.my.id" }],
  creator: "Rizky Maulana Putra (BadutZY)",
  alternates: { canonical: "./", types: { "text/plain": "/llms.txt" } },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "./", siteName: "Mod Vault", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export const viewport = { themeColor: "#000000" };

export default function Layout({ children }) {
  return (
    <html lang="en" data-theme="dark" className={`${body.variable} ${display.variable} ${pixel.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `var t;try{t=localStorage.getItem("theme")}catch(e){}document.documentElement.dataset.theme=t||"dark"` }} />
        <noscript><style>{`.rv{opacity:1;transform:none}.st-c{transform:none}`}</style></noscript>
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <Effects />
        <SmoothScroll />
        <JsonLd data={siteSchema} />
      </body>
    </html>
  );
}