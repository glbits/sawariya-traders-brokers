import React from 'react';
import { PRICING } from '../constants';
import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Pricing: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-brand-navy py-16 text-center text-white">
        <h1 className="text-4xl font-bold">Invest in Professional Research</h1>
        <p className="mt-4 text-slate-300">Simple, transparent pricing. No hidden charges.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRICING.map((plan) => (
                <div key={plan.id} className={`relative flex flex-col bg-white rounded-2xl shadow-sm border ${plan.recommended ? 'border-brand-gold shadow-xl scale-105 z-10' : 'border-slate-200'}`}>
                    {plan.recommended && (
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-brand-gold text-brand-navy px-4 py-1 rounded-full text-sm font-bold shadow-sm">
                            Most Popular
                        </div>
                    )}
                    <div className="p-8 flex-1">
                        <h3 className="text-xl font-bold text-brand-navy">{plan.title}</h3>
                        <div className="mt-4 flex items-baseline">
                            <span className="text-4xl font-extrabold text-brand-navy">{plan.price}</span>
                            <span className="ml-1 text-slate-500">/{plan.duration}</span>
                        </div>
                        <p className="mt-6 text-sm text-slate-500 pb-6 border-b border-slate-100">
                            Comprehensive access to our expert research.
                        </p>
                        <ul className="mt-6 space-y-4">
                            {plan.features.map((feature, i) => (
                                <li key={i} className="flex items-start">
                                    <CheckCircle size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                                    <span className="ml-3 text-sm text-slate-600">{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="p-8 bg-slate-50 rounded-b-2xl border-t border-slate-100">
                        <a 
                            href="https://wa.me/919876543210?text=I'm%20interested%20in%20your%20plans" 
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`block w-full py-3 px-6 text-center rounded-lg font-bold transition-colors ${plan.recommended ? 'bg-brand-gold text-brand-navy hover:bg-brand-lightGold' : 'bg-brand-navy text-white hover:bg-slate-800'}`}
                        >
                            Select Plan
                        </a>
                        <p className="mt-3 text-xs text-center text-slate-400">Prices exclude GST.</p>
                    </div>
                </div>
            ))}
        </div>
        
        <div className="mt-16 bg-white p-8 rounded-xl border border-slate-200 text-center max-w-3xl mx-auto">
            <h3 className="text-xl font-bold text-brand-navy mb-2">Need a Custom Portfolio Plan?</h3>
            <p className="text-slate-600 mb-6">For HNI clients with capital {'>'} ₹25 Lakhs, we offer personalized portfolio management services.</p>
            <Link to="/contact" className="text-brand-gold font-bold hover:underline">Contact us for details &rarr;</Link>
        </div>
      </div>
    </div>
  );
};
