import React, { useState, useEffect } from 'react';
import { Product, CustomerOrder } from '../types';
import { siteConfig } from '../config/siteConfig';
import { submitOrderToGoogleSheet } from '../services/orderService';
import { ShoppingBag, Send, ShieldCheck, CheckCircle2, Truck, Phone, User, MapPin, Building2, HelpCircle, MessageCircle, AlertCircle, RefreshCw, Sparkles } from 'lucide-react';

interface OrderDeliverySectionProps {
  initialProductId?: string;
  onOrderSuccess: (order: CustomerOrder) => void;
}

export const OrderDeliverySection: React.FC<OrderDeliverySectionProps> = ({
  initialProductId,
  onOrderSuccess,
}) => {
  const [selectedProductId, setSelectedProductId] = useState<string>(
    initialProductId || siteConfig.products[0].id
  );

  // Sync state whenever initialProductId changes from user clicking on Butter or Cream
  useEffect(() => {
    if (initialProductId) {
      setSelectedProductId(initialProductId);
    }
  }, [initialProductId]);
  const [quantity, setQuantity] = useState<number>(1);
  const [customerName, setCustomerName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [selectedCityOption, setSelectedCityOption] = useState<string>('Bahawalpur');
  const [customCityName, setCustomCityName] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [deliveryNotes, setDeliveryNotes] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bank_transfer' | 'whatsapp'>('cod');
  
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitMode, setSubmitMode] = useState<'direct' | 'whatsapp' | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isOtherCity = selectedCityOption === 'Other City / Town';
  const effectiveCity = isOtherCity ? (customCityName.trim() || 'Other City / Town') : selectedCityOption;

  const selectedProduct = siteConfig.products.find((p) => p.id === selectedProductId) || siteConfig.products[0];
  const subtotalPKR = selectedProduct.pricePKR * quantity;
  const deliveryChargesPKR = siteConfig.delivery.getDeliveryFee(effectiveCity);
  const isFreeDelivery = deliveryChargesPKR === 0;
  const totalPricePKR = subtotalPKR + deliveryChargesPKR;

  const validateForm = () => {
    if (!customerName.trim()) {
      setErrorMessage('Please enter your Customer Name.');
      return false;
    }
    if (!phone.trim()) {
      setErrorMessage('Please enter your active Phone / WhatsApp Number.');
      return false;
    }
    if (isOtherCity && !customCityName.trim()) {
      setErrorMessage('Please write your City or Town name in the box.');
      return false;
    }
    if (!address.trim()) {
      setErrorMessage('Please enter your complete Delivery Address.');
      return false;
    }
    return true;
  };

  const createOrderObject = (): CustomerOrder => {
    const orderId = `ASF-${Date.now().toString().slice(-6)}`;
    return {
      orderId,
      customerName: customerName.trim(),
      phone: phone.trim(),
      city: effectiveCity,
      address: address.trim(),
      items: [
        {
          productId: selectedProduct.id,
          productName: selectedProduct.name,
          weight: selectedProduct.weight,
          quantity,
          pricePKR: selectedProduct.pricePKR,
        },
      ],
      subtotalPKR,
      deliveryChargesPKR,
      totalPricePKR,
      deliveryNotes: deliveryNotes.trim(),
      paymentMethod,
      orderDate: new Date().toLocaleDateString('en-GB'),
    };
  };

  // Option 1: Direct Order Submission to Google Sheet
  const handleDirectOrder = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMessage(null);

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitMode('direct');

    const newOrder = createOrderObject();

    try {
      const result = await submitOrderToGoogleSheet(newOrder);

      if (result.success) {
        setIsSubmitting(false);
        setSubmitMode(null);
        onOrderSuccess(newOrder);
      } else {
        setIsSubmitting(false);
        setSubmitMode(null);
        setErrorMessage(
          result.error || 'Failed to submit order to Google Sheet database. Please try again or use WhatsApp.'
        );
      }
    } catch (err: any) {
      setIsSubmitting(false);
      setSubmitMode(null);
      setErrorMessage(
        err.message || 'An unexpected error occurred while placing your order. Please try again.'
      );
    }
  };

  // Option 2: Order via WhatsApp (and record in Google Sheet)
  const handleWhatsAppOrder = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMessage(null);

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitMode('whatsapp');

    const newOrder = createOrderObject();

    // Format WhatsApp Message
    const paymentLabel =
      paymentMethod === 'cod'
        ? 'Cash on Delivery (COD)'
        : paymentMethod === 'bank_transfer'
        ? 'Direct Bank Transfer'
        : 'Confirm via WhatsApp';

    const deliveryText = isFreeDelivery
      ? 'FREE (Bahawalpur Special Offer)'
      : `Rs. ${deliveryChargesPKR} PKR`;

    const whatsappMsg = `*Al-Safwa Pure Dairy Order #${newOrder.orderId}*
--------------------------------
*Product:* ${selectedProduct.name} (${selectedProduct.weight})
*Quantity:* ${quantity}
*Items Subtotal:* Rs. ${subtotalPKR.toLocaleString()} PKR
*Delivery Charges:* ${deliveryText}
*Total Payable Amount:* Rs. ${totalPricePKR.toLocaleString()} PKR
--------------------------------
*Customer Name:* ${customerName}
*Phone:* ${phone}
*City:* ${effectiveCity}
*Delivery Address:* ${address}
*Payment Method:* ${paymentLabel}
${deliveryNotes ? `*Special Notes:* ${deliveryNotes}\n` : ''}--------------------------------
Please confirm my order and share dispatch details. Thank you!`;

    const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(whatsappMsg)}`;

    setIsSubmitting(false);
    setSubmitMode(null);
    onOrderSuccess(newOrder);
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="order" className="py-16 sm:py-20 lg:py-24 bg-[#07261D] text-[#F8F4EA] relative overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C9A227]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/40 text-[#C9A227] text-xs font-semibold uppercase tracking-widest">
            <Truck className="w-3.5 h-3.5" />
            <span>Fast & Secure Home Delivery Across Pakistan</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#F8F4EA] tracking-tight">
            Ready to Taste Al-Safwa?
          </h2>

          <p className="text-base sm:text-lg text-[#F8F4EA]/85 font-light leading-relaxed">
            Place your order today and enjoy fresh, 100% pure traditional desi ghee delivered right to your doorstep.
          </p>
        </div>

        {/* Order Form Layout */}
        <div className="max-w-4xl mx-auto bg-[#0B3D2E] rounded-3xl p-6 sm:p-10 border-2 border-[#C9A227]/40 shadow-2xl">
          <form onSubmit={handleDirectOrder} className="space-y-8">
            
            {/* Step 1: Select Product & Pack Size */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#C9A227]/30 pb-3">
                <span className="text-xs font-bold uppercase tracking-widest text-[#C9A227]">
                  Step 1: Choose Your Product
                </span>
                <span className="text-xs text-[#F8F4EA]/60">100% Pure & Fresh Dairy</span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {siteConfig.products.map((prod) => {
                  const isSelected = prod.id === selectedProductId;
                  return (
                    <button
                      type="button"
                      key={prod.id}
                      id={`order-select-${prod.id}`}
                      onClick={() => setSelectedProductId(prod.id)}
                      className={`p-3.5 sm:p-4 rounded-2xl border text-left transition-all duration-200 flex items-start gap-2.5 sm:gap-3.5 ${
                        isSelected
                          ? 'bg-[#F8F4EA] text-[#0B3D2E] border-[#C9A227] shadow-xl ring-2 ring-[#C9A227] scale-[1.02]'
                          : 'bg-[#07261D]/70 text-[#F8F4EA] border-[#C9A227]/20 hover:border-[#C9A227]/60 hover:bg-[#07261D]'
                      }`}
                    >
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white p-1 overflow-hidden shrink-0 shadow-xs">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between h-full">
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className={`text-xs sm:text-sm font-bold truncate ${isSelected ? 'text-[#0B3D2E]' : 'text-[#C9A227]'}`}>
                            {prod.name}
                          </span>
                          {isSelected && <CheckCircle2 className="w-4 h-4 text-[#0B3D2E] shrink-0" />}
                        </div>
                        <div>
                          <div className="text-[10px] sm:text-xs opacity-75 leading-tight mb-0.5">{prod.weight}</div>
                          <div className={`text-xs sm:text-sm font-extrabold ${isSelected ? 'text-[#0B3D2E]' : 'text-white'}`}>
                            Rs. {prod.pricePKR.toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Quantity Stepper for selected pack */}
              <div className="flex items-center justify-between bg-[#07261D]/80 p-4 rounded-2xl border border-[#C9A227]/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl overflow-hidden bg-white p-1">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded"
                    />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#F8F4EA] font-serif">{selectedProduct.name}</div>
                    <div className="text-xs text-[#C9A227]">Selected Size: {selectedProduct.weight} • Rs. {selectedProduct.pricePKR.toLocaleString()} each</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#F8F4EA]/70 hidden sm:inline">Qty:</span>
                  <div className="flex items-center border border-[#C9A227]/40 rounded-full bg-[#0B3D2E] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3.5 py-1 text-sm font-bold text-[#C9A227] hover:bg-[#07261D]"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 text-sm font-bold text-white min-w-[32px] text-center">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3.5 py-1 text-sm font-bold text-[#C9A227] hover:bg-[#07261D]"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Customer Delivery Details */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#C9A227]/30 pb-3">
                <span className="text-xs font-bold uppercase tracking-widest text-[#C9A227]">
                  Step 2: Delivery Details
                </span>
                <span className="text-xs text-[#F8F4EA]/60">Delivering to your doorstep</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-medium text-[#F8F4EA]/90 mb-1.5 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#C9A227]" />
                    <span>Customer Name *</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Muhammad Usman"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    className="w-full px-4 py-3 rounded-xl bg-[#07261D] border border-[#C9A227]/30 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-xs font-medium text-[#F8F4EA]/90 mb-1.5 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#C9A227]" />
                    <span>Phone Number (Active for verification) *</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="03xx-xxxxxxx"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    className="w-full px-4 py-3 rounded-xl bg-[#07261D] border border-[#C9A227]/30 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  />
                </div>

                {/* City Selection */}
                <div>
                  <label className="block text-xs font-medium text-[#F8F4EA]/90 mb-1.5 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-[#C9A227]" />
                      <span>City *</span>
                    </span>
                    {isFreeDelivery ? (
                      <span className="text-[11px] font-bold text-[#52DF8F] bg-[#52DF8F]/10 px-2 py-0.5 rounded-md border border-[#52DF8F]/30">
                        Free Delivery
                      </span>
                    ) : (
                      <span className="text-[11px] text-[#C9A227] bg-[#C9A227]/10 px-2 py-0.5 rounded-md border border-[#C9A227]/30">
                        Delivery: Rs. 250
                      </span>
                    )}
                  </label>
                  <select
                    value={selectedCityOption}
                    onChange={(e) => {
                      setSelectedCityOption(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    className="w-full px-4 py-3 rounded-xl bg-[#07261D] border border-[#C9A227]/30 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  >
                    {siteConfig.delivery.cities.map((c) => (
                      <option key={c} value={c} className="bg-[#0B3D2E] text-white">
                        {c} {c.toLowerCase() === 'bahawalpur' ? '(Free Delivery)' : '(+Rs. 250 Delivery)'}
                      </option>
                    ))}
                    <option value="Other City / Town" className="bg-[#0B3D2E] text-white">
                      Other City / Town (+Rs. 250 Delivery)
                    </option>
                  </select>

                  {/* Dynamic Custom City / Town Input Box */}
                  {isOtherCity && (
                    <div className="mt-3 p-3.5 rounded-xl bg-[#0B3D2E]/90 border-2 border-[#C9A227] shadow-lg animate-fadeIn">
                      <label className="block text-xs font-bold text-[#C9A227] mb-1.5 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#C9A227]" />
                        <span>Type Your City / Town Name *</span>
                      </label>
                      <input
                        type="text"
                        value={customCityName}
                        onChange={(e) => {
                          setCustomCityName(e.target.value);
                          if (errorMessage) setErrorMessage(null);
                        }}
                        placeholder="e.g. Rahim Yar Khan, Sadiqabad, Gujrat, Abbottabad..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#07261D] border border-[#C9A227]/50 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                        autoFocus
                      />
                      <p className="text-[11px] text-[#F8F4EA]/70 mt-1">
                        Please write your exact city or town name for doorstep delivery.
                      </p>
                    </div>
                  )}

                  <div className="mt-1.5 flex items-center gap-1 text-[11px]">
                    {isFreeDelivery ? (
                      <span className="text-[#52DF8F] flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-[#52DF8F]" />
                        <span>Special: Free home delivery anywhere in Bahawalpur!</span>
                      </span>
                    ) : (
                      <span className="text-[#F8F4EA]/70 flex items-center gap-1">
                        <Truck className="w-3 h-3 text-[#C9A227]" />
                        <span>Flat Rs. 250 delivery charges across Pakistan</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Payment Method */}
                <div>
                  <label className="block text-xs font-medium text-[#F8F4EA]/90 mb-1.5 flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-[#C9A227]" />
                    <span>Payment Method *</span>
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value as any)}
                    className="w-full px-4 py-3 rounded-xl bg-[#07261D] border border-[#C9A227]/30 text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  >
                    <option value="cod" className="bg-[#0B3D2E] text-white">Cash on Delivery (COD)</option>
                    <option value="bank_transfer" className="bg-[#0B3D2E] text-white">Direct Bank Transfer</option>
                    <option value="whatsapp" className="bg-[#0B3D2E] text-white">Confirm via WhatsApp</option>
                  </select>
                </div>

                {/* Full Delivery Address */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#F8F4EA]/90 mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C9A227]" />
                    <span>Complete Delivery Address *</span>
                  </label>
                  <textarea
                    required
                    rows={2}
                    placeholder="House / Flat #, Street #, Sector / Area, Landmark, City..."
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    className="w-full px-4 py-3 rounded-xl bg-[#07261D] border border-[#C9A227]/30 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  ></textarea>
                </div>

                {/* Special Delivery Notes */}
                <div className="sm:col-span-2">
                  <input
                    type="text"
                    placeholder="Special instructions (optional): e.g. Call before delivery, morning preferred"
                    value={deliveryNotes}
                    onChange={(e) => setDeliveryNotes(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#07261D]/50 border border-[#C9A227]/20 text-white placeholder-gray-400 text-xs focus:outline-none focus:ring-1 focus:ring-[#C9A227]"
                  />
                </div>
              </div>
            </div>

            {/* Error Message Box (if submission fails) */}
            {errorMessage && (
              <div
                id="order-error-banner"
                className="p-4 rounded-2xl bg-red-900/40 border border-red-500/60 text-red-200 text-xs sm:text-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-fade-in"
              >
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-red-300">Order Submission Alert</div>
                    <div className="text-red-200/90 text-xs mt-0.5">{errorMessage}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={() => handleDirectOrder()}
                    className="px-3 py-1.5 rounded-lg bg-red-800/80 hover:bg-red-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Retry</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleWhatsAppOrder()}
                    className="px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Order via WhatsApp</span>
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Order Summary & Two Order Options (Direct and WhatsApp) */}
            <div className="pt-6 border-t border-[#C9A227]/30 space-y-5">
              <div className="bg-[#07261D] rounded-2xl p-5 border border-[#C9A227]/30 flex flex-col lg:flex-row items-center justify-between gap-6">
                
                {/* Price Breakdown */}
                <div className="text-center lg:text-left w-full lg:w-auto space-y-2">
                  <div className="grid grid-cols-2 sm:flex sm:items-center gap-x-6 gap-y-1 text-xs text-[#F8F4EA]/80 pb-2 border-b border-[#C9A227]/20">
                    <div>
                      <span className="text-[#F8F4EA]/60 block text-[11px]">Items Subtotal:</span>
                      <span className="font-bold text-white">Rs. {subtotalPKR.toLocaleString()}</span>
                      <span className="text-[10px] text-[#F8F4EA]/60 ml-1">({quantity}x {selectedProduct.name})</span>
                    </div>

                    <div>
                      <span className="text-[#F8F4EA]/60 block text-[11px]">Delivery Charges:</span>
                      {isFreeDelivery ? (
                        <span className="font-bold text-[#52DF8F] flex items-center gap-1">
                          <span>FREE</span>
                          <span className="text-[10px] bg-[#52DF8F]/20 text-[#52DF8F] px-1.5 py-0.2 rounded font-normal">Bahawalpur</span>
                        </span>
                      ) : (
                        <span className="font-bold text-white">
                          Rs. {deliveryChargesPKR.toLocaleString()} <span className="text-[10px] text-[#F8F4EA]/60">({effectiveCity})</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs text-[#F8F4EA]/70 block font-medium">Total Payable Amount:</span>
                    <div className="flex items-baseline justify-center lg:justify-start gap-2">
                      <span className="text-3xl font-extrabold text-[#C9A227] font-serif">
                        Rs. {totalPricePKR.toLocaleString()}
                      </span>
                      <span className="text-xs text-[#F8F4EA]/75">
                        PKR (Includes Delivery)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Two Action Buttons: Order via WhatsApp & Place Order */}
                <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
                  
                  {/* Option 1: Direct Order (Google Sheet Submission) */}
                  <button
                    type="button"
                    onClick={handleDirectOrder}
                    disabled={isSubmitting}
                    id="order-form-direct-btn"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-full font-bold text-sm text-[#0B3D2E] bg-gradient-to-r from-[#C9A227] via-[#F3DC7F] to-[#C9A227] hover:shadow-xl hover:shadow-[#C9A227]/30 hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 disabled:opacity-50"
                  >
                    {isSubmitting && submitMode === 'direct' ? (
                      <>
                        <RefreshCw className="w-4 h-4 text-[#0B3D2E] animate-spin" />
                        <span>Submitting Order...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-[#0B3D2E]" />
                        <span>Place Order</span>
                      </>
                    )}
                  </button>

                  {/* Option 2: Order via WhatsApp */}
                  <button
                    type="button"
                    onClick={handleWhatsAppOrder}
                    disabled={isSubmitting}
                    id="order-form-whatsapp-btn"
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full font-bold text-sm text-white bg-[#25D366] hover:bg-[#20bd5a] hover:shadow-xl hover:shadow-[#25D366]/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 disabled:opacity-50"
                  >
                    {isSubmitting && submitMode === 'whatsapp' ? (
                      <>
                        <RefreshCw className="w-4 h-4 text-white animate-spin" />
                        <span>Opening WhatsApp...</span>
                      </>
                    ) : (
                      <>
                        <MessageCircle className="w-4 h-4 text-white" />
                        <span>Order via WhatsApp</span>
                      </>
                    )}
                  </button>

                </div>
              </div>

              {/* Security & Guarantee Note */}
              <div className="flex items-center justify-center gap-2 text-xs text-[#F8F4EA]/70 text-center">
                <ShieldCheck className="w-4 h-4 text-[#C9A227]" />
                <span>100% Pure Ghee • Cash on Delivery Available • Verified Quality Packing</span>
              </div>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
};
