import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO, createCustomWhatsAppLink } from '../utils/whatsapp';

export function StickyMobileBar() {
  return (
    <aside
      id="sticky-mobile-cta-bar"
      aria-label="Quick contact actions"
      className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 shadow-[0_-4px_16px_rgba(0,0,0,0.12)] flex items-center gap-2"
    >
      <a
        id="mobile-sticky-call-btn"
        href={`tel:${BUSINESS_INFO.phoneClean}`}
        className="flex-1 min-h-[44px] flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-800 font-bold text-xs border border-slate-200 transition-colors"
      >
        <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>Call Now</span>
      </a>

      <a
        id="mobile-sticky-whatsapp-btn"
        href={createCustomWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-[2] min-h-[44px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-extrabold text-xs shadow-md transition-transform active:scale-[0.98]"
      >
        <MessageSquare className="w-4 h-4 fill-emerald-100 shrink-0" />
        <span>Book on WhatsApp</span>
      </a>
    </aside>
  );
}
