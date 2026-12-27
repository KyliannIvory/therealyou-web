import type { ReactElement } from "react";
import { Clock } from "lucide-react";
import type { Offering } from "@/types/salon";
import { formatDuration, formatPrice } from "@/lib/format";

type OfferingListProps = {
  offerings: Offering[];
};

const OfferingList = ({ offerings }: OfferingListProps): ReactElement => {
  return (
    <section aria-labelledby="offerings-title" className={styles.section}>
      <h2 id="offerings-title" className={styles.title}>
        Prestations
      </h2>

      {offerings.length === 0 ? (
        <p className={styles.empty}>Aucune prestation pour le moment.</p>
      ) : (
        <ul className={styles.list}>
          {offerings.map((offering: Offering): ReactElement => (
            <li key={offering.id} className={styles.item}>
              <div className={styles.details}>
                <h3 className={styles.name}>{offering.name}</h3>
                <p className={styles.duration}>
                  <Clock className={styles.durationIcon} aria-hidden="true" />
                  {formatDuration(offering.durationInMinutes)}
                </p>
              </div>
              <p className={styles.price}>{formatPrice(offering.priceXof)}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default OfferingList;

const styles = {
  section: "space-y-5",
  title: "font-display text-2xl text-ice-dark sm:text-3xl",
  empty: "text-ice-slate",
  list: "grid gap-3 md:grid-cols-2",
  item: "flex items-center justify-between gap-4 rounded-2xl p-4 glacier-card sm:p-5",
  details: "min-w-0 space-y-1",
  name: "font-semibold text-ice-dark",
  duration: "flex items-center gap-1.5 text-sm text-ice-slate",
  durationIcon: "size-4 text-glacier-500",
  price: "shrink-0 font-semibold text-glacier-900",
} as const;
