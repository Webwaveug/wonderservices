import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site-data";

export function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Wonder Services on WhatsApp"
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 inline-flex min-h-14 items-center gap-2 rounded-full bg-brand-green px-4 text-accent-foreground shadow-lg transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:right-6"
    >
      <MessageCircle aria-hidden="true" className="h-7 w-7" />
      <span className="text-sm font-semibold">WhatsApp</span>
    </a>
  );
}