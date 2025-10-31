'use client';

import { useState, useEffect } from 'react';
import { NewsItem, SearchConfig, NewsletterConfig, UploadedConfig } from '@/types';
import { fetchAllNews } from '@/lib/newsService';
import FileUpload from '@/components/FileUpload';
import NewsFilter from '@/components/NewsFilter';
import NewsCard from '@/components/NewsCard';
import NewsletterConfigComponent from '@/components/NewsletterConfig';
import Dashboard from '@/components/Dashboard';
import { Search, Loader2, RefreshCw, BarChart3, Newspaper, Settings } from 'lucide-react';

export default function Home() {
  const [view, setView] = useState<'dashboard' | 'news'>('dashboard');
  const [allNews, setAllNews] = useState<NewsItem[]>([]);
  const [filteredNews, setFilteredNews] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchConfig, setSearchConfig] = useState<SearchConfig>({
    keywords: ['biosimilar', 'adalimumab', 'rituximab'],
    companies: ['Pfizer', 'Novartis', 'Amgen', 'Sandoz'],
    companyUrls: {
      'Pfizer': ['https://www.pfizer.com/news'],
      'Novartis': ['https://www.novartis.com/news'],
      'Amgen': ['https://www.amgen.com/newsroom'],
      'Sandoz': ['https://www.sandoz.com/news']
    },
    categories: ['Regulatory Affairs', 'Clinical Development', 'Market Access'],
    timeInterval: 168 // 7 days in hours
  });
  const [newsletterConfig, setNewsletterConfig] = useState<NewsletterConfig>({
    selectedColumns: [],
    recipients: [],
    frequency: 'daily',
    includeCharts: true,
    filters: {
      keywords: [],
      companies: [],
      categories: [],
      subCategories: [],
      minAuthenticScore: 0,
      minMarketImpactScore: 0,
      searchMethods: [],
      sentiment: []
    }
  });
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [lastFetchTime, setLastFetchTime] = useState<Date | null>(null);

  const handleConfigLoaded = (config: UploadedConfig) => {
    setSearchConfig(prev => ({
      ...prev,
      keywords: config.keywords.length > 0 ? config.keywords : prev.keywords,
      companies: config.companies.length > 0 ? config.companies : prev.companies,
      companyUrls: Object.keys(config.companyUrls).length > 0 ? config.companyUrls : prev.companyUrls,
      categories: config.categories.length > 0 ? config.categories : prev.categories,
      timeInterval: config.searchInterval || prev.timeInterval
    }));
  };

  const fetchNews = async () => {
    setIsLoading(true);
    try {
      const news = await fetchAllNews(searchConfig);
      setAllNews(news);
      setFilteredNews(news);
      setLastFetchTime(new Date());
    } catch (error) {
      console.error('Error fetching news:', error);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    fetchNews();
  }, []);

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        fetchNews();
      }, searchConfig.timeInterval * 60 * 60 * 1000);

      return () => clearInterval(interval);
    }
  }, [autoRefresh, searchConfig.timeInterval]);

  const handleNewsletterSave = (config: NewsletterConfig) => {
    setNewsletterConfig(config);
    // In production, this would send the configuration to a backend service
    alert('Newsletter configuration saved! (In production, this would be sent to the backend)');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Biosimilar News Monitor</h1>
              <p className="text-sm text-gray-500 mt-1">
                Comprehensive news monitoring and delivery system
              </p>
            </div>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  checked={autoRefresh}
                  onChange={(e) => setAutoRefresh(e.target.checked)}
                  className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                />
                Auto-refresh ({searchConfig.timeInterval}h)
              </label>
              <button
                onClick={fetchNews}
                disabled={isLoading}
                className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <RefreshCw className="w-5 h-5" />
                )}
                Refresh News
              </button>
              <NewsletterConfigComponent onSave={handleNewsletterSave} />
            </div>
          </div>

          {lastFetchTime && (
            <p className="text-xs text-gray-500 mt-2">
              Last updated: {lastFetchTime.toLocaleString()}
            </p>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* View Toggle */}
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => setView('dashboard')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              view === 'dashboard'
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            <BarChart3 className="w-5 h-5" />
            Dashboard
          </button>
          <button
            onClick={() => setView('news')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              view === 'news'
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            <Newspaper className="w-5 h-5" />
            News Feed
          </button>
        </div>

        {view === 'dashboard' ? (
          <div className="space-y-6">
            <FileUpload onConfigLoaded={handleConfigLoaded} />
            {allNews.length > 0 && <Dashboard news={allNews} />}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Filter Section */}
            {allNews.length > 0 && (
              <NewsFilter
                news={allNews}
                onFilterChange={setFilteredNews}
              />
            )}

            {/* Results Summary */}
            {allNews.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Showing <span className="font-semibold text-gray-900">{filteredNews.length}</span> of{' '}
                    <span className="font-semibold text-gray-900">{allNews.length}</span> articles
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>
                      Avg Authentic Score:{' '}
                      <span className="font-semibold text-primary-600">
                        {Math.round(
                          filteredNews.reduce((sum, item) => sum + item.authenticScore, 0) /
                            filteredNews.length || 0
                        )}
                      </span>
                    </span>
                    <span>
                      Avg Market Impact:{' '}
                      <span className="font-semibold text-primary-600">
                        {Math.round(
                          filteredNews.reduce((sum, item) => sum + item.marketImpactScore, 0) /
                            filteredNews.length || 0
                        )}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* News Grid */}
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="w-12 h-12 text-primary-600 animate-spin mb-4" />
                <p className="text-gray-600">Fetching latest news...</p>
              </div>
            ) : filteredNews.length > 0 ? (
              <div className="grid grid-cols-1 gap-6">
                {filteredNews.map((news) => (
                  <NewsCard
                    key={news.id}
                    news={news}
                    selectedColumns={newsletterConfig.selectedColumns}
                  />
                ))}
              </div>
            ) : allNews.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No news articles yet</h3>
                <p className="text-gray-600 mb-6">
                  Upload a configuration file or click "Refresh News" to start monitoring
                </p>
                <button
                  onClick={fetchNews}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  <RefreshCw className="w-5 h-5" />
                  Fetch News
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No articles match your filters</h3>
                <p className="text-gray-600">
                  Try adjusting your filter criteria to see more results
                </p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
