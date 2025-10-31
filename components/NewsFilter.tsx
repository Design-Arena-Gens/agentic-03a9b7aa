'use client';

import { useState, useEffect } from 'react';
import { FilterConfig, NewsItem } from '@/types';
import { Filter, X, ChevronDown, ChevronUp } from 'lucide-react';

interface NewsFilterProps {
  news: NewsItem[];
  onFilterChange: (filteredNews: NewsItem[]) => void;
}

export default function NewsFilter({ news, onFilterChange }: NewsFilterProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState<FilterConfig>({
    keywords: [],
    companies: [],
    categories: [],
    subCategories: [],
    minAuthenticScore: 0,
    minMarketImpactScore: 0,
    searchMethods: [],
    sentiment: []
  });

  const [availableOptions, setAvailableOptions] = useState({
    keywords: [] as string[],
    companies: [] as string[],
    categories: [] as string[],
    subCategories: [] as string[],
    searchMethods: ['web-scraping', 'web-search', 'ai-search'] as string[],
    sentiment: ['positive', 'neutral', 'negative'] as string[]
  });

  useEffect(() => {
    // Extract unique values from news items
    const keywords = new Set<string>();
    const companies = new Set<string>();
    const categories = new Set<string>();
    const subCategories = new Set<string>();

    news.forEach(item => {
      item.keywords.forEach(k => keywords.add(k));
      companies.add(item.company);
      categories.add(item.category);
      subCategories.add(item.subCategory);
    });

    setAvailableOptions(prev => ({
      ...prev,
      keywords: Array.from(keywords).sort(),
      companies: Array.from(companies).sort(),
      categories: Array.from(categories).sort(),
      subCategories: Array.from(subCategories).sort()
    }));
  }, [news]);

  useEffect(() => {
    applyFilters();
  }, [filters, news]);

  const applyFilters = () => {
    let filtered = [...news];

    // Keyword filter
    if (filters.keywords.length > 0) {
      filtered = filtered.filter(item =>
        filters.keywords.some(keyword =>
          item.keywords.includes(keyword) ||
          item.title.toLowerCase().includes(keyword.toLowerCase()) ||
          item.description.toLowerCase().includes(keyword.toLowerCase())
        )
      );
    }

    // Company filter
    if (filters.companies.length > 0) {
      filtered = filtered.filter(item => filters.companies.includes(item.company));
    }

    // Category filter
    if (filters.categories.length > 0) {
      filtered = filtered.filter(item => filters.categories.includes(item.category));
    }

    // SubCategory filter
    if (filters.subCategories.length > 0) {
      filtered = filtered.filter(item => filters.subCategories.includes(item.subCategory));
    }

    // Score filters
    if (filters.minAuthenticScore) {
      filtered = filtered.filter(item => item.authenticScore >= filters.minAuthenticScore!);
    }

    if (filters.minMarketImpactScore) {
      filtered = filtered.filter(item => item.marketImpactScore >= filters.minMarketImpactScore!);
    }

    // Search method filter
    if (filters.searchMethods.length > 0) {
      filtered = filtered.filter(item => filters.searchMethods.includes(item.searchMethod));
    }

    // Sentiment filter
    if (filters.sentiment && filters.sentiment.length > 0) {
      filtered = filtered.filter(item => filters.sentiment!.includes(item.sentiment));
    }

    // Date range filter
    if (filters.dateFrom) {
      filtered = filtered.filter(item => item.publishedDate >= filters.dateFrom!);
    }

    if (filters.dateTo) {
      filtered = filtered.filter(item => item.publishedDate <= filters.dateTo!);
    }

    onFilterChange(filtered);
  };

  const toggleFilter = (type: keyof FilterConfig, value: string) => {
    setFilters(prev => {
      const currentArray = prev[type] as string[];
      const newArray = currentArray.includes(value)
        ? currentArray.filter(v => v !== value)
        : [...currentArray, value];

      return { ...prev, [type]: newArray };
    });
  };

  const clearAllFilters = () => {
    setFilters({
      keywords: [],
      companies: [],
      categories: [],
      subCategories: [],
      minAuthenticScore: 0,
      minMarketImpactScore: 0,
      searchMethods: [],
      sentiment: []
    });
  };

  const activeFilterCount =
    filters.keywords.length +
    filters.companies.length +
    filters.categories.length +
    filters.subCategories.length +
    filters.searchMethods.length +
    (filters.sentiment?.length || 0) +
    (filters.minAuthenticScore ? 1 : 0) +
    (filters.minMarketImpactScore ? 1 : 0);

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200">
      <div
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          <Filter className="w-5 h-5 text-primary-600" />
          <h3 className="font-semibold text-gray-900">Advanced Filters</h3>
          {activeFilterCount > 0 && (
            <span className="px-2 py-1 text-xs font-medium text-white bg-primary-600 rounded-full">
              {activeFilterCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                clearAllFilters();
              }}
              className="text-sm text-red-600 hover:text-red-700 font-medium"
            >
              Clear All
            </button>
          )}
          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </div>

      {isExpanded && (
        <div className="p-4 border-t border-gray-200 space-y-6">
          {/* Keywords */}
          <FilterSection
            title="Keywords"
            options={availableOptions.keywords}
            selected={filters.keywords}
            onToggle={(value) => toggleFilter('keywords', value)}
          />

          {/* Companies */}
          <FilterSection
            title="Companies"
            options={availableOptions.companies}
            selected={filters.companies}
            onToggle={(value) => toggleFilter('companies', value)}
          />

          {/* Categories */}
          <FilterSection
            title="Categories"
            options={availableOptions.categories}
            selected={filters.categories}
            onToggle={(value) => toggleFilter('categories', value)}
          />

          {/* SubCategories */}
          <FilterSection
            title="Sub-Categories"
            options={availableOptions.subCategories}
            selected={filters.subCategories}
            onToggle={(value) => toggleFilter('subCategories', value)}
          />

          {/* Search Methods */}
          <FilterSection
            title="Search Methods"
            options={availableOptions.searchMethods}
            selected={filters.searchMethods}
            onToggle={(value) => toggleFilter('searchMethods', value)}
          />

          {/* Sentiment */}
          <FilterSection
            title="Sentiment"
            options={availableOptions.sentiment}
            selected={filters.sentiment || []}
            onToggle={(value) => toggleFilter('sentiment', value)}
          />

          {/* Score Filters */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Minimum Authentic Score: {filters.minAuthenticScore}
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={filters.minAuthenticScore}
              onChange={(e) => setFilters(prev => ({ ...prev, minAuthenticScore: Number(e.target.value) }))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Minimum Market Impact Score: {filters.minMarketImpactScore}
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={filters.minMarketImpactScore}
              onChange={(e) => setFilters(prev => ({ ...prev, minMarketImpactScore: Number(e.target.value) }))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        </div>
      )}
    </div>
  );
}

function FilterSection({
  title,
  options,
  selected,
  onToggle
}: {
  title: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <div>
      <h4 className="text-sm font-medium text-gray-700 mb-3">{title}</h4>
      <div className="flex flex-wrap gap-2">
        {options.map(option => (
          <button
            key={option}
            onClick={() => onToggle(option)}
            className={`
              px-3 py-1.5 text-sm rounded-lg border transition-colors
              ${selected.includes(option)
                ? 'bg-primary-600 text-white border-primary-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-primary-400'
              }
            `}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
