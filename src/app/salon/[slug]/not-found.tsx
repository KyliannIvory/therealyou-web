import type { ReactElement } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";
import StatusMessage from "@/components/ui/StatusMessage";

export const metadata: Metadata = {
  title: "Salon introuvable | The Real You",
};

export default function SalonNotFound(): ReactElement {
  return (
    <StatusMessage
      title="Salon introuvable"
      description="Ce salon n'existe pas ou n'est plus disponible. Vérifiez le lien reçu."
    >
      <Link href="/" className={buttonVariants({ size: "lg" })}>
        Retour à l&apos;accueil
      </Link>
    </StatusMessage>
  );
}
