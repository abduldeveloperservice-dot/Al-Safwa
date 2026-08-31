import React, { useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? '' : id);
  };

  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0B3D2E]/10 border border-[#C9A227]/40 text-[#0B3D2E] text-xs font-semibold uppercase tracking-widest">
            <HelpCircle className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>Got Questions?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3D2E] tracking-tight">
            Frequently Asked Questions
          </h2>

          <p className="text-base text-[#17221D]/80 font-light leading-relaxed max-w-2xl mx-auto">
            Everything you need to know about Al-Safwa Pure Desi Ghee, our packing standards, and nationwide delivery.
          </p>
        </div>

        {/* Accordion FAQ List */}
        <div className="space-y-4">
          {siteConfig.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                id={`faq-item-${faq.id}`}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-[#F8F4EA] border-[#C9A227] shadow-sm'
                    : 'bg-white border-[#E8DEC8] hover:border-[#C9A227]/60'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="text-base sm:text-lg font-bold font-serif text-[#0B3D2E]">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'bg-[#0B3D2E] text-[#C9A227] rotate-180' : 'bg-[#F8F4EA] text-[#0B3D2E]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-[#17221D]/80 leading-relaxed font-light border-t border-[#E8DEC8]/60">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick WhatsApp Support Trigger */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-[#0B3D2E] text-[#F8F4EA] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="text-base font-bold font-serif text-[#F8F4EA]">Have a specific query not answered here?</h4>
            <p className="text-xs text-[#F8F4EA]/75">Our customer care team is available on WhatsApp to assist you.</p>
          </div>
          <a
            href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent('Assalam-o-Alaikum, I have a question about Al-Safwa Pure Ghee.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-[#0B3D2E] bg-gradient-to-r from-[#C9A227] via-[#E4C765] to-[#C9A227] hover:brightness-105 transition-all whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
