import React from 'react';
import { Milk, Sparkles, Factory, PackageCheck, Truck, ShieldCheck } from 'lucide-react';

export const QualitySection: React.FC = () => {
  const qualitySteps = [
    {
      step: '01',
      title: 'Carefully Selected Ingredients',
      description: 'Pure, fresh whole milk sourced from grass-fed cattle with strict screening against synthetic hormones and adulteration.',
      icon: Milk,
    },
    {
      step: '02',
      title: 'Hygienic Preparation',
      description: 'Sterilized dairy preparation zones, stainless steel churners, and filtered water ensure pristine hygiene throughout processing.',
      icon: Sparkles,
    },
    {
      step: '03',
      title: 'Quality-Focused Production',
      description: 'Simmered gently in micro-batches under measured heat to develop natural antioxidants, clean butterfat, and golden danedaar grains.',
      icon: Factory,
    },
    {
      step: '04',
      title: 'Secure Packaging',
      description: 'Sealed airtight in food-grade glass jars and heavy-gauge canisters with tamper-evident seals to safeguard moisture and aroma.',
      icon: PackageCheck,
    },
    {
      step: '05',
      title: 'Fresh Delivery',
      description: 'Dispatched in shock-absorbent protective transit boxes, reaching your kitchen fresh, untampered, and ready to enjoy.',
      icon: Truck,
    },
  ];

  return (
    <section id="quality" className="py-16 sm:py-20 lg:py-24 bg-[#0B3D2E] text-[#F8F4EA] relative overflow-hidden">
      
      {/* Subtle Background Geometry */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="w-full h-full bg-[radial-gradient(#C9A227_1px,transparent_1px)] [background-size:24px_24px]"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/40 text-[#C9A227] text-xs font-semibold uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Uncompromising Purity Standards</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#F8F4EA] tracking-tight">
            Quality You Can Trust
          </h2>

          <p className="text-base sm:text-lg text-[#F8F4EA]/80 font-light leading-relaxed">
            Every drop of Al-Safwa Pure Ghee represents our unyielding dedication to food safety, hygiene, and authentic culinary integrity.
          </p>
        </div>

        {/* 5 Quality Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {qualitySteps.map((item, index) => {
            const IconComp = item.icon;
            return (
              <div
                key={index}
                className="relative bg-[#07261D]/80 rounded-2xl p-6 border border-[#C9A227]/30 hover:border-[#C9A227] transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 shadow-lg"
              >
                <div>
                  {/* Step Number & Gold Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#C9A227]/20 border border-[#C9A227]/40 text-[#C9A227] flex items-center justify-center group-hover:bg-[#C9A227] group-hover:text-[#0B3D2E] transition-colors duration-300">
                      <IconComp className="w-6 h-6 stroke-[1.75]" />
                    </div>
                    <span className="font-serif text-sm font-bold text-[#C9A227]/60 group-hover:text-[#C9A227] transition-colors">
                      {item.step}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold font-serif text-[#F8F4EA] mb-2 group-hover:text-[#C9A227] transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-[#F8F4EA]/75 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                {/* Bottom line accent */}
                <div className="mt-5 pt-3 border-t border-[#C9A227]/20 flex items-center justify-between text-[11px] text-[#C9A227]">
                  <span>Step {index + 1} of 5</span>
                  <span>Verified</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quality Banner Footer */}
        <div className="mt-12 text-center bg-[#07261D]/60 rounded-2xl p-6 border border-[#C9A227]/20 max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm text-[#F8F4EA]/80">
            <strong className="text-[#C9A227]">Al-Safwa Standard:</strong> No artificial colors, no palm oils, and no synthetic fragrances. Just 100% pure clarified butterfat.
          </p>
        </div>

      </div>
    </section>
  );
};
