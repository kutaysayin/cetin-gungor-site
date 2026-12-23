/* Uyelik Basvurusu sayfasi — server component */
import { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import KayitForm from "@/components/auth/KayitForm";
import DemoNotu from "@/components/ui/DemoNotu";

export const metadata: Metadata = {
  title: "Üyelik Başvurusu | MANİMAD",
  description: "Manisa İnşaat Malzemecileri Derneği'ne üye olmak için başvuru formu.",
};

export default function KayitPage() {
  return (
    <>
      <PageHeader
        title="Üyelik Başvurusu"
        subtitle="Derneğimize üye olmak için aşağıdaki formu eksiksiz doldurun"
        breadcrumbs={[{ label: "Üyelik Başvurusu" }]}
      />
      <section className="py-16 bg-neutral-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <DemoNotu className="mb-8 max-w-2xl mx-auto">
            Bu bir tanıtım sitesi. Adımları deneyebilirsiniz, başvuru kaydedilmez.
          </DemoNotu>
          <KayitForm />
        </div>
      </section>
    </>
  );
}
