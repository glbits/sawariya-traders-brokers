export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  suitableFor: string;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Very High';
  icon: React.ElementType;
}

export interface PricingPlan {
  id: string;
  title: string;
  price: string;
  duration: string;
  features: string[];
  recommended?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string; // HTML or Markdown string
  date: string;
  author: string;
  category: string;
  image: string;
}

export interface PerformanceData {
  month: string;
  calls: number;
  accuracy: number;
  roi: number;
}