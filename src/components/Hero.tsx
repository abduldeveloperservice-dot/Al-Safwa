import React from 'react';
import { ArrowRight, ShieldCheck, Sparkles, CheckCircle2, Award, HeartHandshake } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface HeroProps {
  onOrderNow: () => void;
  onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOrderNow, onExplore }) => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#0B3D2E] via-[#0D4635] to-[#082F23] text-[#F8F4EA] pt-10 pb-16 lg:pt-16 lg:pb-24"
    >
      {/* Background Decorative Pattern & Glows */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="heritage-pattern" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M30 0 L60 30 L30 60 L0 30 Z" fill="none" stroke="#C9A227" strokeWidth="0.75" />
              <circle cx="30" cy="30" r="3" fill="#C9A227" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#heritage-pattern)" />
        </svg>
      </div>
      
      {/* Golden Atmospheric Radial Glow */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#C9A227]/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#125742]/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text Content & CTAs */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            
            {/* Trust Badge / Tagline */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/40 text-[#C9A227] text-xs sm:text-sm font-medium tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{siteConfig.brand.trustBadge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] text-[#F8F4EA] font-serif tracking-tight">
              Pure Ghee.{' '}
              <span className="block mt-1 sm:mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#F7E198] via-[#C9A227] to-[#DFBE52]">
                Pure Tradition.
              </span>{' '}
              <span className="block mt-1 sm:mt-2">Pure Al-Safwa.</span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-base sm:text-lg md:text-xl text-[#F8F4EA]/85 font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {siteConfig.brand.heroSubheadline}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                id="hero-order-now-cta"
                onClick={onOrderNow}
                className="w-full sm:w-auto px-8 py-4 rounded-full font-semibold text-base text-[#0B3D2E] bg-gradient-to-r from-[#C9A227] via-[#E6CA6B] to-[#C9A227] hover:shadow-xl hover:shadow-[#C9A227]/30 hover:brightness-105 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-3 group"
              >
                <span>Order Now</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                id="hero-explore-ghee-cta"
                onClick={onExplore}
                className="w-full sm:w-auto px-7 py-4 rounded-full font-medium text-base text-[#F8F4EA] bg-[#F8F4EA]/10 hover:bg-[#F8F4EA]/20 border border-[#C9A227]/40 hover:border-[#C9A227] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
              >
                <span>Explore Our Ghee</span>
              </button>
            </div>

            {/* Key Purity Signals */}
            <div className="pt-4 border-t border-[#C9A227]/20 grid grid-cols-3 gap-3 sm:gap-6 text-left">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#C9A227] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-[#F8F4EA]">100% Unadulterated</h4>
                  <p className="text-[11px] sm:text-xs text-[#F8F4EA]/60 hidden sm:block">Zero preservatives or chemicals</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Award className="w-5 h-5 text-[#C9A227] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-[#F8F4EA]">Danedaar Grain</h4>
                  <p className="text-[11px] sm:text-xs text-[#F8F4EA]/60 hidden sm:block">Traditional granular texture</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <HeartHandshake className="w-5 h-5 text-[#C9A227] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-[#F8F4EA]">Direct Delivery</h4>
                  <p className="text-[11px] sm:text-xs text-[#F8F4EA]/60 hidden sm:block">Safe nationwide dispatch</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Product Photography */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Ambient Backing Glow */}
            <div className="relative w-full max-w-md">
              
              {/* Outer Golden Border Frame */}
              <div className="relative rounded-3xl p-2 bg-gradient-to-b from-[#C9A227]/50 via-[#C9A227]/20 to-transparent shadow-2xl">
                <div className="relative rounded-2xl overflow-hidden bg-[#07261D] aspect-[4/3] sm:aspect-[16/11]">
                  <img
                    src={siteConfig.images.hero}
                    alt="Al-Safwa Pure Desi Ghee premium jar with golden aroma"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Subtle overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B3D2E]/70 via-transparent to-black/10"></div>
                </div>
              </div>

              {/* Floating Verified Quality Badge */}
              <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-[#0B3D2E] border border-[#C9A227] rounded-2xl p-3.5 shadow-xl flex items-center gap-3 backdrop-blur-md">
                <div className="w-10 h-10 rounded-full bg-[#C9A227]/20 flex items-center justify-center text-[#C9A227] flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-[#C9A227] font-semibold tracking-wider uppercase">Authentic Taste</div>
                  <div className="text-sm font-bold text-[#F8F4EA]">Grass-Fed Dairy Butter</div>
                </div>
              </div>

              {/* Floating Price Tag / Starter Highlight */}
              <div className="absolute -top-4 -right-4 sm:-right-6 bg-gradient-to-br from-[#C9A227] to-[#B88F18] text-[#0B3D2E] rounded-2xl p-3 shadow-lg flex flex-col text-center">
                <span className="text-[10px] uppercase font-bold tracking-wider">Starting at</span>
                <span className="text-base font-black">PKR 2,500</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
