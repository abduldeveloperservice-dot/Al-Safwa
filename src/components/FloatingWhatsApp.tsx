import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const defaultMessage = 'Assalam-o-Alaikum, I want to order Al-Safwa Pure Ghee. Please share the available sizes, prices and delivery details.';
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 group">
      
      {/* Interactive Tooltip / Notification Balloon */}
      {showTooltip && (
        <div className="relative bg-[#0B3D2E] text-[#F8F4EA] text-xs py-2.5 px-4 rounded-2xl shadow-xl border border-[#C9A227]/50 max-w-[220px] flex items-start justify-between gap-2 animate-bounce-short">
          <div>
            <div className="font-bold text-[#C9A227] flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-400 inline-block animate-pulse"></span>
              Al-Safwa Helpline
            </div>
            <p className="text-[11px] text-[#F8F4EA]/90 mt-0.5">
              Chat live or place instant WhatsApp order!
            </p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            className="text-white/60 hover:text-white p-0.5 -mr-1"
            aria-label="Dismiss message"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          
          {/* Arrow */}
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-[#0B3D2E] border-r border-b border-[#C9A227]/50 transform rotate-45"></div>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        id="floating-whatsapp-btn"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order Al-Safwa Pure Ghee on WhatsApp"
        className="flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 sm:px-5 py-3.5 rounded-full shadow-2xl hover:shadow-[#25D366]/40 hover:scale-105 active:scale-95 transition-all duration-300 font-semibold text-sm border-2 border-white/80"
      >
        <div className="relative">
          <MessageCircle className="w-5 h-5 fill-current" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#C9A227] rounded-full border-2 border-[#25D366]"></span>
        </div>
        <span className="hidden sm:inline tracking-wide font-medium">Order on WhatsApp</span>
      </a>

    </div>
  );
};
