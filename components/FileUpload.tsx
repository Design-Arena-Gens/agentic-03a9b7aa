'use client';

import { useState } from 'react';
import { Upload, Download, FileSpreadsheet, AlertCircle, CheckCircle } from 'lucide-react';
import { parseXLSXConfig, downloadTemplateXLSX } from '@/lib/xlsxParser';
import { UploadedConfig } from '@/types';

interface FileUploadProps {
  onConfigLoaded: (config: UploadedConfig) => void;
}

export default function FileUpload({ onConfigLoaded }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      await processFile(files[0]);
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      await processFile(files[0]);
    }
  };

  const processFile = async (selectedFile: File) => {
    setError(null);
    setSuccess(false);

    // Validate file type
    if (!selectedFile.name.match(/\.(xlsx|xls)$/i)) {
      setError('Please upload an Excel file (.xlsx or .xls)');
      return;
    }

    setFile(selectedFile);
    setIsProcessing(true);

    try {
      const config = await parseXLSXConfig(selectedFile);

      // Validate that we have at least some data
      if (config.keywords.length === 0 && config.companies.length === 0) {
        setError('The uploaded file does not contain any keywords or companies');
        setIsProcessing(false);
        return;
      }

      setSuccess(true);
      onConfigLoaded(config);
      setIsProcessing(false);
    } catch (err) {
      setError((err as Error).message);
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Upload Configuration</h3>
        <button
          onClick={downloadTemplateXLSX}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
        >
          <Download className="w-4 h-4" />
          Download Template
        </button>
      </div>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-lg p-8 text-center transition-all
          ${isDragging
            ? 'border-primary-500 bg-primary-50'
            : 'border-gray-300 bg-white hover:border-gray-400'
          }
        `}
      >
        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileSelect}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />

        <div className="flex flex-col items-center gap-3">
          {isProcessing ? (
            <>
              <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
              <p className="text-sm text-gray-600">Processing file...</p>
            </>
          ) : file && success ? (
            <>
              <CheckCircle className="w-12 h-12 text-green-500" />
              <div>
                <p className="text-sm font-medium text-gray-900">{file.name}</p>
                <p className="text-xs text-green-600 mt-1">Successfully loaded</p>
              </div>
            </>
          ) : (
            <>
              <FileSpreadsheet className="w-12 h-12 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Drop your Excel file here or click to browse
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Supports .xlsx and .xls files
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {error && (
        <div className="flex items-start gap-2 p-4 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-900">Upload Error</p>
            <p className="text-sm text-red-700 mt-1">{error}</p>
          </div>
        </div>
      )}

      {success && file && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-800">
            Configuration loaded successfully. You can now fetch news based on the uploaded settings.
          </p>
        </div>
      )}
    </div>
  );
}
