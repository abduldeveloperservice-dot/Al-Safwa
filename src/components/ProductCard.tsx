import React, { useState } from 'react';
import { Product } from '../types';
import { ShoppingBag, ArrowRight, Eye, Check, Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
  onDirectOrder: (product: Product, quantity: number) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onDirectOrder,
  onQuickView,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [isAddedRecently, setIsAddedRecently] = useState(false);

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 1800);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden border border-[#E8DEC8] hover:border-[#C9A227]/70 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
    >
      {/* Top Media Container */}
      <div className="relative bg-[#F8F4EA]/60 p-2.5 sm:p-5 overflow-hidden border-b border-[#E8DEC8]/60">
        
        {/* Badge */}
        {product.badge && (
          <span className="absolute top-2 left-2 sm:top-4 sm:left-4 z-10 bg-[#0B3D2E] text-[#C9A227] text-[9px] sm:text-[11px] font-bold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full border border-[#C9A227]/40 shadow-xs">
            {product.badge}
          </span>
        )}

        {/* Quick View Button */}
        <button
          onClick={() => onQuickView(product)}
          aria-label={`Quick view ${product.name}`}
          className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/90 hover:bg-white text-[#0B3D2E] hover:text-[#C9A227] shadow flex items-center justify-center transition-all duration-200 opacity-90 group-hover:opacity-100"
        >
          <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>

        {/* Image */}
        <div 
          onClick={() => onDirectOrder(product, quantity)}
          className="relative aspect-square w-full max-w-[240px] mx-auto overflow-hidden rounded-xl sm:rounded-2xl bg-white p-1.5 sm:p-2 shadow-inner cursor-pointer"
          title={`Click to order ${product.name}`}
        >
          <img
            src={product.image}
            alt={`${product.name} ${product.weight}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-lg sm:rounded-xl group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Weight Pill */}
        <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-4 bg-[#0B3D2E]/90 text-[#F8F4EA] text-[10px] sm:text-xs font-semibold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md backdrop-blur-sm shadow-xs">
          {product.weight}
        </div>
      </div>

      {/* Content Body */}
      <div className="p-3 sm:p-5 lg:p-6 flex-1 flex flex-col justify-between space-y-3 sm:space-y-4">
        
        <div className="space-y-1.5 sm:space-y-2">
          {/* Rating */}
          <div className="flex items-center gap-1 text-[#C9A227]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" />
            ))}
            <span className="text-[10px] sm:text-xs text-[#17221D]/60 ml-0.5 sm:ml-1 font-medium truncate">5.0</span>
          </div>

          {/* Product Title */}
          <h3 
            onClick={() => onDirectOrder(product, quantity)}
            className="text-sm sm:text-lg lg:text-xl font-bold text-[#0B3D2E] font-serif leading-snug line-clamp-2 cursor-pointer hover:text-[#C9A227] transition-colors"
            title={`Click to order ${product.name}`}
          >
            {product.name}
          </h3>

          {/* Short Description (Visible on larger screens / tablets) */}
          <p className="text-xs sm:text-sm text-[#17221D]/75 line-clamp-2 leading-relaxed font-light hidden sm:block">
            {product.description}
          </p>

          {/* Highlights */}
          <div className="hidden sm:flex flex-wrap gap-1.5 pt-1">
            {product.highlights.slice(0, 2).map((hl, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 text-[11px] bg-[#F8F4EA] text-[#0B3D2E] px-2 py-0.5 rounded font-medium border border-[#E8DEC8]"
              >
                <Check className="w-3 h-3 text-[#C9A227]" />
                {hl}
              </span>
            ))}
          </div>
        </div>

        {/* Price & Actions Area */}
        <div className="space-y-2.5 sm:space-y-4 pt-2.5 sm:pt-4 border-t border-[#E8DEC8]/60">
          
          {/* Price Breakdown */}
          <div className="flex items-center justify-between gap-1">
            <div className="min-w-0">
              <span className="text-[10px] sm:text-xs text-[#17221D]/60 block font-medium">Price</span>
              <div className="flex items-baseline gap-1 sm:gap-2">
                <span className="text-sm sm:text-xl lg:text-2xl font-extrabold text-[#0B3D2E] whitespace-nowrap">
                  Rs. {product.pricePKR.toLocaleString()}
                </span>
                {product.originalPricePKR && (
                  <span className="text-[10px] sm:text-xs text-gray-400 line-through hidden xs:inline sm:inline">
                    Rs. {product.originalPricePKR.toLocaleString()}
                  </span>
                )}
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="flex items-center border border-[#C9A227]/40 rounded-full bg-[#F8F4EA]/80 overflow-hidden shadow-xs shrink-0">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
                className="w-5 h-5 sm:w-8 sm:h-8 flex items-center justify-center font-bold text-xs sm:text-sm text-[#0B3D2E] hover:bg-white transition-colors"
              >
                -
              </button>
              <span className="w-5 sm:w-8 text-center text-[11px] sm:text-xs font-bold text-[#0B3D2E]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                aria-label="Increase quantity"
                className="w-5 h-5 sm:w-8 sm:h-8 flex items-center justify-center font-bold text-xs sm:text-sm text-[#0B3D2E] hover:bg-white transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2.5">
            <button
              id={`add-to-cart-btn-${product.id}`}
              onClick={handleAddToCart}
              className={`py-1.5 sm:py-2.5 px-2 sm:px-3 rounded-lg sm:rounded-xl font-semibold text-[11px] sm:text-xs md:text-sm flex items-center justify-center gap-1 sm:gap-1.5 transition-all duration-200 ${
                isAddedRecently
                  ? 'bg-[#0B3D2E] text-[#C9A227] border border-[#0B3D2E]'
                  : 'bg-white text-[#0B3D2E] border border-[#C9A227] hover:bg-[#F8F4EA]'
              }`}
            >
              {isAddedRecently ? (
                <>
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Added!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C9A227]" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            <button
              id={`order-now-btn-${product.id}`}
              onClick={() => onDirectOrder(product, quantity)}
              className="py-1.5 sm:py-2.5 px-2 sm:px-3 rounded-lg sm:rounded-xl font-semibold text-[11px] sm:text-xs md:text-sm text-[#0B3D2E] bg-gradient-to-r from-[#C9A227] via-[#E4C765] to-[#C9A227] hover:shadow-md hover:shadow-[#C9A227]/30 hover:brightness-105 active:scale-[0.98] flex items-center justify-center gap-1 sm:gap-1.5 transition-all"
            >
              <span>Order Now</span>
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
