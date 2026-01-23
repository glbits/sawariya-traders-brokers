import React from 'react';
import { ShieldCheck, Target, Eye, Users, Award, TrendingUp, BarChart3 } from 'lucide-react';
import { COMPANY_NAME, SEBI_REG_NO } from '../constants';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-brand-navy py-16 text-center text-white">
        <h1 className="text-4xl font-bold">About {COMPANY_NAME}</h1>
        <p className="mt-4 text-slate-300 max-w-2xl mx-auto px-4">
          Bridging the gap between retail traders and institutional-grade research.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Who We Are Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <h2 className="text-3xl font-bold text-brand-navy mb-6">Who We Are</h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                {COMPANY_NAME} is a SEBI registered investment advisory firm (Registration No: {SEBI_REG_NO}) dedicated to empowering traders and investors with data-backed market insights.
              </p>
              <p>
                Founded by a team of Chartered Market Technicians (CMT) and fundamental analysts, we believe that the stock market is not a casino, but a place for calculated wealth creation.
              </p>
              <p>
                Our philosophy is simple: <strong className="text-brand-navy">Preserve capital first, Chase returns second.</strong> We don't sell dreams of overnight riches; we sell a disciplined process to achieve consistent growth.
              </p>
              <p>
                With over 5 years of experience and serving 2,000+ active clients, we have built a reputation for transparency, accuracy, and ethical practices in the Indian stock market advisory space.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Market Analysis" className="rounded-lg shadow-lg" />
            <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Trading Charts" className="rounded-lg shadow-lg mt-8" />
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 mb-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-brand-gold mb-2">5+</div>
              <div className="text-slate-600 font-medium">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-brand-gold mb-2">2k+</div>
              <div className="text-slate-600 font-medium">Active Clients</div>
            </div>
            {/* <div>
              <div className="text-4xl font-bold text-brand-gold mb-2">78%</div>
              <div className="text-slate-600 font-medium">Avg Accuracy</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-brand-gold mb-2">SEBI</div>
              <div className="text-slate-600 font-medium">Registered</div>
            </div> */}
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <ValueCard 
            icon={<Target className="w-10 h-10 text-brand-gold" />}
            title="Our Mission"
            desc="To provide unbiased, high-accuracy research that helps retail investors navigate market volatility with confidence."
          />
          <ValueCard 
            icon={<Eye className="w-10 h-10 text-brand-gold" />}
            title="Our Vision"
            desc="To become India's most trusted financial advisory firm, known for transparency and ethical practices."
          />
          <ValueCard 
            icon={<ShieldCheck className="w-10 h-10 text-brand-gold" />}
            title="Core Values"
            desc="Integrity in reporting, Discipline in execution, and Transparency in performance."
          />
        </div>

        {/* Our Approach Section */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-brand-navy text-center mb-12">Our Approach</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
              <div className="flex items-center mb-4">
                <BarChart3 className="w-8 h-8 text-brand-gold mr-3" />
                <h3 className="text-xl font-bold text-brand-navy">Research-Driven</h3>
              </div>
              <p className="text-slate-600">
                Every call we provide is backed by thorough technical and fundamental analysis. We don't rely on tips or rumors—we rely on data.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
              <div className="flex items-center mb-4">
                <ShieldCheck className="w-8 h-8 text-brand-gold mr-3" />
                <h3 className="text-xl font-bold text-brand-navy">Risk-First Mindset</h3>
              </div>
              <p className="text-slate-600">
                Every trade recommendation includes a clear stop loss and target. We prioritize capital protection over aggressive gains.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
              <div className="flex items-center mb-4">
                <TrendingUp className="w-8 h-8 text-brand-gold mr-3" />
                <h3 className="text-xl font-bold text-brand-navy">Transparent Performance</h3>
              </div>
              <p className="text-slate-600">
                We publish our monthly performance reports publicly. No hidden losses, no inflated numbers—just honest results.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
              <div className="flex items-center mb-4">
                <Users className="w-8 h-8 text-brand-gold mr-3" />
                <h3 className="text-xl font-bold text-brand-navy">Client Support</h3>
              </div>
              <p className="text-slate-600">
                Our team is available during market hours via WhatsApp to answer queries and provide real-time guidance on active positions.
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-24">
           <h2 className="text-3xl font-bold text-brand-navy text-center mb-12">Meet The Experts</h2>
           <div className="flex flex-wrap justify-center gap-12">
              <TeamMember name="Rajiv Mehta" role="Chief Technical Analyst" experience="12+ years" />
              <TeamMember name="Sarah Kapoor" role="Head of Fundamental Research" experience="10+ years" />
              <TeamMember name="Arjun Singh" role="Derivatives Strategist" experience="8+ years" />
           </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="bg-brand-navy text-white rounded-2xl p-12 mb-24">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex items-start">
              <Award className="w-6 h-6 text-brand-gold mr-3 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-2">SEBI Registered</h3>
                <p className="text-slate-300 text-sm">Fully compliant with SEBI regulations. Your investments are in safe hands.</p>
              </div>
            </div>
            <div className="flex items-start">
              <BarChart3 className="w-6 h-6 text-brand-gold mr-3 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-2">Proven Track Record</h3>
                <p className="text-slate-300 text-sm">78% average accuracy over the last 6 months with transparent reporting.</p>
              </div>
            </div>
            <div className="flex items-start">
              <ShieldCheck className="w-6 h-6 text-brand-gold mr-3 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-2">Risk Management</h3>
                <p className="text-slate-300 text-sm">Every call comes with defined stop loss and target levels.</p>
              </div>
            </div>
            <div className="flex items-start">
              <Users className="w-6 h-6 text-brand-gold mr-3 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-bold mb-2">Expert Team</h3>
                <p className="text-slate-300 text-sm">CMT certified analysts with decades of combined market experience.</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-12 text-center">
          <h2 className="text-3xl font-bold text-brand-navy mb-4">Ready to Start Your Trading Journey?</h2>
          <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
            Join thousands of traders who trust our research. Get started with a free trial today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/contact" 
              className="px-8 py-3 bg-brand-gold text-brand-navy font-bold rounded-lg hover:bg-brand-lightGold transition-all shadow-lg"
            >
              Get Free Trial
            </Link>
            <Link 
              to="/services" 
              className="px-8 py-3 bg-brand-navy text-white font-bold rounded-lg hover:bg-slate-800 transition-all"
            >
              View Our Services
            </Link>
           </div>
        </div>
      </div>
    </div>
  );
};

const ValueCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="bg-slate-50 p-8 rounded-xl border border-slate-100 text-center hover:shadow-lg transition-all">
    <div className="flex justify-center mb-6">{icon}</div>
    <h3 className="text-xl font-bold text-brand-navy mb-3">{title}</h3>
    <p className="text-slate-600">{desc}</p>
  </div>
);

const TeamMember = ({ name, role, experience }: { name: string, role: string, experience?: string }) => (
  <div className="text-center">
    <div className="w-48 h-48 bg-slate-200 rounded-full mx-auto mb-4 overflow-hidden shadow-lg">
        <img src={`https://ui-avatars.com/api/?name=${name}&background=0f172a&color=fff&size=200`} alt={name} className="w-full h-full" />
    </div>
    <h3 className="text-lg font-bold text-brand-navy mb-1">{name}</h3>
    <p className="text-brand-gold text-sm font-medium mb-1">{role}</p>
    {experience && <p className="text-slate-500 text-xs">{experience}</p>}
  </div>
);
