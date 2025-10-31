import { NewsItem, SearchConfig } from '@/types';
import { calculateAuthenticScore, calculateMarketImpactScore, analyzeSentiment } from './scoring';

// Simulated news data generation
export async function fetchNewsFromWebScraping(
  urls: string[],
  keywords: string[]
): Promise<NewsItem[]> {
  // In production, this would use actual web scraping with Cheerio
  const mockNews: NewsItem[] = [];

  const categories = [
    'Regulatory Affairs',
    'Clinical Development',
    'Market Access',
    'Manufacturing',
    'Commercial Strategy'
  ];

  const subCategories: { [key: string]: string[] } = {
    'Regulatory Affairs': ['FDA Approvals', 'EMA Approvals', 'Submissions', 'Compliance'],
    'Clinical Development': ['Phase I', 'Phase II', 'Phase III', 'Trial Results'],
    'Market Access': ['Pricing', 'Reimbursement', 'Market Entry', 'Competition'],
    'Manufacturing': ['Production', 'Quality Control', 'Supply Chain', 'Facilities'],
    'Commercial Strategy': ['Partnerships', 'M&A', 'Market Share', 'Launch Strategy']
  };

  const companies = [
    'Pfizer', 'Novartis', 'Amgen', 'Sandoz', 'Teva',
    'Biocon', 'Samsung Bioepis', 'Celltrion', 'Mylan', 'Coherus'
  ];

  for (let i = 0; i < 8; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const subCategory = subCategories[category][
      Math.floor(Math.random() * subCategories[category].length)
    ];
    const company = companies[Math.floor(Math.random() * companies.length)];

    const title = generateTitle(category, subCategory, company, keywords);
    const description = generateDescription(category, subCategory, company, keywords);

    const authenticScore = calculateAuthenticScore(
      title,
      description,
      'BioPharma News',
      urls[0] || 'https://example.com'
    );

    const marketImpactScore = calculateMarketImpactScore(
      title,
      description,
      company,
      keywords
    );

    mockNews.push({
      id: `ws-${Date.now()}-${i}`,
      title,
      description,
      url: urls[0] || `https://example.com/news/${i}`,
      source: 'BioPharma News',
      publishedDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      category,
      subCategory,
      company,
      keywords: keywords.slice(0, Math.floor(Math.random() * 3) + 1),
      authenticScore,
      marketImpactScore,
      sentiment: analyzeSentiment(title, description),
      searchMethod: 'web-scraping'
    });
  }

  return mockNews;
}

export async function fetchNewsFromWebSearch(
  keywords: string[],
  companies: string[]
): Promise<NewsItem[]> {
  // In production, this would use actual search APIs
  const mockNews: NewsItem[] = [];

  const categories = [
    'Regulatory Affairs',
    'Clinical Development',
    'Market Access',
    'Manufacturing',
    'Commercial Strategy'
  ];

  const subCategories: { [key: string]: string[] } = {
    'Regulatory Affairs': ['FDA Approvals', 'EMA Approvals', 'Submissions', 'Compliance'],
    'Clinical Development': ['Phase I', 'Phase II', 'Phase III', 'Trial Results'],
    'Market Access': ['Pricing', 'Reimbursement', 'Market Entry', 'Competition'],
    'Manufacturing': ['Production', 'Quality Control', 'Supply Chain', 'Facilities'],
    'Commercial Strategy': ['Partnerships', 'M&A', 'Market Share', 'Launch Strategy']
  };

  for (let i = 0; i < 6; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const subCategory = subCategories[category][
      Math.floor(Math.random() * subCategories[category].length)
    ];
    const company = companies[Math.floor(Math.random() * companies.length)];

    const title = generateTitle(category, subCategory, company, keywords);
    const description = generateDescription(category, subCategory, company, keywords);

    const authenticScore = calculateAuthenticScore(
      title,
      description,
      'Pharmaceutical Times',
      'https://pharmatimes.com'
    );

    const marketImpactScore = calculateMarketImpactScore(
      title,
      description,
      company,
      keywords
    );

    mockNews.push({
      id: `search-${Date.now()}-${i}`,
      title,
      description,
      url: `https://pharmatimes.com/news/${i}`,
      source: 'Pharmaceutical Times',
      publishedDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      category,
      subCategory,
      company,
      keywords: keywords.slice(0, Math.floor(Math.random() * 3) + 1),
      authenticScore,
      marketImpactScore,
      sentiment: analyzeSentiment(title, description),
      searchMethod: 'web-search'
    });
  }

  return mockNews;
}

export async function fetchNewsFromAISearch(
  keywords: string[],
  companies: string[]
): Promise<NewsItem[]> {
  // In production, this would use AI-powered search and analysis
  const mockNews: NewsItem[] = [];

  const categories = [
    'Regulatory Affairs',
    'Clinical Development',
    'Market Access',
    'Manufacturing',
    'Commercial Strategy'
  ];

  const subCategories: { [key: string]: string[] } = {
    'Regulatory Affairs': ['FDA Approvals', 'EMA Approvals', 'Submissions', 'Compliance'],
    'Clinical Development': ['Phase I', 'Phase II', 'Phase III', 'Trial Results'],
    'Market Access': ['Pricing', 'Reimbursement', 'Market Entry', 'Competition'],
    'Manufacturing': ['Production', 'Quality Control', 'Supply Chain', 'Facilities'],
    'Commercial Strategy': ['Partnerships', 'M&A', 'Market Share', 'Launch Strategy']
  };

  for (let i = 0; i < 7; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const subCategory = subCategories[category][
      Math.floor(Math.random() * subCategories[category].length)
    ];
    const company = companies[Math.floor(Math.random() * companies.length)];

    const title = generateTitle(category, subCategory, company, keywords);
    const description = generateDescription(category, subCategory, company, keywords);

    const authenticScore = calculateAuthenticScore(
      title,
      description,
      'FDA News',
      'https://fda.gov'
    );

    const marketImpactScore = calculateMarketImpactScore(
      title,
      description,
      company,
      keywords
    );

    mockNews.push({
      id: `ai-${Date.now()}-${i}`,
      title,
      description,
      url: `https://fda.gov/biosimilars/${i}`,
      source: 'FDA News',
      publishedDate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
      category,
      subCategory,
      company,
      keywords: keywords.slice(0, Math.floor(Math.random() * 3) + 1),
      authenticScore,
      marketImpactScore,
      sentiment: analyzeSentiment(title, description),
      searchMethod: 'ai-search'
    });
  }

  return mockNews;
}

function generateTitle(category: string, subCategory: string, company: string, keywords: string[]): string {
  const templates = [
    `${company} Announces ${subCategory} Progress in Biosimilar Development`,
    `${subCategory}: ${company} Receives Positive Results for Biosimilar Candidate`,
    `Breaking: ${company} Files ${subCategory} for Next-Generation Biosimilar`,
    `${company}'s Biosimilar Shows Promise in ${subCategory} Phase`,
    `${category} Update: ${company} Advances ${keywords[0] || 'Biosimilar'} Portfolio`,
    `${company} Reports ${subCategory} Milestone in ${keywords[0] || 'Biosimilar'} Program`
  ];

  return templates[Math.floor(Math.random() * templates.length)];
}

function generateDescription(category: string, subCategory: string, company: string, keywords: string[]): string {
  const templates = [
    `${company} today announced significant developments in their biosimilar program related to ${subCategory}. The company's ${keywords[0] || 'biosimilar'} candidate has demonstrated promising results in recent evaluations. This advancement represents a major step forward in the ${category} domain and could have substantial implications for market dynamics. Industry analysts are closely monitoring the situation as ${company} continues to expand its biosimilar portfolio.`,
    `In a major ${category} announcement, ${company} has achieved a key ${subCategory} milestone for its ${keywords[0] || 'biosimilar'} product. The development comes as the biosimilar market continues to evolve rapidly, with increasing competition and regulatory scrutiny. ${company}'s progress in this area demonstrates their commitment to advancing affordable treatment options while maintaining high quality standards.`,
    `${company} has reported breakthrough results in ${subCategory} activities for their leading biosimilar candidate targeting ${keywords[0] || 'therapeutic area'}. The ${category} implications of this development are significant, potentially reshaping competitive dynamics in the biosimilar space. Experts suggest this could accelerate the company's path to market entry and strengthen their position among biosimilar manufacturers.`
  ];

  return templates[Math.floor(Math.random() * templates.length)];
}

export async function fetchAllNews(config: SearchConfig): Promise<NewsItem[]> {
  const allNews: NewsItem[] = [];

  // Fetch from all sources
  const urls = Object.values(config.companyUrls).flat();

  const [scrapedNews, searchedNews, aiNews] = await Promise.all([
    fetchNewsFromWebScraping(urls, config.keywords),
    fetchNewsFromWebSearch(config.keywords, config.companies),
    fetchNewsFromAISearch(config.keywords, config.companies)
  ]);

  allNews.push(...scrapedNews, ...searchedNews, ...aiNews);

  // Filter by time interval
  const cutoffDate = new Date(Date.now() - config.timeInterval * 60 * 60 * 1000);
  const filteredNews = allNews.filter(item => item.publishedDate >= cutoffDate);

  // Apply score filters if specified
  let finalNews = filteredNews;
  if (config.minAuthenticScore) {
    finalNews = finalNews.filter(item => item.authenticScore >= config.minAuthenticScore!);
  }
  if (config.minMarketImpactScore) {
    finalNews = finalNews.filter(item => item.marketImpactScore >= config.minMarketImpactScore!);
  }

  // Sort by publication date (newest first)
  finalNews.sort((a, b) => b.publishedDate.getTime() - a.publishedDate.getTime());

  return finalNews;
}
