import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_PRESETS } from '../../config/siteConfig.js';
import { useSiteConfig } from '../../context/SiteConfigContext.jsx';

export default function WhatsAppButton() {
  const { config } = useSiteConfig();
  const wa = buildWhatsAppUrl(WHATSAPP_PRESETS.general, config.whatsappNumber);

  return (
    <a
      href={wa}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with BHULADAJYU on WhatsApp (+91 7906681573)"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 border border-gold/60 bg-forest px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-cream shadow-editorial transition-transform duration-300 hover:-translate-y-0.5 hover:bg-pine"
    >
      <MessageCircle className="h-4 w-4 text-gold-light" />
      <span className="hidden sm:inline">WhatsApp · +91 79066 81573</span>
      <span className="sm:hidden">WhatsApp</span>
    </a>
  );
}
