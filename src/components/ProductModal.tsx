import React from 'react';
import { Product } from '../types';
import { X, Check, ShieldCheck, Sparkles, ShoppingBag, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onDirectOrder: (product: Product, quantity: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onDirectOrder,
}) => {
  const [quantity, setQuantity] = React.useState(1);

  React.useEffect(() => {
    setQuantity(1);
  }, [product]);

  if (!product) return null;

  return (
    <div
      id="product-quick-view-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="product-quick-view-modal"
        className="relative bg-[#F8F4EA] rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border-2 border-[#C9A227]/30 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-white text-[#0B3D2E] shadow-md transition-all duration-200"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Product Image */}
          <div className="relative bg-[#0B3D2E]/5 p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-[#E8DEC8]">
            <div className="relative w-full max-w-[280px] aspect-square rounded-2xl overflow-hidden bg-white shadow-inner p-2">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            {product.badge && (
              <span className="absolute top-6 left-6 bg-[#C9A227] text-[#0B3D2E] text-xs font-bold px-3 py-1 rounded-full shadow">
                {product.badge}
              </span>
            )}
          </div>

          {/* Right: Product Details & Purchase Form */}
          <div className="p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C9A227] uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Al-Safwa Quality Certified</span>
              </div>

              <h3 className="text-2xl font-bold text-[#0B3D2E] font-serif">
                {product.name} ({product.weight})
              </h3>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold text-[#0B3D2E]">
                  Rs. {product.pricePKR.toLocaleString()}
                </span>
                {product.originalPricePKR && (
                  <span className="text-base text-gray-400 line-through">
                    Rs. {product.originalPricePKR.toLocaleString()}
                  </span>
                )}
                <span className="text-xs bg-[#0B3D2E]/10 text-[#0B3D2E] px-2 py-0.5 rounded font-medium">
                  PKR
                </span>
              </div>

              <p className="text-sm text-[#17221D]/80 leading-relaxed">
                {product.description}
              </p>

              {/* Highlights */}
              <div className="space-y-1.5 pt-2">
                <h4 className="text-xs font-bold text-[#0B3D2E] uppercase tracking-wider">Key Highlights:</h4>
                {product.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-[#17221D]/90">
                    <Check className="w-3.5 h-3.5 text-[#C9A227]" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>

              {/* Best for */}
              <div className="bg-[#0B3D2E]/5 rounded-xl p-3 border border-[#C9A227]/20 text-xs text-[#0B3D2E]">
                <span className="font-semibold">Recommended for:</span> {product.bestFor}
              </div>
            </div>

            {/* Quantity Selector + Actions */}
            <div className="space-y-4 pt-4 border-t border-[#E8DEC8]">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#0B3D2E]">Quantity:</span>
                <div className="flex items-center border border-[#C9A227]/40 rounded-full bg-white overflow-hidden shadow-sm">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3.5 py-1 text-base font-bold text-[#0B3D2E] hover:bg-[#F8F4EA]"
                  >
                    -
                  </button>
                  <span className="px-4 py-1 text-sm font-bold text-[#0B3D2E] min-w-[36px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3.5 py-1 text-base font-bold text-[#0B3D2E] hover:bg-[#F8F4EA]"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    onAddToCart(product, quantity);
                    onClose();
                  }}
                  className="py-3 px-4 rounded-xl font-semibold text-sm text-[#0B3D2E] bg-white border border-[#C9A227] hover:bg-[#C9A227]/10 flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={() => {
                    onDirectOrder(product, quantity);
                    onClose();
                  }}
                  className="py-3 px-4 rounded-xl font-semibold text-sm text-[#0B3D2E] bg-gradient-to-r from-[#C9A227] via-[#E4C765] to-[#C9A227] hover:shadow-lg hover:shadow-[#C9A227]/25 flex items-center justify-center gap-2 transition-all"
                >
                  <span>Order Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#0B3D2E]/70 text-center">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C9A227]" />
                <span>100% Money-Back Purity Guarantee • Nationwide Dispatch</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
