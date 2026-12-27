import type { ReactElement } from "react";
import { MessageCircle, Phone } from "lucide-react";
import type { SalonDetails } from "@/types/salon";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type ContactButtonsProps = Pick<SalonDetails, "phone">;

const ContactButtons = ({ phone }: ContactButtonsProps): ReactElement => {
  const whatsappNumber: string = phone.replace(/\D/g, "");

  return (
    <div className={styles.container}>
      <a href={`tel:${phone}`} className={styles.call}>
        <Phone className={styles.icon} aria-hidden="true" />
        Appeler
      </a>
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.whatsapp}
      >
        <MessageCircle className={styles.icon} aria-hidden="true" />
        WhatsApp
      </a>
    </div>
  );
};

export default ContactButtons;

const styles = {
  container: "grid grid-cols-2 gap-3 sm:max-w-md",
  call: cn(buttonVariants({ size: "lg" }), "px-4"),
  whatsapp: cn(buttonVariants({ intent: "ghost", size: "lg" }), "px-4 glacier-pill"),
  icon: "size-5 shrink-0",
} as const;
