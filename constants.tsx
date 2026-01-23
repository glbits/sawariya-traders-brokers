import { Service, PricingPlan, BlogPost, PerformanceData } from './types';
import { TrendingUp, BarChart2, Briefcase, Activity, ShieldCheck, Zap } from 'lucide-react';

export const COMPANY_NAME = "Sawariya Traders ";
export const SEBI_REG_NO = "INA000012345"; // Dummy ID for display
export const CONTACT_PHONE = "+91 98765 43210";
export const CONTACT_EMAIL = "support@apexcapital.com";

export const SERVICES: Service[] = [
  {
    id: 'intraday',
    title: 'Intraday Equity',
    description: 'High-conviction intraday calls for active traders looking for quick momentum moves.',
    features: ['3-4 Calls Daily', 'Entry, Target & Stop Loss', 'Live Market Support', 'Risk: Reward 1:2'],
    suitableFor: 'Active Day Traders',
    riskLevel: 'High',
    icon: Zap
  },
  {
    id: 'options',
    title: 'Options Premium',
    description: 'Strategic Index (Nifty/BankNifty) and Stock Option calls based on Greeks and Volatility.',
    features: ['1-2 Hero Calls Daily', 'Proper Hedge Strategies', 'Expiry Special Trades', 'Capital required: 50k+'],
    suitableFor: 'Options Traders',
    riskLevel: 'Very High',
    icon: Activity
  },
  {
    id: 'swing',
    title: 'Swing & BTST',
    description: 'Capture short-term trends lasting 2-10 days. Ideal for working professionals.',
    features: ['Weekly 3-5 Calls', 'Technical Breakouts', 'Fundamental Backup', 'Peace of Mind Trading'],
    suitableFor: 'Part-time Traders',
    riskLevel: 'Medium',
    icon: TrendingUp
  },
  {
    id: 'portfolio',
    title: 'Portfolio Advisory',
    description: 'Long-term wealth creation ideas based on deep fundamental research and sector rotation.',
    features: ['Quarterly Rebalancing', 'Multibagger Identification', 'Deep Dive Reports', 'Direct Analyst Access'],
    suitableFor: 'Long-term Investors',
    riskLevel: 'Low',
    icon: Briefcase
  }
];

export const PRICING: PricingPlan[] = [
  {
    id: 'monthly',
    title: 'Starter',
    price: '₹5,999',
    duration: '1 Month',
    features: ['Access to 1 Segment', 'Live WhatsApp Support', 'Daily Market Newsletter', 'Basic Risk Management Guide'],
  },
  {
    id: 'quarterly',
    title: 'Pro Trader',
    price: '₹14,999',
    duration: '3 Months',
    features: ['Access to 2 Segments', 'Priority Support', 'Weekly Webinar Access', 'Advanced Risk Analysis', '15% Discount'],
    recommended: true
  },
  {
    id: 'yearly',
    title: 'Elite Investor',
    price: '₹49,999',
    duration: '12 Months',
    features: ['All Access Pass', 'Direct Analyst Call', 'Portfolio Health Checkup', 'Exclusive Seminars', 'Maximum Savings'],
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'market-psychology',
    title: 'Mastering Market Psychology: Why 90% Traders Fail',
    excerpt: 'Trading is 20% strategy and 80% psychology. Learn how to control fear and greed.',
    content: `
      <p>Trading is often perceived as a game of numbers, charts, and indicators. However, seasoned veterans know the real battle is fought within the mind. The market is a reflection of collective human psychology—fear, greed, hope, and regret.</p>
      <h3>The Fear of Missing Out (FOMO)</h3>
      <p>FOMO drives traders to enter positions at the top of a rally, precisely when smart money is exiting. To combat this, one must have a predefined trading plan and the discipline to stick to it.</p>
      <h3>Revenge Trading</h3>
      <p>After a loss, the urge to "make it back" immediately leads to impulsive decisions and larger losses. Accept losses as the cost of doing business.</p>
      <p><strong>Conclusion:</strong> Master your mind before you master the markets.</p>
    `,
    date: 'Oct 12, 2023',
    author: 'Rajiv Mehta, Chief Analyst',
    category: 'Psychology',
    image: 'https://picsum.photos/800/400?random=1'
  },
  {
    id: 'risk-management',
    title: 'The Golden Rule: Risk Management in Volatile Markets',
    excerpt: 'Protecting your capital is more important than making profits. Here is our 1% rule.',
    content: `
      <p>Capital preservation is the primary job of a trader. Profits are the secondary job. Without capital, you have no business.</p>
      <h3>The 1% Rule</h3>
      <p>Never risk more than 1% of your total trading capital on a single trade. This ensures that even a streak of 10 losses only erodes 10% of your portfolio, leaving you in the game.</p>
      <h3>Position Sizing</h3>
      <p>Don't just buy a random quantity. Calculate position size based on your stop loss and risk per trade.</p>
    `,
    date: 'Sep 28, 2023',
    author: 'S. Kapoor, Sr. Risk Manager',
    category: 'Risk Management',
    image: 'https://picsum.photos/800/400?random=2'
  },
  {
    id: 'beginner-guide',
    title: 'A Beginner’s Guide to Technical Analysis',
    excerpt: 'Understanding support, resistance, and trendlines to make informed decisions.',
    content: `
      <p>Technical analysis is the art of reading chart patterns to predict future price movements.</p>
      <h3>Support & Resistance</h3>
      <p>These are the floor and ceiling of price action. Buying at support and selling at resistance is the simplest yet most effective strategy.</p>
      <h3>Trend is Your Friend</h3>
      <p>Always trade in the direction of the dominant trend. Trying to catch a falling knife usually results in injury.</p>
    `,
    date: 'Aug 15, 2023',
    author: 'Team Apex Research',
    category: 'Education',
    image: 'https://picsum.photos/800/400?random=3'
  }
  //// Additional blog post example
  ,
  {
    id: 'macro-outlook-2025',
    title: 'Macro Outlook 2025: Opportunities and Risks',
    excerpt: 'A look at macro trends shaping markets in 2025 and where to position portfolios.',
    content: `
      <p>As economies recover and central banks normalize policy, select sectors stand to benefit while others may face headwinds.</p>
      <h3>Key Themes</h3>
      <ul>
        <li>Inflation normalization and interest rate direction</li>
        <li>Energy transition and green investments</li>
        <li>Supply-chain reshoring and manufacturing revival</li>
      </ul>
      <p>Positioning should balance growth exposure with defensive, high-quality names.</p>
    `,
    date: 'Dec 10, 2025',
    author: 'Macro Team',
    category: 'Macro',
    image: 'https://picsum.photos/800/400?random=4'
  }
  //// up to 10 blog posts can be added
];

export const PERFORMANCE_DATA: PerformanceData[] = [
  { month: 'Jan', calls: 45, accuracy: 78, roi: 12.5 },
  { month: 'Feb', calls: 42, accuracy: 81, roi: 15.2 },
  { month: 'Mar', calls: 50, accuracy: 74, roi: 8.4 },
  { month: 'Apr', calls: 48, accuracy: 85, roi: 18.1 },
  { month: 'May', calls: 40, accuracy: 72, roi: 5.5 },
  { month: 'Jun', calls: 55, accuracy: 80, roi: 14.8 },
];
