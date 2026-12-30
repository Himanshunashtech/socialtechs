import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { clientReviews } from '../data/reviewsData';

export const ReviewsPage: React.FC = () => {

  return (
    <div className="pt-28 pb-24 bg-slate-50 min-h-screen text-slate-900">
      <SEO
        title="Client Reviews & Success Stories"
        description="Read genuine reviews and case studies from clients who scaled their business with Socialtechs digital marketing, SEO, and web development."
        canonical="https://socialtechs.in/reviews"
      />
      <div className="site-shell">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="eyebrow text-blue-600 mb-4">
            <span className="eyebrow-line" />
            Client Testimonials &amp; Outcomes
          </p>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Real Clients. <span className="text-blue-600">Real Results.</span>
          </h1>
          <p className="mt-6 text-lg text-slate-600">
            Read unedited feedback from business owners, founders, and directors who have partnered with Socialtechs.
          </p>
        </div>

        {/* Rating Banner */}
        <div className="max-w-xl mx-auto mb-16 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm text-center flex items-center justify-around">
          <div>
            <div className="text-3xl font-extrabold text-slate-900">4.9 / 5.0</div>
            <div className="flex items-center justify-center gap-1 mt-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-1 font-medium">Overall Client Satisfaction</p>
          </div>
          <div className="h-10 w-px bg-slate-200" />
          <div>
            <div className="text-3xl font-extrabold text-slate-900">100%</div>
            <p className="text-xs text-slate-500 mt-2 font-medium">Verified Real Clients</p>
          </div>
        </div>

        {/* Grid of Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {clientReviews.map((rev) => (
            <div
              key={rev.id}
              className="review-card"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {rev.metric}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-4 italic">
                  &ldquo;{rev.highlight}&rdquo;
                </h3>

                <p className="text-sm leading-relaxed text-slate-600">
                  {rev.text}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-3">
                <div className="review-avatar">
                  {rev.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{rev.name}</h4>
                  <p className="text-xs text-slate-500">{rev.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Ready to become our next success story?</h2>
          <Link to="/contact" className="button-hero inline-flex">
            Start Your Consultation <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
export default ReviewsPage;
