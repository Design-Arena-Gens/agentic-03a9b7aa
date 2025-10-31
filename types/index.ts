export interface NewsItem {
  id: string;
  title: string;
  description: string;
  url: string;
  source: string;
  publishedDate: Date;
  category: string;
  subCategory: string;
  company: string;
  keywords: string[];
  authenticScore: number;
  marketImpactScore: number;
  sentiment: 'positive' | 'negative' | 'neutral';
  searchMethod: 'web-scraping' | 'web-search' | 'ai-search';
}

export interface SearchConfig {
  keywords: string[];
  companies: string[];
  companyUrls: { [company: string]: string[] };
  categories: string[];
  timeInterval: number; // in hours
  minAuthenticScore?: number;
  minMarketImpactScore?: number;
}

export interface FilterConfig {
  keywords: string[];
  companies: string[];
  categories: string[];
  subCategories: string[];
  dateFrom?: Date;
  dateTo?: Date;
  minAuthenticScore?: number;
  minMarketImpactScore?: number;
  searchMethods: string[];
  sentiment?: string[];
}

export interface NewsletterConfig {
  selectedColumns: string[];
  recipients: string[];
  frequency: 'daily' | 'weekly' | 'monthly' | 'custom';
  customInterval?: number;
  includeCharts: boolean;
  filters: FilterConfig;
}

export interface UploadedConfig {
  keywords: string[];
  companies: string[];
  companyUrls: { [company: string]: string[] };
  categories: string[];
  searchInterval?: number;
}
