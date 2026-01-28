import React from 'react';
import { SERVICES, PRICING } from '../constants';
import { Check, AlertCircle, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Services: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-brand-navy py-16 text-center text-white">
        <h1 className="text-4xl font-bold">Our Broking Services</h1>
        <p className="mt-4 text-slate-300">Choose the segment that fits your trading style and capital.</p>
      </div>
      {/* Pricing / Plans section moved up to appear before the services list */}
      {/* <div id="plans" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-slate-50">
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
                  <p className="mt-6 text-sm text-slate-500 pb-6 border-b border-slate-100">Comprehensive access to our expert research.</p>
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
            <Link to="/contact" className="text-brand-gold font-bold hover:underline">Contact us for details →</Link>
          </div>
        </div>
      </div> */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Zero Cost Account Opening Section */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-brand-navy rounded-lg text-brand-gold">
                  <CheckCircle size={32} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-brand-navy">Zero Cost Account Opening</h2>
                  <p className="text-slate-600">For Individual Clients</p>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <Check size={18} className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                  <span className="text-slate-700">We are providing OFFLINE TRADE AND BACK OFFICE SUPPORT 24 HOUR.</span>
                </li>
                <li className="flex items-start">
                  <Check size={18} className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                  <span className="text-slate-700">Low margin compare to other brokers.</span>
                </li>
                <li className="flex items-start">
                  <Check size={18} className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                  <span className="text-slate-700">Back office support, etc.</span>
                </li>
                <li className="flex items-start">
                  <Check size={18} className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                  <span className="text-slate-700">Traders and account’s details in your mobile.</span>
                </li>
              </ul>
            </div>

            <div className="flex-1 w-full bg-slate-50 p-6 rounded-xl border border-slate-200">
              <h3 className="font-bold text-brand-navy mb-4 text-lg border-b border-slate-200 pb-2">SEGMENTS AVAILABLE</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4">
                {[
                  'NSE CASH AND NSE F&O',
                  'BSE CASH AND BSE F&O',
                  'CURRENCY',
                  'NSE SX',
                  'MCX SX',
                  'MCX'
                ].map((segment, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-brand-gold flex-shrink-0"></div>
                    <span className="text-slate-700 text-sm font-medium">{segment}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Exposure For Offline Client */}
        <div className="bg-brand-navy p-8 rounded-2xl shadow-sm border border-slate-700 text-white">
          <h2 className="text-2xl font-bold text-brand-gold mb-6 uppercase">Exposure For Offline Client</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <ul className="space-y-4 w-full">
              <li className="flex items-center justify-between border-b border-slate-700 pb-2">
                <span className="font-semibold text-slate-300">EQUITY</span>
                <span className="font-bold text-lg md:text-xl text-white">20 TO 40 TIME INTRADAY</span>
              </li>
              <li className="flex items-center justify-between border-b border-slate-700 pb-2">
                <span className="font-semibold text-slate-300">FUTURE</span>
                <span className="font-bold text-lg md:text-xl text-white">10% INTRADAY</span>
              </li>
              <li className="flex items-center justify-between border-b border-slate-700 pb-2">
                <span className="font-semibold text-slate-300">OPTION</span>
                <span className="font-bold text-lg md:text-xl text-white">4 TIMES INTRADAY</span>
              </li>
            </ul>

            <div className="bg-brand-gold/10 p-6 rounded-xl border border-brand-gold/20">
              <div className="flex gap-4">
                <div className="bg-brand-gold text-brand-navy p-2 rounded-lg h-fit">
                  <CheckCircle size={24} />
                </div>
                <p className="text-lg font-medium text-brand-gold italic">
                  "There will not be any interest for access delivery taken, even for 5 days."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Brokerage & Margin Section */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="space-y-12">

            {/* Brokerage Structure */}
            <div>
              <h2 className="text-2xl font-bold text-brand-navy mb-4">Brokerage Structure</h2>
              <p className="text-slate-600 mb-6">Either clients trade online or offline, the brokerage will be lower and service will be handled by professionals. Brokerage will be as follows:</p>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead className="bg-brand-navy text-white">
                    <tr>
                      <th className="p-4 rounded-tl-lg">Segment / Criteria</th>
                      <th className="p-4 rounded-tr-lg text-right">Brokerage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 border border-slate-100">
                    {[
                      { item: "Stock Cash Intraday ", price: "20/-" },
                      // { item: "Stock Cash Intraday (Use fund 1-5 Lakhs)", price: "20/-" },
                      // { item: "Stock Cash Intraday (Use fund 5-10 Lakhs)", price: "20/-" },
                      // { item: "Stock Cash Intraday (Use fund more than 10 Lakhs)", price: "20/-" },
                      { item: "Future Intraday / Carry Forward", price: "30/-" },
                      { item: "Option Intraday / Carry Forward", price: "30/-" },
                      { item: "Cash Delivery", price: "15/-" },
                    ].map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                        <td className="p-4 font-medium text-brand-navy">{row.item}</td>
                        <td className="p-4 text-right font-bold text-slate-700">{row.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Commodities Margin */}
            <div>
              <h2 className="text-2xl font-bold text-brand-navy mb-6">Commodities Margin</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead className="bg-brand-navy text-white">
                    <tr>
                      <th className="p-4 rounded-tl-lg">Commodities</th>
                      <th className="p-4 text-right">Margin</th>
                      <th className="p-4 rounded-tr-lg text-right">Lot Size</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 border border-slate-100">
                    {[
                      { item: "GOLD", margin: "150000/-", lot: "100" },
                      { item: "GOLDM", margin: "40000/-", lot: "10" },
                      { item: "SILVER", margin: "80000/-", lot: "30" },
                      { item: "SILVERM", margin: "30000/-", lot: "5" },
                      { item: "COPPER", margin: "50000/-", lot: "2500" },
                      { item: "ALUMINIUM", margin: "30000/-", lot: "5000" },
                      { item: "CRUDE OIL", margin: "20000/-", lot: "100" },
                      { item: "LEAD", margin: "40000/-", lot: "5000" },
                      { item: "ZINC", margin: "50000/-", lot: "5000" },
                      { item: "NICKEL", margin: "30000/-", lot: "1500" },
                      { item: "NATURAL GAS", margin: "25000/-", lot: "1250" },
                    ].map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? "bg-slate-50" : "bg-white"}>
                        <td className="p-4 font-bold text-brand-navy">{row.item}</td>
                        <td className="p-4 text-right text-slate-700">{row.margin}</td>
                        <td className="p-4 text-right text-slate-700">{row.lot}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>

        {/* {SERVICES.map((service, index) => (
          <div key={service.id} id={service.id} className={`flex flex-col lg:flex-row gap-12 items-start ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
            <div className="flex-1 bg-white p-8 rounded-2xl shadow-sm border border-slate-100 w-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-brand-navy rounded-lg text-brand-gold">
                  <service.icon size={32} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-brand-navy">{service.title}</h2>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mt-1 ${service.riskLevel === 'Low' ? 'bg-green-100 text-green-800' :
                    service.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                    Risk: {service.riskLevel}
                  </span>
                </div>
              </div>

              <p className="text-slate-600 mb-6 text-lg">{service.description}</p>

              <div className="mb-6">
                <h3 className="font-semibold text-brand-navy mb-3">What You Get:</h3>
                <ul className="space-y-3">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <Check size={18} className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-8">
                <h3 className="font-semibold text-brand-navy mb-2">Suitable For:</h3>
                <p className="text-slate-600 text-sm">{service.suitableFor}</p>
              </div>

              <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-brand-gold mb-6">
                <div className="flex items-start gap-2">
                  <AlertCircle size={16} className="text-brand-gold mt-1 flex-shrink-0" />
                  <p className="text-xs text-slate-500 italic">
                    Risk Disclaimer: Trading in this segment involves significant risk. Stop loss is mandatory.
                  </p>
                </div>
              </div>

              <a href="#plans" className="block w-full text-center bg-brand-navy text-white py-3 rounded-lg font-bold hover:bg-slate-800 transition-colors">
                View Plans
              </a>
            </div>

            <div className="flex-1 flex flex-col justify-center">
              <div className="prose prose-slate">
                <h3 className="text-2xl font-bold text-brand-navy mb-4">Why {service.title}?</h3>
                <p className="text-slate-600 mb-4">
                  Our {service.title} service is designed with a specific edge. We don't just give calls; we provide the logic behind them.
                </p>
                <ul className="list-disc pl-5 text-slate-600 space-y-2">
                  <li>Proper Risk-Reward Ratio (Min 1:1.5)</li>
                  <li>Trailing Stop Loss Strategy to maximize gains</li>
                  <li>Avoidance of news-based speculative spikes</li>
                  <li>Focus on liquid stocks/contracts to ensure easy exit</li>
                </ul>
              </div>
            </div>
          </div>
        ))} */}
      </div>

      {/* Pricing / Plans section merged into Services */}
      {/* <div id="plans" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-slate-50">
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
                  <p className="mt-6 text-sm text-slate-500 pb-6 border-b border-slate-100">Comprehensive access to our expert research.</p>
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
            <Link to="/contact" className="text-brand-gold font-bold hover:underline">Contact us for details →</Link>
          </div>
        </div>
      </div> */}
    </div>
  );
};
