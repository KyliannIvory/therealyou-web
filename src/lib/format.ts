const NBSP = "\u00a0";

/** 20000 → « 20 000 FCFA » */
export const formatPrice = (priceXof: number): string => {
  return `${priceXof.toLocaleString("fr-FR")}${NBSP}FCFA`;
};

/** 45 → « 45 min », 120 → « 2 h », 90 → « 1 h 30 » */
export const formatDuration = (durationInMinutes: number): string => {
  const hours: number = Math.floor(durationInMinutes / 60);
  const minutes: number = durationInMinutes % 60;

  if (hours === 0) return `${minutes}${NBSP}min`;
  if (minutes === 0) return `${hours}${NBSP}h`;
  return `${hours}${NBSP}h${NBSP}${String(minutes).padStart(2, "0")}`;
};
