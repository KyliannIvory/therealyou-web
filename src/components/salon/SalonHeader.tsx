import type { ReactElement } from "react";
import { MapPin } from "lucide-react";
import type { SalonDetails } from "@/types/salon";
import { cn } from "@/lib/cn";

type SalonHeaderProps = Pick<SalonDetails, "name" | "description" | "address">;

const SalonHeader = ({ name, description, address }: SalonHeaderProps): ReactElement => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{name}</h1>

      <div className={styles.location}>
        <MapPin className={styles.locationIcon} aria-hidden="true" />
        <div>
          <p className={styles.area}>
            {address.neighborhood}, {address.municipality}
          </p>
          <p className={styles.marker}>{address.locationMarker}</p>
        </div>
      </div>

      <p className={styles.description}>{description}</p>
    </header>
  );
};

export default SalonHeader;

const styles = {
  header: "space-y-5",
  title: "font-display text-4xl tracking-tight text-ice-dark sm:text-6xl",
  location: "flex items-start gap-3",
  locationIcon: "mt-0.5 size-5 shrink-0 text-glacier-500",
  area: "font-semibold text-glacier-900",
  marker: "text-sm text-ice-slate",
  description: cn(
    "max-w-2xl text-base leading-relaxed whitespace-pre-line text-ice-slate",
    "sm:text-lg",
  ),
} as const;
