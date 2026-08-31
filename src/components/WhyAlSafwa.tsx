import React from 'react';
import { Sparkles, Utensils, Award, Truck, CheckCircle, ShieldCheck } from 'lucide-react';

export const WhyAlSafwa: React.FC = () => {
  const features = [
    {
      id: 'pure',
      title: '100% Pure',
      subtitle: 'Quality-focused pure ghee',
      description: 'Produced exclusively from natural grass-fed butterfat without any vegetable oils, starch, synthetic aromas, or artificial preservatives.',
      icon: Sparkles,
      tag: 'Zero Additives',
    },
    {
      id: 'taste',
      title: 'Rich Traditional Taste',
      subtitle: 'Made to deliver authentic taste',
      description: 'Slow-simmered in small batches following timeless heritage methods to develop a distinct golden granular (danedaar) texture and soothing aroma.',
      icon: Utensils,
      tag: 'Danedaar Texture',
    },
    {
      id: 'quality',
      title: 'Premium Quality',
      subtitle: 'Carefully selected ingredients & standards',
      description: 'Every batch undergoes rigorous quality inspection for moisture, clarity, and consistency before being packed in food-grade sealed containers.',
      icon: Award,
      tag: 'Lab Inspected',
    },
    {
      id: 'delivery',
      title: 'Home Delivery',
      subtitle: 'Convenient delivery to your doorstep',
      description: 'Enjoy hassle-free home delivery straight to your doorstep across Karachi, Lahore, Islamabad, and all cities throughout Pakistan.',
      icon: Truck,
      tag: 'Across Pakistan',
    },
  ];

  return (
    <section id="why-us" className="py-16 sm:py-20 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0B3D2E]/10 border border-[#C9A227]/40 text-[#0B3D2E] text-xs font-semibold uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>The Al-Safwa Promise</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3D2E] tracking-tight">
            Why Choose Al-Safwa
          </h2>

          <p className="text-base sm:text-lg text-[#17221D]/80 font-light leading-relaxed">
            We are dedicated to reviving the pure, authentic taste of genuine desi ghee that Pakistani households have cherished across generations.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={feature.id}
                className="group relative bg-[#F8F4EA]/50 rounded-3xl p-6 sm:p-7 border border-[#E8DEC8] hover:border-[#C9A227] hover:bg-[#F8F4EA] transition-all duration-300 shadow-xs hover:shadow-lg flex flex-col justify-between"
              >
                <div>
                  {/* Top Bar with Icon and Tag */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-13 h-13 rounded-2xl bg-[#0B3D2E] text-[#C9A227] p-3 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
                      <IconComponent className="w-6 h-6 stroke-[1.75]" />
                    </div>
                    <span className="text-[11px] font-semibold text-[#0B3D2E] bg-white/90 border border-[#E8DEC8] px-2.5 py-0.5 rounded-full">
                      {feature.tag}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-xl font-bold font-serif text-[#0B3D2E] mb-1.5 group-hover:text-[#07261D] transition-colors">
                    {feature.title}
                  </h3>
                  
                  <div className="text-xs font-semibold text-[#C9A227] uppercase tracking-wider mb-3">
                    {feature.subtitle}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#17221D]/75 font-light leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom subtle check indicator */}
                <div className="mt-6 pt-4 border-t border-[#E8DEC8]/60 flex items-center gap-1.5 text-xs text-[#0B3D2E] font-medium">
                  <CheckCircle className="w-4 h-4 text-[#C9A227]" />
                  <span>Guaranteed Authenticity</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
