import React, { useState } from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { ProductModal } from './ProductModal';
import { Sparkles, ShieldCheck, Flame, Leaf } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface ProductSectionProps {
  onAddToCart: (product: Product, quantity: number) => void;
  onDirectOrder: (product: Product, quantity: number) => void;
}

export const ProductSection: React.FC<ProductSectionProps> = ({
  onAddToCart,
  onDirectOrder,
}) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <section id="products" className="py-16 sm:py-20 lg:py-24 bg-[#F8F4EA] relative">
      
      {/* Decorative Top Separator Motif */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0B3D2E]/10 border border-[#C9A227]/40 text-[#0B3D2E] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>100% Pure Traditional Dairy</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3D2E] tracking-tight">
            Our Pure Cream & Desi Butter
          </h2>

          <p className="text-base sm:text-lg text-[#17221D]/80 font-light leading-relaxed">
            Prepared from pure grass-fed milk, naturally fresh, rich in wholesome nutrition, authentic aroma, and traditional goodness. Select your favorite product below to order directly.
          </p>

          {/* Quick Filter / Quality Bar */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 pt-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#0B3D2E] bg-white px-3 py-1.5 rounded-full border border-[#E8DEC8] shadow-xs">
              <Leaf className="w-3.5 h-3.5 text-[#0B3D2E]" /> No Preservatives
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#0B3D2E] bg-white px-3 py-1.5 rounded-full border border-[#E8DEC8] shadow-xs">
              <Flame className="w-3.5 h-3.5 text-[#C9A227]" /> Traditional Slow Simmer
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#0B3D2E] bg-white px-3 py-1.5 rounded-full border border-[#E8DEC8] shadow-xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0B3D2E]" /> Food-Grade Airtight Pack
            </span>
          </div>
        </div>

        {/* Responsive Product Grid (2 columns on mobile, 2 columns on desktop centered) */}
        <div className="max-w-4xl mx-auto grid grid-cols-2 gap-3 sm:gap-8">
          {siteConfig.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onDirectOrder={onDirectOrder}
              onQuickView={(p) => setSelectedProduct(p)}
            />
          ))}
        </div>

        {/* Custom bulk / wholesale inquiry banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-white border border-[#E8DEC8] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-bold font-serif text-[#0B3D2E]">Need Custom Weight or Wedding Catering Orders?</h4>
            <p className="text-sm text-[#17221D]/75">We provide customized bulk tins for restaurants, confectioners, and celebratory gift packages.</p>
          </div>
          <a
            href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent('Assalam-o-Alaikum Al-Safwa Team, I want to inquire about bulk/custom order of Pure Ghee.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#0B3D2E] bg-[#C9A227]/20 hover:bg-[#C9A227] hover:text-[#0B3D2E] border border-[#C9A227] transition-colors whitespace-nowrap"
          >
            Inquire Bulk on WhatsApp
          </a>
        </div>

      </div>

      {/* Quick View Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={onAddToCart}
          onDirectOrder={onDirectOrder}
        />
      )}
    </section>
  );
};
