import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark' | 'gold';
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ variant = 'light', className = '', size = 'md' }) => {
  const isLight = variant === 'light';
  
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl md:text-2xl',
    lg: 'text-3xl md:text-4xl',
  };

  const crestSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  };

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Brand Crest Icon */}
      <div className={`relative flex items-center justify-center rounded-full bg-gradient-to-br from-[#C9A227] via-[#E4C765] to-[#9E7D17] p-[1.5px] shadow-sm flex-shrink-0 ${crestSizes[size]}`}>
        <div className="w-full h-full rounded-full bg-[#0B3D2E] flex items-center justify-center text-[#C9A227]">
          {/* Drop / Leaf / Heritage Motif */}
          <svg viewBox="0 0 24 24" className="w-3/5 h-3/5 fill-current" stroke="currentColor" strokeWidth="0.5">
            <path d="M12 2.5C12 2.5 6 9.5 6 15C6 18.3 8.7 21 12 21C15.3 21 18 18.3 18 15C18 9.5 12 2.5 12 2.5Z" fill="url(#goldGrad)" opacity="0.9" />
            <path d="M12 7C12 7 9 11.5 9 15C9 16.7 10.3 18 12 18C13.7 18 15 16.7 15 15C15 11.5 12 7 12 7Z" fill="#0B3D2E" />
            <circle cx="12" cy="14" r="1.5" fill="#E4C765" />
            <defs>
              <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5DC86" />
                <stop offset="100%" stopColor="#B88F18" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Typography */}
      <div className="flex flex-col text-left">
        <div className="flex items-center gap-1.5">
          <span className={`font-serif tracking-wider font-bold ${sizeClasses[size]} ${isLight ? 'text-[#F8F4EA]' : 'text-[#0B3D2E]'}`}>
            AL-SAFWA
          </span>
          <span className="text-[10px] px-1.5 py-0.5 rounded font-serif uppercase tracking-widest bg-[#C9A227]/20 text-[#C9A227] font-semibold border border-[#C9A227]/30">
            الصفوة
          </span>
        </div>
        <span className={`text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-medium ${isLight ? 'text-[#C9A227]' : 'text-[#0B3D2E]/80'}`}>
          Pure Desi Ghee
        </span>
      </div>
    </div>
  );
};
