'use client';

import { useState } from 'react';
import { Mail, Settings, Download } from 'lucide-react';
import { NewsletterConfig } from '@/types';

interface NewsletterConfigProps {
  onSave: (config: NewsletterConfig) => void;
}

const AVAILABLE_COLUMNS = [
  { id: 'title', label: 'Title' },
  { id: 'description', label: 'Description' },
  { id: 'source', label: 'Source' },
  { id: 'publishedDate', label: 'Published Date' },
  { id: 'category', label: 'Category' },
  { id: 'subCategory', label: 'Sub-Category' },
  { id: 'company', label: 'Company' },
  { id: 'keywords', label: 'Keywords' },
  { id: 'authenticScore', label: 'Authentic Score' },
  { id: 'marketImpactScore', label: 'Market Impact Score' },
  { id: 'sentiment', label: 'Sentiment' },
  { id: 'searchMethod', label: 'Search Method' },
];

export default function NewsletterConfigComponent({ onSave }: NewsletterConfigProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [config, setConfig] = useState<NewsletterConfig>({
    selectedColumns: AVAILABLE_COLUMNS.map(col => col.id),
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

  const [recipientInput, setRecipientInput] = useState('');

  const toggleColumn = (columnId: string) => {
    setConfig(prev => ({
      ...prev,
      selectedColumns: prev.selectedColumns.includes(columnId)
        ? prev.selectedColumns.filter(id => id !== columnId)
        : [...prev.selectedColumns, columnId]
    }));
  };

  const addRecipient = () => {
    if (recipientInput && recipientInput.includes('@')) {
      setConfig(prev => ({
        ...prev,
        recipients: [...prev.recipients, recipientInput]
      }));
      setRecipientInput('');
    }
  };

  const removeRecipient = (email: string) => {
    setConfig(prev => ({
      ...prev,
      recipients: prev.recipients.filter(r => r !== email)
    }));
  };

  const handleSave = () => {
    onSave(config);
    setIsOpen(false);
  };

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
      >
        <Mail className="w-5 h-5" />
        Newsletter Settings
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Settings className="w-6 h-6 text-primary-600" />
                <h2 className="text-2xl font-bold text-gray-900">Newsletter Configuration</h2>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Column Selection */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Columns to Include</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {AVAILABLE_COLUMNS.map(column => (
                    <label
                      key={column.id}
                      className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                    >
                      <input
                        type="checkbox"
                        checked={config.selectedColumns.includes(column.id)}
                        onChange={() => toggleColumn(column.id)}
                        className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                      />
                      <span className="text-sm font-medium text-gray-700">{column.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Recipients */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Email Recipients</h3>
                <div className="flex gap-2 mb-3">
                  <input
                    type="email"
                    value={recipientInput}
                    onChange={(e) => setRecipientInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addRecipient()}
                    placeholder="Enter email address"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                  <button
                    onClick={addRecipient}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {config.recipients.map(email => (
                    <span
                      key={email}
                      className="inline-flex items-center gap-2 px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
                    >
                      {email}
                      <button
                        onClick={() => removeRecipient(email)}
                        className="text-primary-600 hover:text-primary-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Frequency */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Delivery Frequency</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['daily', 'weekly', 'monthly', 'custom'].map(freq => (
                    <label
                      key={freq}
                      className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                    >
                      <input
                        type="radio"
                        name="frequency"
                        value={freq}
                        checked={config.frequency === freq}
                        onChange={(e) => setConfig(prev => ({ ...prev, frequency: e.target.value as any }))}
                        className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-sm font-medium text-gray-700 capitalize">{freq}</span>
                    </label>
                  ))}
                </div>

                {config.frequency === 'custom' && (
                  <div className="mt-3">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Custom Interval (hours)
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={config.customInterval || 24}
                      onChange={(e) => setConfig(prev => ({ ...prev, customInterval: Number(e.target.value) }))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                )}
              </div>

              {/* Include Charts */}
              <div>
                <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="checkbox"
                    checked={config.includeCharts}
                    onChange={(e) => setConfig(prev => ({ ...prev, includeCharts: e.target.checked }))}
                    className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                  />
                  <div>
                    <span className="text-sm font-medium text-gray-900">Include Charts and Analytics</span>
                    <p className="text-xs text-gray-500 mt-1">
                      Add visual representations of trends, scores, and distributions
                    </p>
                  </div>
                </label>
              </div>
            </div>

            <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex justify-end gap-3">
              <button
                onClick={() => setIsOpen(false)}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Save Configuration
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
