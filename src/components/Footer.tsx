import React from 'react';
import { Logo } from './Logo';
import { siteConfig } from '../config/siteConfig';
import { Phone, Mail, MapPin, MessageCircle, Heart, ArrowUp, Send } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-[#07261D] text-[#F8F4EA] pt-16 pb-12 border-t border-[#C9A227]/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#C9A227]/20">
          
          {/* Col 1: Brand Info & Description (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="light" size="md" />
            
            <p className="text-xs sm:text-sm text-[#F8F4EA]/80 font-light leading-relaxed pr-4">
              {siteConfig.brand.description}
            </p>

            <div className="p-4 rounded-2xl bg-[#0B3D2E] border border-[#C9A227]/30 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#C9A227]">Direct WhatsApp Orders:</div>
              <div className="text-sm font-semibold text-white">{siteConfig.contact.whatsappDisplay}</div>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent('Assalam-o-Alaikum, I want to order Al-Safwa Pure Ghee. Please share the available sizes, prices and delivery details.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C9A227] hover:underline"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Click here to chat instantly</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#C9A227] font-serif">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#F8F4EA]/80 font-light">
              <li>
                <a href="#home" className="hover:text-[#C9A227] transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#C9A227] transition-colors">About Us</a>
              </li>
              <li>
                <a href="#products" className="hover:text-[#C9A227] transition-colors">Our Ghee</a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#C9A227] transition-colors">Why Al-Safwa</a>
              </li>
              <li>
                <a href="#quality" className="hover:text-[#C9A227] transition-colors">Quality Standards</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#C9A227] transition-colors">Customer Reviews</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#C9A227] transition-colors">FAQs</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Details (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#C9A227] font-serif">
              Contact Us
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-[#F8F4EA]/80 font-light">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#C9A227] flex-shrink-0 mt-0.5" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#C9A227] flex-shrink-0 mt-0.5" />
                <span>WhatsApp: {siteConfig.contact.whatsappDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#C9A227] flex-shrink-0 mt-0.5" />
                <span>{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9A227] flex-shrink-0 mt-0.5" />
                <span>{siteConfig.contact.address}</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Delivery & Quick Order CTA (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#C9A227] font-serif">
              Delivery Info
            </h4>
            <p className="text-xs text-[#F8F4EA]/80 leading-relaxed font-light">
              Nationwide home delivery across Karachi, Lahore, Islamabad, Rawalpindi, and all cities in Pakistan. Cash on Delivery available.
            </p>

            <div className="pt-2">
              <a
                href="#order"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full font-semibold text-xs sm:text-sm text-[#0B3D2E] bg-gradient-to-r from-[#C9A227] via-[#E4C765] to-[#C9A227] shadow-md hover:brightness-105 transition-all text-center"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Place Home Delivery Order</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Scroll to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F4EA]/60">
          <div>
            © {new Date().getFullYear()} <strong className="text-white font-semibold">Al-Safwa Pure Ghee</strong>. All rights reserved.
          </div>

          <div className="flex items-center gap-1 text-[11px]">
            <span>100% Traditional Desi Ghee • Prepared with</span>
            <Heart className="w-3 h-3 text-[#C9A227] fill-current mx-0.5 inline" />
            <span>in Pakistan</span>
          </div>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-2 rounded-full bg-[#0B3D2E] text-[#C9A227] hover:bg-[#C9A227] hover:text-[#0B3D2E] border border-[#C9A227]/30 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
