/* Uye Giris sayfasi — server component */
import { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import GirisForm from "@/components/auth/GirisForm";
import { DEMO_GIRISI } from "@/lib/demo";

export const metadata: Metadata = {
  title: "Üye Girişi | MANİMAD",
  description: "Üye portalına erişim için giriş yapın.",
};

export default function GirisPage() {
  return (
    <>
      <PageHeader
        title="Üye Girişi"
        subtitle="Üye portalına erişim için lütfen giriş yapın"
        breadcrumbs={[{ label: "Üye Girişi" }]}
      />
      <section className="py-16 bg-neutral-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <GirisForm demo={DEMO_GIRISI} />
        </div>
      </section>
    </>
  );
}
