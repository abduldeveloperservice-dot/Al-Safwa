import React, { useState } from 'react';
import { CartItem } from '../types';
import { siteConfig } from '../config/siteConfig';
import { X, Trash2, ShoppingBag, ArrowRight, MessageCircle, Truck, CheckCircle2, Building2 } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) => {
  const [selectedCityOption, setSelectedCityOption] = useState<string>('Bahawalpur');
  const [customCityName, setCustomCityName] = useState<string>('');

  if (!isOpen) return null;

  const isOtherCity = selectedCityOption === 'Other City / Town';
  const effectiveCity = isOtherCity ? (customCityName.trim() || 'Other City / Town') : selectedCityOption;

  const subtotalPKR = cartItems.reduce(
    (sum, item) => sum + item.product.pricePKR * item.quantity,
    0
  );

  const deliveryFee = siteConfig.delivery.getDeliveryFee(effectiveCity);
  const isFreeDelivery = deliveryFee === 0;
  const grandTotalPKR = subtotalPKR + deliveryFee;

  const handleWhatsAppCheckout = () => {
    if (cartItems.length === 0) return;

    let itemsList = cartItems
      .map(
        (item, idx) =>
          `${idx + 1}. *${item.product.name}* (${item.product.weight}) x ${item.quantity} = Rs. ${(
            item.product.pricePKR * item.quantity
          ).toLocaleString()} PKR`
      )
      .join('\n');

    const deliveryMsg = isFreeDelivery
      ? 'FREE (Bahawalpur Special Offer)'
      : `Rs. ${deliveryFee} PKR`;

    const msg = `*Al-Safwa Pure Dairy - Cart Order Inquiry*
--------------------------------
${itemsList}
--------------------------------
*Items Subtotal:* Rs. ${subtotalPKR.toLocaleString()} PKR
*Destination City:* ${effectiveCity}
*Delivery Charges:* ${deliveryMsg}
*Estimated Grand Total:* Rs. ${grandTotalPKR.toLocaleString()} PKR
--------------------------------
Please confirm order availability and dispatch schedule. Thank you!`;

    const url = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div
      id="cart-drawer-backdrop"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end"
      onClick={onClose}
    >
      <div
        id="cart-drawer-panel"
        className="w-full max-w-md bg-[#F8F4EA] h-full flex flex-col justify-between shadow-2xl border-l-2 border-[#C9A227]/30"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-6 bg-[#0B3D2E] text-[#F8F4EA] flex items-center justify-between border-b border-[#C9A227]/30">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#C9A227]" />
            <h3 className="text-lg font-bold font-serif">Your Cart</h3>
            <span className="text-xs bg-[#C9A227] text-[#0B3D2E] font-bold px-2 py-0.5 rounded-full">
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close cart drawer"
            className="p-1 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#0B3D2E]/10 text-[#0B3D2E] flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8 text-[#C9A227]" />
              </div>
              <h4 className="text-lg font-bold text-[#0B3D2E] font-serif">Your cart is empty</h4>
              <p className="text-xs text-[#17221D]/70 max-w-xs mx-auto">
                Add our pure desi ghee jars or canisters to enjoy rich traditional flavor.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full font-semibold text-xs text-[#0B3D2E] bg-[#C9A227] hover:bg-[#E4C765] shadow transition-colors"
              >
                Browse Our Ghee
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-white rounded-2xl p-4 border border-[#E8DEC8] shadow-xs flex items-center gap-3.5"
                >
                  {/* Thumbnail */}
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#F8F4EA] p-1 flex-shrink-0 border border-[#E8DEC8]">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h5 className="text-sm font-bold text-[#0B3D2E] truncate font-serif">
                      {item.product.name}
                    </h5>
                    <div className="text-xs text-[#17221D]/60 mb-1">
                      Pack: {item.product.weight}
                    </div>
                    <div className="text-xs font-extrabold text-[#0B3D2E]">
                      Rs. {(item.product.pricePKR * item.quantity).toLocaleString()} PKR
                    </div>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex flex-col items-end gap-1.5">
                    <div className="flex items-center border border-[#C9A227]/40 rounded-full bg-[#F8F4EA] overflow-hidden">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, -1)}
                        className="w-6 h-6 flex items-center justify-center text-xs font-bold text-[#0B3D2E] hover:bg-white"
                      >
                        -
                      </button>
                      <span className="w-6 text-center text-xs font-bold text-[#0B3D2E]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, 1)}
                        className="w-6 h-6 flex items-center justify-center text-xs font-bold text-[#0B3D2E] hover:bg-white"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-gray-400 hover:text-red-600 p-1 text-xs"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer & Checkout */}
        {cartItems.length > 0 && (
          <div className="p-5 sm:p-6 bg-white border-t border-[#E8DEC8] space-y-3.5">
            
            {/* Delivery Destination City Selector */}
            <div className="bg-[#F8F4EA] p-3 rounded-2xl border border-[#E8DEC8] space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-[#0B3D2E]">
                <span className="flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#C9A227]" />
                  <span>Delivery Destination</span>
                </span>
                {isFreeDelivery ? (
                  <span className="text-[11px] font-bold text-[#0B3D2E] bg-[#52DF8F]/30 px-2 py-0.5 rounded-md">
                    🎉 Free Delivery
                  </span>
                ) : (
                  <span className="text-[11px] text-[#0B3D2E] bg-[#C9A227]/20 px-2 py-0.5 rounded-md font-medium">
                    Rs. 250 Delivery
                  </span>
                )}
              </div>

              <select
                value={selectedCityOption}
                onChange={(e) => setSelectedCityOption(e.target.value)}
                className="w-full text-xs py-2 px-3 rounded-xl bg-white border border-[#E8DEC8] text-[#0B3D2E] font-medium focus:outline-none focus:ring-1 focus:ring-[#C9A227]"
              >
                {siteConfig.delivery.cities.map((c) => (
                  <option key={c} value={c}>
                    {c} {c.toLowerCase() === 'bahawalpur' ? '(Free Delivery)' : '(+Rs. 250 Delivery)'}
                  </option>
                ))}
                <option value="Other City / Town">Other City / Town (+Rs. 250 Delivery)</option>
              </select>

              {isOtherCity && (
                <div className="pt-1 space-y-1 animate-fadeIn">
                  <input
                    type="text"
                    value={customCityName}
                    onChange={(e) => setCustomCityName(e.target.value)}
                    placeholder="Type city or town name..."
                    className="w-full text-xs py-2 px-3 rounded-xl bg-white border-2 border-[#C9A227] text-[#0B3D2E] placeholder-gray-400 font-medium focus:outline-none focus:ring-1 focus:ring-[#C9A227]"
                    autoFocus
                  />
                </div>
              )}
            </div>

            {/* Price Breakdown */}
            <div className="space-y-1.5 border-b border-[#E8DEC8] pb-3 text-xs">
              <div className="flex justify-between text-[#17221D]/75">
                <span>Items Subtotal:</span>
                <span className="font-semibold text-[#0B3D2E]">Rs. {subtotalPKR.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-[#17221D]/75">
                <span>Delivery Charges:</span>
                {isFreeDelivery ? (
                  <span className="font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded text-[11px]">
                    FREE (Bahawalpur)
                  </span>
                ) : (
                  <span className="font-semibold text-[#0B3D2E]">Rs. {deliveryFee.toLocaleString()}</span>
                )}
              </div>
              <div className="flex items-baseline justify-between pt-1 border-t border-[#E8DEC8]/50">
                <span className="text-sm font-bold text-[#0B3D2E]">Total Amount:</span>
                <div className="text-xl font-extrabold text-[#0B3D2E] font-serif">
                  Rs. {grandTotalPKR.toLocaleString()} <span className="text-xs text-gray-500 font-sans">PKR</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5">
              <button
                onClick={() => {
                  onClose();
                  onCheckout();
                }}
                className="w-full py-3.5 px-4 rounded-full font-bold text-sm text-[#0B3D2E] bg-gradient-to-r from-[#C9A227] via-[#E4C765] to-[#C9A227] shadow-md hover:brightness-105 transition-all flex items-center justify-center gap-2"
              >
                <span>Proceed to Order Form</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleWhatsAppCheckout}
                className="w-full py-3 px-4 rounded-full font-medium text-xs text-white bg-[#25D366] hover:bg-[#20bd5a] transition-colors flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Instant Checkout via WhatsApp</span>
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};
