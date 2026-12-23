/* Genel sitenin üst menüsü ve alt bölümü. Üye portalının ve yönetim panelinin kendi düzeni var, orada gösterilmez. */
"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import ScrollToTop from "@/components/ui/ScrollToTop";

export default function SiteKabugu({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  const panelde = /^\/(admin|portal)(\/|$)/.test(usePathname());
  if (panelde) return <>{children}</>;

  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      {footer}
      <ScrollToTop />
    </>
  );
}
