import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Üyelik Başvurusu | MANİMAD",
  description: "MANİMAD üyelik başvurusu için formu doldurun.",
};

export default function KayitLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
