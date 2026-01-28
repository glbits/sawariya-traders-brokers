import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, TrendingUp, Shield, BarChart, Users } from 'lucide-react';
import { SERVICES } from '../constants';

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-brand-navy py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1611974765270-ca1258634369?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6">
            Research-Driven Stock Market Brokerage Firm for <span className="text-brand-gold">Smarter Decisions.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-8">
            Equity • Intraday • Options • Swing • Long-Term Investment
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="px-8 py-3 bg-brand-gold text-brand-navy font-bold rounded-lg hover:bg-brand-lightGold transition-all transform hover:scale-105 shadow-lg">
              Get Free Trial
            </Link>
            <a href="https://wa.me/919876543210" className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-brand-navy transition-all">
              Talk on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="bg-white py-12 shadow-sm relative z-20 -mt-8 mx-4 md:mx-auto max-w-6xl rounded-xl">
        <div className="grid grid-cols-2 md:grid-cols-2 gap-8 text-center">
          <div className="p-4">
            <h3 className="text-3xl font-bold text-brand-navy">5+</h3>
            <p className="text-sm text-slate-500 font-medium">Years Experience</p>
          </div>
          <div className="p-4">
            <h3 className="text-3xl font-bold text-brand-navy">2k+</h3>
            <p className="text-sm text-slate-500 font-medium">Active Clients</p>
          </div>
          {/* <div className="p-4">
            <h3 className="text-3xl font-bold text-brand-navy">80%</h3>
            <p className="text-sm text-slate-500 font-medium">Accuracy Target</p>
          </div>
          <div className="p-4">
            <h3 className="text-3xl font-bold text-brand-navy">SEBI</h3>
            <p className="text-sm text-slate-500 font-medium">Registered</p>
          </div> */}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-brand-navy">Why Choose Sawariya Traders?</h2>
            <p>

              “SAWARIYA TRADERS” Services is one of India's leading financial markets services company, providing
              a bouquet of capital market services including securities broking, depository, equity research, derivative,
              commodity trading, currency futures. The services are provided by both off-line distribution channels.
              Which ensures premium quality service to our clients through various branches spread across India.
              Our broking models helps to minimize brokerage to never before seen levels as the client thought to incur
              the lowest cost and enjoy only the best returns in off-line share trading
            </p>
            <div className="w-20 h-1 bg-brand-gold mx-auto mt-4"></div>
            <p className="mt-4 text-slate-600"></p>
          </div>
          <div className="flex justify-center gap-8 flex-wrap">
            {/* <FeatureCard
              icon={<BarChart className="text-brand-gold w-8 h-8" />}
              title="Data-Driven Calls"
              desc="Based on technical & fundamental analysis, not rumors."
            />
            <FeatureCard
              icon={<Shield className="text-brand-gold w-8 h-8" />}
              title="Risk Management"
              desc="Every call comes with a defined Stop Loss & Target."
            /> */}
            <FeatureCard
              icon={<TrendingUp className="text-brand-gold w-8 h-8" />}
              title="Live Support"
              desc="Real-time assistance during market hours via WhatsApp."
            />
            <FeatureCard
              icon={<Users className="text-brand-gold w-8 h-8" />}
              title="Transparent"
              desc="We publish legitimate performance reports monthly."
            />
          </div>
        </div>
      </section>

      {/* Services Preview */}
      {/* <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-brand-navy">Our Trading Segments</h2>
              <div className="w-20 h-1 bg-brand-gold mt-4"></div>
            </div>
            <Link to="/services" className="hidden md:flex items-center text-brand-navy font-semibold hover:text-brand-gold">
              View All Services <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <div key={service.id} className="border border-slate-100 rounded-xl p-6 hover:shadow-xl transition-shadow bg-slate-50">
                <div className="bg-brand-navy w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-brand-gold">
                  <service.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-brand-navy mb-2">{service.title}</h3>
                <p className="text-slate-600 text-sm mb-4">{service.description}</p>
                <Link to="/services" className="text-brand-gold font-medium text-sm hover:underline">Learn more</Link>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link to="/services" className="inline-flex items-center text-brand-navy font-semibold hover:text-brand-gold">
              View All Services <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section> */}

      {/* Testimonials */}
      <section className="py-20 bg-brand-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-12">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard
              name="Rahul Sharma"
              role="Intraday Trader"
              text="Sawariya Traders levels are pinpoint. Their risk management rules saved my capital during the crash."
            />
            <TestimonialCard
              name="Priya Patel"
              role="Swing Trader"
              text="I have a full-time job, so I can't track the market. Their BTST calls are perfect for my schedule."
            />
            <TestimonialCard
              name="Amit Verma"
              role="Investor"
              text="Finally an brokerage firm that talks about risk first and profit second. Highly professional team."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-brand-gold">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-brand-navy mb-4">Start Your Profitable Journey Today</h2>
          <p className="text-brand-navy/80 mb-8 text-lg">Join 2,000+ smart traders who trust our brokerage firm.</p>
          <div className="flex justify-center gap-4">
            <Link to="/services#plans" className="px-8 py-3 bg-brand-navy text-white font-bold rounded-lg hover:bg-slate-800 transition-all shadow-lg">
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Disclaimer Banner */}
      <div className="bg-slate-200 py-4 px-4 text-center text-xs text-slate-500">
        <p>Disclaimer: Stock market investments are subject to market risks. Past performance is not indicative of future results. We are a SEBI registered brokerage firm.</p>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="flex flex-col items-center text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-all">
    <div className="mb-4 p-3 bg-slate-100 rounded-full">{icon}</div>
    <h3 className="text-lg font-bold text-brand-navy mb-2">{title}</h3>
    <p className="text-slate-600 text-sm">{desc}</p>
  </div>
);

const TestimonialCard = ({ name, role, text }: { name: string, role: string, text: string }) => (
  <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
    <div className="flex justify-center mb-4">
      <div className="w-12 h-12 bg-brand-gold rounded-full flex items-center justify-center text-brand-navy font-bold text-xl">
        {name[0]}
      </div>
    </div>
    <p className="text-slate-300 italic mb-4">"{text}"</p>
    <h4 className="font-bold text-white">{name}</h4>
    <p className="text-brand-gold text-xs uppercase tracking-wide">{role}</p>
  </div>
);
