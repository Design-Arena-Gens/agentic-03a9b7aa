'use client';

import { NewsItem } from '@/types';
import { ExternalLink, Calendar, Building2, Tag, TrendingUp, ShieldCheck } from 'lucide-react';
import { format } from 'date-fns';

interface NewsCardProps {
  news: NewsItem;
  selectedColumns: string[];
}

export default function NewsCard({ news, selectedColumns }: NewsCardProps) {
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'bg-green-100 text-green-800';
      case 'negative':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getSearchMethodBadge = (method: string) => {
    const colors = {
      'web-scraping': 'bg-purple-100 text-purple-800',
      'web-search': 'bg-blue-100 text-blue-800',
      'ai-search': 'bg-indigo-100 text-indigo-800'
    };
    return colors[method as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const shouldShow = (column: string) => selectedColumns.length === 0 || selectedColumns.includes(column);

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <a
            href={news.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-semibold text-gray-900 hover:text-primary-600 transition-colors line-clamp-2"
          >
            {news.title}
          </a>
          <div className="flex items-center gap-3 mt-2 text-sm text-gray-500">
            {shouldShow('publishedDate') && (
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {format(new Date(news.publishedDate), 'MMM dd, yyyy')}
              </div>
            )}
            {shouldShow('source') && (
              <span>• {news.source}</span>
            )}
          </div>
        </div>

        <a
          href={news.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 p-2 text-gray-400 hover:text-primary-600 transition-colors"
        >
          <ExternalLink className="w-5 h-5" />
        </a>
      </div>

      {/* Description */}
      {shouldShow('description') && (
        <p className="text-gray-700 text-sm mb-4 line-clamp-3">{news.description}</p>
      )}

      {/* Metadata */}
      <div className="flex flex-wrap gap-2 mb-4">
        {shouldShow('category') && (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-800 text-xs font-medium rounded-full">
            <Tag className="w-3 h-3" />
            {news.category}
          </span>
        )}

        {shouldShow('subCategory') && (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded-full">
            {news.subCategory}
          </span>
        )}

        {shouldShow('company') && (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded-full">
            <Building2 className="w-3 h-3" />
            {news.company}
          </span>
        )}

        {shouldShow('sentiment') && (
          <span className={`px-3 py-1 text-xs font-medium rounded-full ${getSentimentColor(news.sentiment)}`}>
            {news.sentiment.charAt(0).toUpperCase() + news.sentiment.slice(1)}
          </span>
        )}

        {shouldShow('searchMethod') && (
          <span className={`px-3 py-1 text-xs font-medium rounded-full ${getSearchMethodBadge(news.searchMethod)}`}>
            {news.searchMethod.replace('-', ' ').toUpperCase()}
          </span>
        )}
      </div>

      {/* Keywords */}
      {shouldShow('keywords') && news.keywords.length > 0 && (
        <div className="mb-4">
          <div className="flex flex-wrap gap-1.5">
            {news.keywords.map((keyword, idx) => (
              <span key={idx} className="px-2 py-0.5 bg-gray-50 text-gray-600 text-xs rounded border border-gray-200">
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Scores */}
      <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
        {shouldShow('authenticScore') && (
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Authentic Score</p>
              <p className={`text-lg font-semibold ${getScoreColor(news.authenticScore)}`}>
                {news.authenticScore}
              </p>
            </div>
          </div>
        )}

        {shouldShow('marketImpactScore') && (
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Market Impact</p>
              <p className={`text-lg font-semibold ${getScoreColor(news.marketImpactScore)}`}>
                {news.marketImpactScore}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
