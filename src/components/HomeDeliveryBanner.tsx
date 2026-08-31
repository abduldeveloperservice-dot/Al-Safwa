import React from 'react';
import { Truck, PackageCheck, MapPin, ArrowRight, ShieldAlert } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface HomeDeliveryBannerProps {
  onOrderClick: () => void;
}

export const HomeDeliveryBanner: React.FC<HomeDeliveryBannerProps> = ({ onOrderClick }) => {
  return (
    <section id="home-delivery" className="relative py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto -mt-6 sm:-mt-10 z-20">
      <div className="relative rounded-3xl bg-gradient-to-r from-[#0B3D2E] via-[#0E4937] to-[#0B3D2E] border-2 border-[#C9A227]/40 shadow-2xl p-6 sm:p-8 lg:p-10 text-[#F8F4EA] overflow-hidden">
        
        {/* Subtle Decorative Gold Accents */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#C9A227]/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-[#C9A227]/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          
          {/* Icon + Main Message */}
          <div className="lg:col-span-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {/* Animated Delivery Icon Container */}
            <div className="relative flex-shrink-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#C9A227] to-[#9E7D17] p-0.5 shadow-lg flex items-center justify-center">
                <div className="w-full h-full rounded-2xl bg-[#07261D] flex items-center justify-center text-[#C9A227] group">
                  <Truck className="w-9 h-9 sm:w-11 sm:h-11 transition-transform duration-300 hover:translate-x-1" />
                </div>
              </div>
              <span className="absolute -bottom-1.5 -right-1.5 bg-[#C9A227] text-[#0B3D2E] text-[10px] font-black px-1.5 py-0.5 rounded-full shadow">
                PK
              </span>
            </div>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs text-[#C9A227] font-semibold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                <span>Nationwide Express Dispatch</span>
              </div>
              
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold font-serif text-[#F8F4EA]">
                {siteConfig.delivery.headline}
              </h2>
              
              <p className="text-sm sm:text-base text-[#F8F4EA]/85 font-light leading-relaxed max-w-2xl">
                {siteConfig.delivery.subtext}
              </p>

              {/* Delivery Features Checklist */}
              <div className="flex flex-wrap gap-y-1.5 gap-x-4 pt-1 text-xs text-[#F8F4EA]/90">
                <span className="flex items-center gap-1">
                  <PackageCheck className="w-3.5 h-3.5 text-[#C9A227]" />
                  Airtight Shockproof Jars & Tins
                </span>
                <span className="flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5 text-[#C9A227]" />
                  Cash on Delivery (COD) Available
                </span>
              </div>
            </div>
          </div>

          {/* CTA Action */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-center gap-3">
            <button
              id="banner-order-delivery-cta"
              onClick={onOrderClick}
              className="w-full sm:w-auto lg:w-full px-6 py-4 rounded-full font-semibold text-sm sm:text-base text-[#0B3D2E] bg-gradient-to-r from-[#C9A227] via-[#F3DB7C] to-[#C9A227] hover:shadow-xl hover:shadow-[#C9A227]/30 hover:brightness-105 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 group text-center"
            >
              <span>Order for Home Delivery</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
            <span className="text-[11px] text-center lg:text-right text-[#F8F4EA]/70">
              Dispatched within 24h from Lahore facility
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};
