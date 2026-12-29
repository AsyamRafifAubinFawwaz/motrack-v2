import { MessageCircle } from "lucide-react";
import { createWhatsAppUrl } from "../../utils/whatsapp";

export function FloatingWA() {
  const url = createWhatsAppUrl(
    "Halo MoTrack! Saya melihat website motrack.web.id dan ingin konsultasi."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp MoTrack sekarang"
      className="fixed bottom-5 right-5 z-40 inline-flex min-h-[52px] min-w-[52px] items-center justify-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(17,18,53,0.22)] transition-all duration-200 hover:bg-brand-dark hover:shadow-[0_10px_28px_rgba(17,18,53,0.3)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">Chat WA</span>
    </a>
  );
}
