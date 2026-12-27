"use client";

import { type ReactElement, useEffect } from "react";
import Button from "@/components/ui/Button";
import StatusMessage from "@/components/ui/StatusMessage";

type SalonErrorProps = {
  error: unknown;
  retry: () => void;
};

export default function SalonError({ error, retry }: SalonErrorProps): ReactElement {
  useEffect((): void => {
    console.error(error);
  }, [error]);

  return (
    <StatusMessage
      title="Impossible d'afficher ce salon"
      description="Un problème est survenu de notre côté. Réessayez dans quelques instants."
    >
      {/* generateMetadata a échoué aussi : on donne un titre à l'onglet */}
      <title>Salon indisponible | The Real You</title>
      <Button size="lg" onClick={(): void => retry()}>
        Réessayer
      </Button>
    </StatusMessage>
  );
}
