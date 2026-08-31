import React, { useState } from 'react';
import { CustomerOrder } from '../types';
import { siteConfig } from '../config/siteConfig';
import { CheckCircle2, MessageCircle, Truck, Package, X, Phone, Copy, Check } from 'lucide-react';

interface OrderSuccessModalProps {
  order: CustomerOrder | null;
  onClose: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({ order, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!order) return null;

  const handleCopyOrderId = () => {
    if (order?.orderId) {
      navigator.clipboard.writeText(order.orderId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const paymentLabel =
    order.paymentMethod === 'cod'
      ? 'Cash on Delivery (COD)'
      : order.paymentMethod === 'bank_transfer'
      ? 'Direct Bank Transfer'
      : 'Confirmed on WhatsApp';

  const isFreeDelivery = (order.deliveryChargesPKR ?? siteConfig.delivery.getDeliveryFee(order.city)) === 0;
  const deliveryFee = order.deliveryChargesPKR ?? siteConfig.delivery.getDeliveryFee(order.city);
  const subtotal = order.subtotalPKR ?? order.items.reduce((sum, item) => sum + item.pricePKR * item.quantity, 0);

  const handleOpenWhatsApp = () => {
    const deliveryText = isFreeDelivery ? 'FREE (Bahawalpur Special)' : `Rs. ${deliveryFee} PKR`;

    const msg = `*Al-Safwa Order Confirmation #${order.orderId}*
--------------------------------
*Customer:* ${order.customerName}
*Phone:* ${order.phone}
*City:* ${order.city}
*Address:* ${order.address}
*Items:* ${order.items.map((i) => `${i.productName} (${i.weight}) x ${i.quantity}`).join(', ')}
*Subtotal:* Rs. ${subtotal.toLocaleString()} PKR
*Delivery Charges:* ${deliveryText}
*Total Payable:* Rs. ${order.totalPricePKR.toLocaleString()} PKR
*Payment:* ${paymentLabel}
--------------------------------
Please confirm dispatch and share tracking details.`;

    const url = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div
      id="order-success-modal-backdrop"
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="order-success-modal"
        className="relative bg-[#F8F4EA] rounded-2xl sm:rounded-3xl max-w-sm sm:max-w-md w-full p-4 sm:p-6 border-2 border-[#C9A227] shadow-2xl space-y-3.5 my-auto max-h-[92vh] overflow-y-auto text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3 right-3 p-1.5 rounded-full text-[#17221D]/60 hover:text-[#0B3D2E] hover:bg-[#E8DEC8] transition-colors"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Celebration Header */}
        <div className="text-center space-y-1.5 pt-1">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0B3D2E] text-[#C9A227] flex items-center justify-center mx-auto shadow-md border border-[#C9A227]">
            <CheckCircle2 className="w-6 h-6 sm:w-7 sm:h-7" />
          </div>
          
          <h3 className="text-lg sm:text-xl font-bold font-serif text-[#0B3D2E]">
            Order Placed Successfully!
          </h3>
          
          <p className="text-xs text-[#17221D]/80">
            Shukriya <strong className="text-[#0B3D2E] font-semibold">{order.customerName}</strong> for ordering from Al-Safwa Pure Dairy.
          </p>

          {/* Compact Order ID Card */}
          <div className="mt-2.5 p-2.5 sm:p-3 rounded-xl bg-white border border-[#C9A227] shadow-xs flex flex-col items-center justify-center space-y-1.5">
            <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#C9A227]">
              Official Order ID
            </span>
            
            <div className="flex items-center justify-center gap-2">
              <span className="text-lg sm:text-xl font-black font-mono tracking-wider text-[#0B3D2E] select-all bg-[#0B3D2E]/5 px-2.5 py-0.5 rounded-lg border border-[#0B3D2E]/15">
                #{order.orderId}
              </span>
              
              <button
                onClick={handleCopyOrderId}
                type="button"
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1 shadow-xs ${
                  copied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#0B3D2E] text-[#C9A227] hover:bg-[#07261D] active:scale-95'
                }`}
                title="Click to copy Order ID"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-[11px] font-medium text-[#0B3D2E]/85 flex items-center justify-center gap-1 text-center">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C9A227]"></span>
              <span>Copy order ID to track your parcel anytime</span>
            </p>
          </div>
        </div>

        {/* Compact Order Details Card */}
        <div className="bg-white rounded-xl p-3 sm:p-4 border border-[#E8DEC8] space-y-1.5 text-xs">
          <div className="flex items-center justify-between border-b border-[#E8DEC8]/70 pb-1.5">
            <span className="text-[#17221D]/70">Location / City:</span>
            <span className="font-semibold text-[#0B3D2E]">{order.city}</span>
          </div>

          <div className="flex items-center justify-between border-b border-[#E8DEC8]/70 pb-1.5">
            <span className="text-[#17221D]/70">Phone:</span>
            <span className="font-semibold text-[#0B3D2E]">{order.phone}</span>
          </div>

          <div className="flex items-center justify-between border-b border-[#E8DEC8]/70 pb-1.5">
            <span className="text-[#17221D]/70">Payment:</span>
            <span className="font-semibold text-[#0B3D2E]">{paymentLabel}</span>
          </div>

          <div className="py-1 space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#C9A227]">Items:</div>
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between text-[11px] sm:text-xs">
                <span className="truncate pr-2">{item.productName} ({item.weight}) x {item.quantity}</span>
                <span className="font-semibold shrink-0">Rs. {(item.pricePKR * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-[#E8DEC8]/70 pt-1.5 text-xs">
            <span className="text-[#17221D]/70">Delivery Fee:</span>
            {isFreeDelivery ? (
              <span className="font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded text-[10px]">
                FREE (Bahawalpur)
              </span>
            ) : (
              <span className="font-semibold text-[#0B3D2E]">Rs. {deliveryFee.toLocaleString()}</span>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-[#0B3D2E]/20 pt-2 font-bold text-[#0B3D2E]">
            <span className="text-xs sm:text-sm">Total Payable:</span>
            <span className="text-sm sm:text-base font-serif text-[#0B3D2E]">Rs. {order.totalPricePKR.toLocaleString()} PKR</span>
          </div>
        </div>

        {/* Compact Delivery Dispatch Note */}
        <div className="bg-[#0B3D2E]/5 rounded-xl p-2.5 border border-[#C9A227]/30 flex items-center gap-2 text-[11px] text-[#0B3D2E]">
          <Truck className="w-4 h-4 text-[#C9A227] shrink-0" />
          <span>Our team will contact you on WhatsApp / call before dispatching fresh dairy products.</span>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-1">
          <button
            onClick={handleOpenWhatsApp}
            className="w-full py-2.5 px-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#25D366] hover:bg-[#20bd5a] shadow-xs transition-all flex items-center justify-center gap-1.5"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </button>

          <button
            onClick={onClose}
            className="w-full py-2 px-3 rounded-xl font-semibold text-xs text-[#0B3D2E] bg-white border border-[#E8DEC8] hover:bg-[#F8F4EA] transition-colors"
          >
            Continue Browsing
          </button>
        </div>

      </div>
    </div>
  );
};
