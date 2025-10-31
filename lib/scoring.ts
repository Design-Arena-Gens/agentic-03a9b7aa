export function calculateAuthenticScore(
  title: string,
  description: string,
  source: string,
  url: string
): number {
  let score = 50; // Base score

  // Source credibility
  const trustedDomains = [
    'fda.gov', 'ema.europa.eu', 'nature.com', 'science.org',
    'reuters.com', 'bloomberg.com', 'fiercepharma.com',
    'biopharmadive.com', 'pharmexec.com', 'ncbi.nlm.nih.gov'
  ];

  const sourceLower = source.toLowerCase();
  const urlLower = url.toLowerCase();

  if (trustedDomains.some(domain => urlLower.includes(domain) || sourceLower.includes(domain))) {
    score += 25;
  } else if (urlLower.includes('.gov') || urlLower.includes('.edu')) {
    score += 20;
  }

  // Content quality indicators
  const qualityIndicators = [
    'clinical trial', 'fda approval', 'ema approval', 'phase iii',
    'peer-reviewed', 'published', 'study', 'research', 'data'
  ];

  const contentLower = `${title} ${description}`.toLowerCase();
  const indicatorMatches = qualityIndicators.filter(indicator =>
    contentLower.includes(indicator)
  ).length;

  score += Math.min(indicatorMatches * 3, 15);

  // Length and detail (longer articles tend to be more substantive)
  if (description.length > 500) score += 5;
  if (description.length > 1000) score += 5;

  // Spam indicators (negative scoring)
  const spamIndicators = ['click here', 'buy now', 'limited time', 'act now'];
  const spamMatches = spamIndicators.filter(spam =>
    contentLower.includes(spam)
  ).length;

  score -= spamMatches * 10;

  return Math.max(0, Math.min(100, score));
}

export function calculateMarketImpactScore(
  title: string,
  description: string,
  company: string,
  keywords: string[]
): number {
  let score = 30; // Base score

  const content = `${title} ${description}`.toLowerCase();

  // High-impact events
  const highImpactTerms = [
    'fda approval', 'ema approval', 'market entry', 'launch',
    'breakthrough', 'first biosimilar', 'patent expiry',
    'blockbuster', 'acquisition', 'merger', 'partnership'
  ];

  const highImpactMatches = highImpactTerms.filter(term =>
    content.includes(term)
  ).length;

  score += highImpactMatches * 10;

  // Medium-impact events
  const mediumImpactTerms = [
    'phase iii', 'clinical trial', 'regulatory submission',
    'market share', 'pricing', 'reimbursement', 'competition'
  ];

  const mediumImpactMatches = mediumImpactTerms.filter(term =>
    content.includes(term)
  ).length;

  score += mediumImpactMatches * 5;

  // Negative impact indicators
  const negativeTerms = [
    'recall', 'warning', 'lawsuit', 'investigation',
    'failure', 'rejected', 'delayed', 'suspended'
  ];

  const negativeMatches = negativeTerms.filter(term =>
    content.includes(term)
  ).length;

  score += negativeMatches * 8; // Still high impact, just negative

  // Company size indicator (major players = higher impact)
  const majorCompanies = [
    'pfizer', 'novartis', 'amgen', 'sandoz', 'teva',
    'mylan', 'biocon', 'samsung bioepis', 'celltrion'
  ];

  if (majorCompanies.some(major =>
    company.toLowerCase().includes(major) || content.includes(major)
  )) {
    score += 15;
  }

  // Keyword relevance
  const keywordMatches = keywords.filter(keyword =>
    content.includes(keyword.toLowerCase())
  ).length;

  score += Math.min(keywordMatches * 2, 10);

  return Math.max(0, Math.min(100, score));
}

export function analyzeSentiment(
  title: string,
  description: string
): 'positive' | 'negative' | 'neutral' {
  const content = `${title} ${description}`.toLowerCase();

  const positiveTerms = [
    'approval', 'success', 'breakthrough', 'launch', 'innovative',
    'effective', 'growth', 'partnership', 'expansion', 'achievement',
    'milestone', 'advance', 'improved', 'positive'
  ];

  const negativeTerms = [
    'recall', 'failure', 'rejected', 'warning', 'lawsuit',
    'delayed', 'suspended', 'investigation', 'concern', 'risk',
    'decline', 'loss', 'negative', 'challenged'
  ];

  const positiveScore = positiveTerms.filter(term => content.includes(term)).length;
  const negativeScore = negativeTerms.filter(term => content.includes(term)).length;

  if (positiveScore > negativeScore + 1) return 'positive';
  if (negativeScore > positiveScore + 1) return 'negative';
  return 'neutral';
}
