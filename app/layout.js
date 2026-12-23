import "./globals.css";
import "./minecraft.css";
import Effects from "@/components/Minecraft";
import Footer from "@/components/Footer";
import { VAULT_URL } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(VAULT_URL),
  title: "Rizky's Mod Vault",
  description: "Minecraft mods made by BadutZY (Rizky).",
  alternates: { canonical: "./" },
  openGraph: { title: "Rizky's Mod Vault", description: "Minecraft mods made by BadutZY.", url: "./", siteName: "Mod Vault", type: "website" },
};

export const viewport = { themeColor: "#000000" };

export default function Layout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `var t;try{t=localStorage.getItem("theme")}catch(e){}document.documentElement.dataset.theme=t||"dark"` }} />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;500;700&family=Dela+Gothic+One&family=Silkscreen:wght@400;700&display=swap" />
      </head>
      <body>{children}<Footer /><Effects /></body>
    </html>
  );
}
