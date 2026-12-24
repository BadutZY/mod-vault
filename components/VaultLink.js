"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { requestVault, scrollToVault } from "./SmoothScroll";

export default function VaultLink({ restore = false, children, ...props }) {
  const path = usePathname();
  const click = (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (path === "/") {
      e.preventDefault();
      scrollToVault();
    } else requestVault(restore);
  };
  return <Link href="/" scroll={false} onClick={click} {...props}>{children}</Link>;
}