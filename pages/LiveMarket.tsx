import React, { useEffect, useRef } from 'react';
import TradingViewWidget from '../components/TradingViewWidget';

type WidgetConfig = {
  ref: React.RefObject<HTMLDivElement>;
  src: string;
  settings: Record<string, unknown>;
};

export const LiveMarket: React.FC = () => {
  const marketOverviewRef = useRef<HTMLDivElement>(null);
  const advancedChartRef = useRef<HTMLDivElement>(null);
  const screenerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const widgets: WidgetConfig[] = [
      {
        ref: marketOverviewRef,
        src: 'https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js',
        settings: {
          colorTheme: 'light',
          dateRange: '12M',
          showChart: true,
          locale: 'en',
          width: '100%',
          height: 660,
          isTransparent: false,
          showSymbolLogo: true,
          showFloatingTooltip: true,
          tabs: [
            {
              title: 'Indian Indices',
              symbols: [
                { s: 'NSE:NIFTY', d: 'Nifty 50' },
                { s: 'NSE:BANKNIFTY', d: 'Bank Nifty' },
                { s: 'NSE:CNXIT', d: 'Nifty IT' },
                { s: 'NSE:CNXAUTO', d: 'Nifty Auto' }
              ],
              originalTitle: 'Indian Indices'
            },
            {
              title: 'Indian Stocks',
              symbols: [
                { s: 'NSE:RELIANCE', d: 'Reliance' },
                { s: 'NSE:HDFCBANK', d: 'HDFC Bank' },
                { s: 'NSE:TCS', d: 'TCS' },
                { s: 'NSE:INFY', d: 'Infosys' },
                { s: 'NSE:ICICIBANK', d: 'ICICI Bank' },
                { s: 'NSE:SBIN', d: 'SBI' }
              ],
              originalTitle: 'Indian Stocks'
            },
            {
              title: 'Global Indices',
              symbols: [
                { s: 'FOREXCOM:SPXUSD', d: 'S&P 500' },
                { s: 'INDEX:DJI', d: 'Dow Jones' },
                { s: 'NASDAQ:NDX', d: 'Nasdaq 100' },
                { s: 'INDEX:DAX', d: 'DAX' }
              ],
              originalTitle: 'Global Indices'
            }
          ]
        }
      },
      {
        ref: advancedChartRef,
        src: 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js',
        settings: {
          autosize: true,
          // Use an embeddable stock symbol and prevent symbol change to avoid TradingView's "only available" popup
          symbol: 'NSE:RELIANCE',
          interval: 'D',
          timezone: 'Asia/Kolkata',
          theme: 'light',
          style: '1',
          locale: 'en',
          hide_top_toolbar: false,
          withdateranges: true,
            allow_symbol_change: false,
          calendar: true,
          support_host: 'https://www.tradingview.com'
        }
      },
      {
        ref: screenerRef,
        src: 'https://s3.tradingview.com/external-embedding/embed-widget-screener.js',
        settings: {
          width: '100%',
          height: 520,
          defaultColumn: 'overview',
          defaultScreen: 'most_actives',
          market: 'india',
          showToolbar: true,
          colorTheme: 'light',
          locale: 'en'
        }
      }
    ];

    widgets.forEach(({ ref, src, settings }) => {
      const container = ref.current;
      if (!container) return;

      // Remove previous scripts but keep placeholder content
      container.querySelectorAll('script').forEach((node) => node.remove());

      const script = document.createElement('script');
      script.src = src;
      script.type = 'text/javascript';
      script.async = true;
      script.innerHTML = JSON.stringify(settings);
      container.appendChild(script);
    });

    return () => {
      widgets.forEach(({ ref }) => {
        if (ref.current) ref.current.innerHTML = '';
      });
    };
  }, []);

  // Remove TradingView "This symbol is only available" modal if it appears
  useEffect(() => {
    const phrase = 'This symbol is only available';

    const removeIfContains = (el: HTMLElement) => {
      try {
        if (el && el.innerText && el.innerText.includes(phrase)) {
          // Remove the nearest reasonable container (modal/dialog)
          const modal = el.closest('div') || el;
          modal.remove();
          return true;
        }
      } catch (e) {}
      return false;
    };

    // Clean up any existing nodes
    document.querySelectorAll('body *').forEach((node) => {
      if (node instanceof HTMLElement) removeIfContains(node);
    });

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of Array.from(m.addedNodes)) {
          if (!(node instanceof HTMLElement)) continue;
          if (removeIfContains(node)) continue;
          // also check descendants
          node.querySelectorAll('*').forEach((child) => {
            if (child instanceof HTMLElement) removeIfContains(child);
          });
        }
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-brand-navy text-white py-12 text-center">
        <h1 className="text-3xl font-bold">Live Market</h1>
        <p className="mt-3 text-slate-200 max-w-3xl mx-auto">
          Real-time market dashboard powered by TradingView. Keep this page open during market hours.
        </p>
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12 space-y-10">
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <div>
              <p className="text-sm font-semibold text-brand-navy uppercase tracking-wide">Market Overview</p>
              <p className="text-xs text-slate-500">Indices, equities, commodities, and crypto in one view.</p>
            </div>
            <a
              href="https://www.tradingview.com/widget/"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-bold text-brand-navy bg-brand-gold hover:bg-brand-lightGold px-4 py-2 rounded-full transition-colors"
            >
              Powered by TradingView
            </a>
          </div>

          {/* Live trading chart */}
          <div
            className="relative overflow-hidden rounded-lg border border-slate-100 bg-slate-50 mb-6"
            style={{ minHeight: 520, height: 520 }}
          >
            <TradingViewWidget />
          </div>

          <div className="relative overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
            <div className="tradingview-widget-container" ref={marketOverviewRef}>
              <div className="tradingview-widget-container__widget" />
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-500">
            Data provided via the free TradingView widget. Quotes may be delayed; use for research only.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <div>
              <p className="text-sm font-semibold text-brand-navy uppercase tracking-wide">Advanced Chart</p>
              <p className="text-xs text-slate-500">Interactive chart with multiple timeframes and indicators.</p>
            </div>
            <div className="text-xs text-slate-500">Default: Reliance (changeable)</div>
          </div>

          <div
            className="relative overflow-hidden rounded-lg border border-slate-100 bg-slate-50"
            style={{ minHeight: 520, height: 520 }}
          >
            <div
              className="tradingview-widget-container h-full"
              ref={advancedChartRef}
              style={{ height: '100%' }}
            >
              <div className="tradingview-widget-container__widget h-full" style={{ height: '100%' }} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-semibold text-brand-navy uppercase tracking-wide">Market Screener</p>
              <span className="text-xs text-slate-500">Most actives · India</span>
            </div>
            <div className="relative overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
              <div className="tradingview-widget-container" ref={screenerRef}>
                <div className="tradingview-widget-container__widget" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

