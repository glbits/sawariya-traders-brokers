import React, { useEffect, useRef } from 'react';

export const TickerBar: React.FC = () => {
  const tickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!tickerRef.current) return;

    // Remove any existing scripts
    tickerRef.current.innerHTML = '';

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      // Replaced with popular Indian stocks and NIFTY index
      symbols: [
        { proName: 'NSE:RELIANCE', title: 'Reliance' },
        { proName: 'NSE:TCS', title: 'TCS' },
        { proName: 'NSE:INFY', title: 'Infosys' },
        { proName: 'NSE:HDFCBANK', title: 'HDFC Bank' },
        { proName: 'NSE:ICICIBANK', title: 'ICICI Bank' },
        { proName: 'NSE:SBIN', title: 'State Bank' },
        { proName: 'NSE:ITC', title: 'ITC' },
        { proName: 'NSE:LT', title: 'Larsen & Toubro' },
        { proName: 'NSE:AXISBANK', title: 'Axis Bank' },
        { proName: 'NSE:BAJFINANCE', title: 'Bajaj Finance' },
        { proName: 'NSE:NIFTY', title: 'NIFTY 50' }
      ],
      showSymbolLogo: true,
      colorTheme: 'light',
      isTransparent: false,
      displayMode: 'adaptive',
      locale: 'en'
    });

    tickerRef.current.appendChild(script);

    return () => {
      if (tickerRef.current) {
        tickerRef.current.innerHTML = '';
      }
    };
  }, []);

  return (
    <div className="bg-white border-b border-slate-200 shadow-sm">
      <div className="tradingview-widget-container" ref={tickerRef}>
        <div className="tradingview-widget-container__widget" style={{ height: '46px' }} />
      </div>
    </div>
  );
};


