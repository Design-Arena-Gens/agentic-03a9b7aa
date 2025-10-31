import * as XLSX from 'xlsx';
import { UploadedConfig } from '@/types';

export function parseXLSXConfig(file: File): Promise<UploadedConfig> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });

        // Expected sheet structure:
        // Sheet 1: Keywords (column A)
        // Sheet 2: Companies (column A), URLs (column B)
        // Sheet 3: Categories (column A)
        // Sheet 4: SearchInterval (cell A2)

        const config: UploadedConfig = {
          keywords: [],
          companies: [],
          companyUrls: {},
          categories: [],
          searchInterval: 24
        };

        // Parse Keywords
        if (workbook.SheetNames.includes('Keywords')) {
          const keywordSheet = workbook.Sheets['Keywords'];
          const keywordData = XLSX.utils.sheet_to_json(keywordSheet, { header: 1 }) as string[][];
          config.keywords = keywordData
            .slice(1) // Skip header
            .map(row => row[0])
            .filter(Boolean)
            .map(k => String(k).trim());
        }

        // Parse Companies and URLs
        if (workbook.SheetNames.includes('Companies')) {
          const companySheet = workbook.Sheets['Companies'];
          const companyData = XLSX.utils.sheet_to_json(companySheet, { header: 1 }) as string[][];

          for (let i = 1; i < companyData.length; i++) {
            const company = companyData[i][0];
            const url = companyData[i][1];

            if (company) {
              const companyName = String(company).trim();
              if (!config.companies.includes(companyName)) {
                config.companies.push(companyName);
              }

              if (url) {
                const urlString = String(url).trim();
                if (!config.companyUrls[companyName]) {
                  config.companyUrls[companyName] = [];
                }
                config.companyUrls[companyName].push(urlString);
              }
            }
          }
        }

        // Parse Categories
        if (workbook.SheetNames.includes('Categories')) {
          const categorySheet = workbook.Sheets['Categories'];
          const categoryData = XLSX.utils.sheet_to_json(categorySheet, { header: 1 }) as string[][];
          config.categories = categoryData
            .slice(1) // Skip header
            .map(row => row[0])
            .filter(Boolean)
            .map(c => String(c).trim());
        }

        // Parse Search Interval
        if (workbook.SheetNames.includes('Settings')) {
          const settingsSheet = workbook.Sheets['Settings'];
          const settingsData = XLSX.utils.sheet_to_json(settingsSheet, { header: 1 }) as any[][];
          if (settingsData.length > 1 && settingsData[1][0]) {
            config.searchInterval = Number(settingsData[1][0]) || 24;
          }
        }

        resolve(config);
      } catch (error) {
        reject(new Error('Failed to parse XLSX file: ' + (error as Error).message));
      }
    };

    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };

    reader.readAsBinaryString(file);
  });
}

export function generateTemplateXLSX(): XLSX.WorkBook {
  const workbook = XLSX.utils.book_new();

  // Keywords Sheet
  const keywordsData = [
    ['Keywords'],
    ['biosimilar'],
    ['adalimumab'],
    ['rituximab'],
    ['trastuzumab'],
    ['bevacizumab']
  ];
  const keywordsSheet = XLSX.utils.aoa_to_sheet(keywordsData);
  XLSX.utils.book_append_sheet(workbook, keywordsSheet, 'Keywords');

  // Companies Sheet
  const companiesData = [
    ['Company', 'URL'],
    ['Pfizer', 'https://www.pfizer.com/news'],
    ['Novartis', 'https://www.novartis.com/news'],
    ['Amgen', 'https://www.amgen.com/newsroom'],
    ['Sandoz', 'https://www.sandoz.com/news'],
    ['Biocon', 'https://www.biocon.com/news/']
  ];
  const companiesSheet = XLSX.utils.aoa_to_sheet(companiesData);
  XLSX.utils.book_append_sheet(workbook, companiesSheet, 'Companies');

  // Categories Sheet
  const categoriesData = [
    ['Categories'],
    ['Regulatory Affairs'],
    ['Clinical Development'],
    ['Market Access'],
    ['Manufacturing'],
    ['Commercial Strategy']
  ];
  const categoriesSheet = XLSX.utils.aoa_to_sheet(categoriesData);
  XLSX.utils.book_append_sheet(workbook, categoriesSheet, 'Categories');

  // Settings Sheet
  const settingsData = [
    ['Search Interval (hours)'],
    [24]
  ];
  const settingsSheet = XLSX.utils.aoa_to_sheet(settingsData);
  XLSX.utils.book_append_sheet(workbook, settingsSheet, 'Settings');

  return workbook;
}

export function downloadTemplateXLSX() {
  const workbook = generateTemplateXLSX();
  XLSX.writeFile(workbook, 'biosimilar-news-config-template.xlsx');
}
