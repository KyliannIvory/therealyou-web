import type { ReactElement } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContactButtons from "@/components/salon/ContactButtons";
import OfferingList from "@/components/salon/OfferingList";
import SalonHeader from "@/components/salon/SalonHeader";
import { getSalonBySlug } from "@/lib/api/salons";
import type { SalonDetails } from "@/types/salon";

export async function generateMetadata({ params }: PageProps<"/salon/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const salon: SalonDetails | null = await getSalonBySlug(slug);

  if (!salon) {
    return { title: "Salon introuvable | The Real You" };
  }

  const title: string = `${salon.name} – ${salon.address.municipality}`;

  return {
    title: `${title} | The Real You`,
    description: salon.description,
    openGraph: {
      title,
      description: salon.description,
      siteName: "The Real You",
      locale: "fr_FR",
      type: "website",
    },
  };
}

export default async function SalonPage({
  params,
}: PageProps<"/salon/[slug]">): Promise<ReactElement> {
  const { slug } = await params;
  const salon: SalonDetails | null = await getSalonBySlug(slug);

  if (!salon) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 space-y-10 px-6 pt-28 pb-16 sm:px-10">
      <div className="space-y-8">
        <SalonHeader name={salon.name} description={salon.description} address={salon.address} />
        <ContactButtons phone={salon.phone} />
      </div>
      <OfferingList offerings={salon.offerings} />
    </main>
  );
}
