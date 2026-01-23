import React, { useEffect, useRef, memo } from 'react';

const TradingViewWidget: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const HEIGHT = 520;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Remove any previous injected script only (keep widget placeholder)
    container.querySelectorAll('script').forEach((node) => node.remove());

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = `
      {
        "allow_symbol_change": false,
        "calendar": false,
        "details": false,
        "hide_side_toolbar": false,
        "hide_top_toolbar": false,
        "hide_legend": false,
        "hide_volume": false,
        "hotlist": false,
        "interval": "D",
        "locale": "en",
        "save_image": true,
        "style": "1",
        // Default to an embeddable stock symbol to avoid TradingView's "only available" popup
        "symbol": "NSE:RELIANCE",
        "theme": "light",
        "timezone": "Asia/Kolkata",
        "withdateranges": true,
        "compareSymbols": [],
        "studies": [],
        "autosize": true,
        "width": "100%"
      }`;

    container.appendChild(script);

    return () => {
      container.querySelectorAll('script').forEach((node) => node.remove());
    };
  }, []);

  return (
    <div
      className="tradingview-widget-container"
      ref={containerRef}
      style={{ height: '100%', width: '100%' }}
    >
      <div
        className="tradingview-widget-container__widget"
        style={{ height: '100%', width: '100%' }}
      />
      <div className="tradingview-widget-copyright">
        <a
          href="https://www.tradingview.com/symbols/NSE-RELIANCE/"
          rel="noopener nofollow"
          target="_blank"
        >
          <span className="blue-text">Reliance chart</span>
        </a>
        <span className="trademark"> by TradingView</span>
      </div>
    </div>
  );
};

export default memo(TradingViewWidget);

