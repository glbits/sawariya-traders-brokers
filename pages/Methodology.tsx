import React from 'react';
import { Filter, Search, BarChart2, Crosshair, CheckSquare, PlayCircle } from 'lucide-react';

export const Methodology: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <div className="bg-brand-navy py-16 text-center text-white">
        <h1 className="text-4xl font-bold">Research Methodology</h1>
        <p className="mt-4 text-slate-300">Our 6-Step Process for High-Probability Setups</p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
          
          <Step 
            number="01" 
            title="Market Screening" 
            desc="We use proprietary scanners to filter stocks based on volume shocks, relative strength, and sector momentum."
            icon={Filter}
          />
          <Step 
            number="02" 
            title="Technical Confluence" 
            desc="We look for overlapping signals: Breakouts + RSI Divergence + Moving Average Crossovers."
            icon={BarChart2}
          />
          <Step 
            number="03" 
            title="Fundamental Check" 
            desc="For positional trades, we ensure the company has decent quarterly numbers and no red flags."
            icon={Search}
          />
          <Step 
            number="04" 
            title="Risk:Reward Assessment" 
            desc="If the trade doesn't offer at least 1:2 Risk-Reward, we skip it. Capital protection is priority #1."
            icon={Crosshair}
          />
           <Step 
            number="05" 
            title="Trigger Point Identification" 
            desc="We don't enter early. We wait for the price to cross a specific trigger level to confirm momentum."
            icon={PlayCircle}
          />
           <Step 
            number="06" 
            title="Execution & Follow-up" 
            desc="Once entered, we actively manage the trade with trailing stop losses to lock in profits."
            icon={CheckSquare}
          />
        
        </div>

        {/* Sample Call Preview */}
        <div className="mt-20 bg-slate-50 p-8 rounded-xl border border-slate-200">
           <h2 className="text-2xl font-bold text-brand-navy mb-6 text-center">Sample Research Call Format</h2>
           <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500 max-w-lg mx-auto font-mono text-sm md:text-base">
              <div className="flex justify-between items-center mb-2">
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-bold">INTRADAY BUY</span>
                <span className="text-slate-400 text-xs">10:30 AM</span>
              </div>
              <p className="font-bold text-lg mb-2">RELIANCE EQUITY</p>
              <div className="space-y-1 text-slate-700">
                <p>Buy Above: <span className="font-bold">2450</span></p>
                <p>Stop Loss: <span className="text-red-600 font-bold">2435</span></p>
                <p>Target 1: <span className="text-green-600 font-bold">2470</span></p>
                <p>Target 2: <span className="text-green-600 font-bold">2495</span></p>
              </div>
              <div className="mt-4 text-xs text-slate-500 border-t pt-2">
                Logic: Triangle breakout on 15min chart with high volume.
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

const Step = ({ number, title, desc, icon: Icon }: { number: string, title: string, desc: string, icon: any }) => (
  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-[.is-active]:bg-brand-gold text-slate-500 group-[.is-active]:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
       <Icon size={20} />
    </div>
    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <div className="flex items-center justify-between space-x-2 mb-1">
        <div className="font-bold text-brand-navy text-lg">{title}</div>
        <div className="font-mono text-3xl font-bold text-slate-100">{number}</div>
      </div>
      <div className="text-slate-600 text-sm">{desc}</div>
    </div>
  </div>
);
