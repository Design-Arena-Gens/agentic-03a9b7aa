'use client';

import { NewsItem } from '@/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { TrendingUp, FileText, Building2, Tag } from 'lucide-react';

interface DashboardProps {
  news: NewsItem[];
}

const COLORS = ['#0ea5e9', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#6366f1'];

export default function Dashboard({ news }: DashboardProps) {
  // Category distribution
  const categoryData = news.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const categoryChartData = Object.entries(categoryData).map(([name, value]) => ({
    name,
    value
  }));

  // Company distribution
  const companyData = news.reduce((acc, item) => {
    acc[item.company] = (acc[item.company] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topCompanies = Object.entries(companyData)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name, value]) => ({ name, value }));

  // Sentiment distribution
  const sentimentData = news.reduce((acc, item) => {
    acc[item.sentiment] = (acc[item.sentiment] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const sentimentChartData = Object.entries(sentimentData).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value
  }));

  // Average scores by category
  const scoresByCategory = news.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = { total: 0, count: 0, authScore: 0, impactScore: 0 };
    }
    acc[item.category].authScore += item.authenticScore;
    acc[item.category].impactScore += item.marketImpactScore;
    acc[item.category].count++;
    return acc;
  }, {} as Record<string, { total: number; count: number; authScore: number; impactScore: number }>);

  const avgScoresData = Object.entries(scoresByCategory).map(([category, data]) => ({
    category,
    'Authentic Score': Math.round(data.authScore / data.count),
    'Market Impact': Math.round(data.impactScore / data.count)
  }));

  // Search method distribution
  const searchMethodData = news.reduce((acc, item) => {
    acc[item.searchMethod] = (acc[item.searchMethod] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const searchMethodChartData = Object.entries(searchMethodData).map(([name, value]) => ({
    name: name.replace('-', ' ').toUpperCase(),
    value
  }));

  const avgAuthenticScore = Math.round(news.reduce((sum, item) => sum + item.authenticScore, 0) / news.length);
  const avgMarketImpact = Math.round(news.reduce((sum, item) => sum + item.marketImpactScore, 0) / news.length);

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          icon={<FileText className="w-6 h-6" />}
          title="Total Articles"
          value={news.length}
          color="bg-blue-500"
        />
        <StatCard
          icon={<Tag className="w-6 h-6" />}
          title="Categories"
          value={Object.keys(categoryData).length}
          color="bg-purple-500"
        />
        <StatCard
          icon={<Building2 className="w-6 h-6" />}
          title="Companies"
          value={Object.keys(companyData).length}
          color="bg-pink-500"
        />
        <StatCard
          icon={<TrendingUp className="w-6 h-6" />}
          title="Avg Impact Score"
          value={avgMarketImpact}
          color="bg-green-500"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <ChartCard title="News by Category">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Top Companies */}
        <ChartCard title="Top Companies">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topCompanies}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#0ea5e9" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Sentiment Distribution */}
        <ChartCard title="Sentiment Analysis">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={sentimentChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {sentimentChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Average Scores by Category */}
        <ChartCard title="Scores by Category">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={avgScoresData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Authentic Score" fill="#0ea5e9" />
              <Bar dataKey="Market Impact" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Search Method Distribution */}
        <ChartCard title="News Sources">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={searchMethodChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, color }: { icon: React.ReactNode; title: string; value: number; color: string }) {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
        </div>
        <div className={`${color} p-3 rounded-lg text-white`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      {children}
    </div>
  );
}
