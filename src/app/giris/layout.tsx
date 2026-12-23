import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Üye Girişi | MANİMAD",
  description: "Üye portalına erişim için giriş yapın.",
};

export default function GirisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
