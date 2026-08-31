import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { Check, HeartHandshake, ShieldCheck, Flame } from 'lucide-react';

export const AboutAlSafwa: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-[#F8F4EA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heritage Photography */}
          <div className="lg:col-span-6 relative">
            
            {/* Image Frame with Double Border Accent */}
            <div className="relative rounded-3xl p-3 bg-gradient-to-tr from-[#0B3D2E]/20 via-[#C9A227]/30 to-transparent">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-[#07261D] aspect-[4/3]">
                <img
                  src={siteConfig.images.about}
                  alt="Traditional ghee slow cooking process"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Overlay Caption on Image */}
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="text-xs uppercase tracking-widest text-[#C9A227] font-semibold">Slow Simmered Craft</div>
                  <div className="text-sm font-medium text-white/95">Handcrafted with time-tested heritage patience</div>
                </div>
              </div>
            </div>

            {/* Floating Experience Chip */}
            <div className="absolute -bottom-6 -right-4 sm:right-6 bg-white rounded-2xl p-4 shadow-xl border border-[#C9A227]/40 flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#0B3D2E] text-[#C9A227] flex items-center justify-center font-serif font-bold text-lg">
                AS
              </div>
              <div>
                <div className="text-sm font-bold text-[#0B3D2E] font-serif">Al-Safwa Standard</div>
                <div className="text-xs text-[#17221D]/70">Pure Milk Butterfat Only</div>
              </div>
            </div>

          </div>

          {/* Right Column: Story & Quality Values */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0B3D2E]/10 border border-[#C9A227]/40 text-[#0B3D2E] text-xs font-semibold uppercase tracking-widest">
              <HeartHandshake className="w-3.5 h-3.5 text-[#C9A227]" />
              <span>Our Story & Philosophy</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3D2E] tracking-tight">
              Tradition You Can Taste
            </h2>

            <div className="space-y-4 text-[#17221D]/85 text-base sm:text-lg font-light leading-relaxed">
              <p>
                At <strong className="font-semibold text-[#0B3D2E]">Al-Safwa</strong>, our journey began with a simple yet uncompromising conviction: every Pakistani family deserves genuine, wholesome, and uncompromised pure desi ghee.
              </p>
              
              <p>
                We honor time-tested heritage practices by procuring fresh dairy milk from healthy, grass-fed livestock, churning real cultured butter, and slowly clarifying it at measured temperatures to gently isolate the golden liquid gold.
              </p>

              <p className="text-sm sm:text-base">
                By uniting timeless culinary traditions with modern food-safety standards and strict hygiene controls, Al-Safwa delivers an unmistakably rich taste, authentic danedaar grain, and uplifting aroma in every single pack.
              </p>
            </div>

            {/* Core Pillars */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#0B3D2E]/10 flex items-center justify-center text-[#0B3D2E] flex-shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 text-[#C9A227]" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#0B3D2E]">Authentic Cultural Roots</h4>
                  <p className="text-xs text-[#17221D]/75">Crafted for traditional Pakistani breakfast parathas, aromatic gravies, and heritage desserts.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#0B3D2E]/10 flex items-center justify-center text-[#0B3D2E] flex-shrink-0 mt-0.5">
                  <Flame className="w-3.5 h-3.5 text-[#C9A227]" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#0B3D2E]">No Industrial Shortcuts</h4>
                  <p className="text-xs text-[#17221D]/75">Never treated with bleaching agents, artificial flavor boosters, or palm extracts.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#0B3D2E]/10 flex items-center justify-center text-[#0B3D2E] flex-shrink-0 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C9A227]" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#0B3D2E]">Hygienic Modern Packing</h4>
                  <p className="text-xs text-[#17221D]/75">Bottled in sterilized environments to preserve freshness right to your dining table.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
