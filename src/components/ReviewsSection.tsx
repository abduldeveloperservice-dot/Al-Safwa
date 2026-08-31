import React, { useState } from 'react';
import { Star, MessageSquareQuote, CheckCircle2, ThumbsUp } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { Review } from '../types';

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(siteConfig.reviews);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    city: '',
    rating: 5,
    comment: '',
    productVariant: '1kg Signature Pack',
  });
  const [submittedFeedback, setSubmittedFeedback] = useState(false);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;

    const added: Review = {
      id: `rev-${Date.now()}`,
      name: newReview.name.split(' ')[0], // First name only
      city: newReview.city || 'Pakistan',
      rating: newReview.rating,
      comment: newReview.comment,
      date: 'Just now',
      verified: true,
      productVariant: newReview.productVariant,
    };

    setReviews([added, ...reviews]);
    setSubmittedFeedback(true);
    setTimeout(() => {
      setSubmittedFeedback(false);
      setShowAddModal(false);
      setNewReview({
        name: '',
        city: '',
        rating: 5,
        comment: '',
        productVariant: '1kg Signature Pack',
      });
    }, 1500);
  };

  return (
    <section id="reviews" className="py-16 sm:py-20 lg:py-24 bg-[#F8F4EA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0B3D2E]/10 border border-[#C9A227]/40 text-[#0B3D2E] text-xs font-semibold uppercase tracking-widest">
              <MessageSquareQuote className="w-3.5 h-3.5 text-[#C9A227]" />
              <span>Customer Satisfaction</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#0B3D2E] tracking-tight">
              Customer Reviews
            </h2>

            <p className="text-base sm:text-lg text-[#17221D]/80 font-light leading-relaxed">
              Discover what families across Pakistan have to say about the pure taste and aromatic richness of Al-Safwa.
            </p>
          </div>

          {/* Aggregate Rating & Write Review Button */}
          <div className="flex items-center gap-4">
            <div className="bg-white p-4 rounded-2xl border border-[#E8DEC8] flex items-center gap-3 shadow-xs">
              <div className="text-3xl font-extrabold text-[#0B3D2E] font-serif">5.0</div>
              <div>
                <div className="flex text-[#C9A227]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <div className="text-xs text-[#17221D]/70 font-medium">100% Verified Pure</div>
              </div>
            </div>

            <button
              onClick={() => setShowAddModal(true)}
              className="px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#0B3D2E] bg-[#C9A227]/20 hover:bg-[#C9A227] border border-[#C9A227] transition-all whitespace-nowrap"
            >
              Write a Review
            </button>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-6 border border-[#E8DEC8] hover:border-[#C9A227] shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Rating Stars & Date */}
                <div className="flex items-center justify-between">
                  <div className="flex text-[#C9A227]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#17221D]/50">{rev.date}</span>
                </div>

                {/* Comment Text */}
                <p className="text-sm text-[#17221D]/85 leading-relaxed italic font-light">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author & Verification Info (First Name only as requested) */}
              <div className="mt-6 pt-4 border-t border-[#E8DEC8]/60 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold font-serif text-[#0B3D2E]">
                    {rev.name}
                  </h4>
                  <p className="text-xs text-[#17221D]/60">{rev.city}, Pakistan</p>
                </div>

                {rev.verified && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#0B3D2E] bg-[#F8F4EA] px-2 py-0.5 rounded-full border border-[#E8DEC8]">
                    <CheckCircle2 className="w-3 h-3 text-[#C9A227]" />
                    Verified
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Add Review Modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="bg-[#F8F4EA] rounded-3xl max-w-md w-full p-6 sm:p-8 border-2 border-[#C9A227]/40 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold font-serif text-[#0B3D2E]">Share Your Experience</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-[#17221D]/60 hover:text-[#0B3D2E] text-sm"
              >
                Cancel
              </button>
            </div>

            {submittedFeedback ? (
              <div className="py-8 text-center space-y-2">
                <ThumbsUp className="w-12 h-12 text-[#C9A227] mx-auto animate-bounce" />
                <h4 className="text-lg font-bold text-[#0B3D2E]">Shukriya!</h4>
                <p className="text-xs text-[#17221D]/70">Your review has been shared successfully.</p>
              </div>
            ) : (
              <form onSubmit={handleAddReview} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0B3D2E] mb-1">First Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tariq, Fatima"
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B3D2E] mb-1">City in Pakistan</label>
                  <input
                    type="text"
                    placeholder="e.g. Lahore, Karachi, Islamabad"
                    value={newReview.city}
                    onChange={(e) => setNewReview({ ...newReview, city: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B3D2E] mb-1">Product Purchased</label>
                  <select
                    value={newReview.productVariant}
                    onChange={(e) => setNewReview({ ...newReview, productVariant: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  >
                    <option value="500g Starter Jar">Al-Safwa 500g Jar</option>
                    <option value="1kg Signature Pack">Al-Safwa 1kg Pack</option>
                    <option value="2kg Family Tin">Al-Safwa 2kg Tin</option>
                    <option value="5kg Feast Tin">Al-Safwa 5kg Canister</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B3D2E] mb-1">Your Review *</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Describe the aroma, taste, danedaar grain or delivery experience..."
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E8DEC8] text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full font-semibold text-sm text-[#0B3D2E] bg-gradient-to-r from-[#C9A227] via-[#E4C765] to-[#C9A227] shadow-md hover:brightness-105 transition-all"
                >
                  Submit Review
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
