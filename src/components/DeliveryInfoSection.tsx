import React from 'react';
import { MapPin, Truck, ShieldAlert, Clock, CheckCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const DeliveryInfoSection: React.FC = () => {
  return (
    <section id="delivery-info" className="py-16 bg-[#F8F4EA] border-t border-b border-[#E8DEC8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E8DEC8] shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Header */}
            <div className="lg:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B3D2E]/10 text-[#0B3D2E] text-xs font-semibold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5 text-[#C9A227]" />
                <span>Nationwide Shipping</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0B3D2E]">
                Delivery Across Pakistan
              </h2>

              <p className="text-sm text-[#17221D]/80 font-light leading-relaxed">
                Al-Safwa delivers freshly packed pure dairy cream and traditional desi butter safely to households across all cities and towns in Pakistan.
              </p>

              {/* Delivery Rates Callout */}
              <div className="bg-[#F8F4EA] p-4 rounded-2xl border border-[#C9A227]/40 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0B3D2E]">
                  <span className="w-2 h-2 rounded-full bg-[#52DF8F]"></span>
                  <span>Bahawalpur: <strong className="text-emerald-700 font-extrabold uppercase">Free Home Delivery (Rs. 0)</strong></span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#17221D]/80">
                  <span className="w-2 h-2 rounded-full bg-[#C9A227]"></span>
                  <span>All Other Cities: <strong>Rs. 250 Flat Delivery Charges</strong></span>
                </div>
              </div>

              <div className="pt-2">
                <div className="text-xs font-bold text-[#0B3D2E] uppercase tracking-wider mb-2">Major Cities Covered:</div>
                <div className="flex flex-wrap gap-1.5">
                  {siteConfig.delivery.cities.map((city) => (
                    <span
                      key={city}
                      className={`text-xs px-2.5 py-1 rounded-md border font-medium ${
                        city.toLowerCase() === 'bahawalpur'
                          ? 'bg-[#52DF8F]/20 text-[#0B3D2E] border-[#52DF8F]/40 font-bold'
                          : 'bg-[#F8F4EA] text-[#0B3D2E] border-[#E8DEC8]'
                      }`}
                    >
                      {city} {city.toLowerCase() === 'bahawalpur' ? '★ Free' : ''}
                    </span>
                  ))}
                  <span className="text-xs bg-[#C9A227]/20 text-[#0B3D2E] px-2.5 py-1 rounded-md font-semibold">
                    + All other towns
                  </span>
                </div>
              </div>
            </div>

            {/* Right Pillars / Delivery Policy Note */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="bg-[#F8F4EA]/60 rounded-2xl p-5 border border-[#E8DEC8]">
                <div className="w-9 h-9 rounded-xl bg-[#0B3D2E] text-[#C9A227] flex items-center justify-center mb-3">
                  <Clock className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-[#0B3D2E] mb-1">Estimated Delivery Time</h4>
                <p className="text-xs text-[#17221D]/75 leading-relaxed">
                  Delivery availability, exact courier charges, and estimated transit times are configured based on your destination city and confirmed prior to order dispatch.
                </p>
              </div>

              <div className="bg-[#F8F4EA]/60 rounded-2xl p-5 border border-[#E8DEC8]">
                <div className="w-9 h-9 rounded-xl bg-[#0B3D2E] text-[#C9A227] flex items-center justify-center mb-3">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-[#0B3D2E] mb-1">Airtight Food-Grade Seal</h4>
                <p className="text-xs text-[#17221D]/75 leading-relaxed">
                  Every jar and tin is cushioned inside customized shock-absorbing packaging to prevent leaks, thermal variation, and damage during transit.
                </p>
              </div>

              <div className="bg-[#F8F4EA]/60 rounded-2xl p-5 border border-[#E8DEC8]">
                <div className="w-9 h-9 rounded-xl bg-[#0B3D2E] text-[#C9A227] flex items-center justify-center mb-3">
                  <Truck className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-[#0B3D2E] mb-1">Cash on Delivery (COD)</h4>
                <p className="text-xs text-[#17221D]/75 leading-relaxed">
                  Pay with confidence at your doorstep upon receiving your sealed package, or opt for convenient direct bank transfer.
                </p>
              </div>

              <div className="bg-[#F8F4EA]/60 rounded-2xl p-5 border border-[#E8DEC8]">
                <div className="w-9 h-9 rounded-xl bg-[#0B3D2E] text-[#C9A227] flex items-center justify-center mb-3">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-[#0B3D2E] mb-1">Live Tracking Support</h4>
                <p className="text-xs text-[#17221D]/75 leading-relaxed">
                  Receive real-time courier tracking updates and customer support assistance directly on WhatsApp until delivery is completed.
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
