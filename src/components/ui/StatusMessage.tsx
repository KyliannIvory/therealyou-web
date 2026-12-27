import type { ReactElement, ReactNode } from "react";

type StatusMessageProps = {
  title: string;
  description: string;
  /** L'action proposée : un lien ou un bouton */
  children: ReactNode;
};

const StatusMessage = ({ title, description, children }: StatusMessageProps): ReactElement => {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.description}>{description}</p>
      <div className={styles.action}>{children}</div>
    </main>
  );
};

export default StatusMessage;

const styles = {
  main: "flex w-full flex-1 flex-col items-center justify-center px-6 pt-28 pb-16 text-center",
  title: "font-display text-3xl tracking-tight text-ice-dark sm:text-5xl",
  description: "mt-4 max-w-md leading-relaxed text-ice-slate",
  action: "mt-8",
} as const;
