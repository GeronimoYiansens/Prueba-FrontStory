import { Campaign, CampaignMetrics, SortConfig } from './types';

export function generateId(): string {
  return crypto.randomUUID();
}

export function calculateProfit(revenue: number, cost: number): number {
  return revenue - cost;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toLocaleString();
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function calculateMetrics(campaigns: Campaign[]): CampaignMetrics {
  return campaigns.reduce(
    (acc, campaign) => ({
      totalCampaigns: acc.totalCampaigns + 1,
      totalRevenue: acc.totalRevenue + campaign.revenue,
      totalCost: acc.totalCost + campaign.cost,
      totalProfit: acc.totalProfit + calculateProfit(campaign.revenue, campaign.cost),
      totalClicks: acc.totalClicks + campaign.clicks,
    }),
    {
      totalCampaigns: 0,
      totalRevenue: 0,
      totalCost: 0,
      totalProfit: 0,
      totalClicks: 0,
    }
  );
}

export function sortCampaigns(campaigns: Campaign[], sortConfig: SortConfig): Campaign[] {
  return [...campaigns].sort((a, b) => {
    let aValue: string | number;
    let bValue: string | number;

    if (sortConfig.field === 'profit') {
      aValue = calculateProfit(a.revenue, a.cost);
      bValue = calculateProfit(b.revenue, b.cost);
    } else if (sortConfig.field === 'name') {
      aValue = a.name.toLowerCase();
      bValue = b.name.toLowerCase();
    } else if (sortConfig.field === 'startDate' || sortConfig.field === 'endDate') {
      aValue = new Date(a[sortConfig.field]).getTime();
      bValue = new Date(b[sortConfig.field]).getTime();
    } else {
      aValue = a[sortConfig.field];
      bValue = b[sortConfig.field];
    }

    if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });
}

const STORAGE_KEY = 'campaign-dashboard-data';

export function loadFromStorage(): Campaign[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
  }
  return [];
}

export function saveToStorage(campaigns: Campaign[]): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(campaigns));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
}

export const sampleCampaigns: Campaign[] = [
  {
    id: '1',
    name: 'Summer Sale 2024',
    startDate: '2024-06-01',
    endDate: '2024-06-30',
    clicks: 15420,
    cost: 3500,
    revenue: 12800,
  },
  {
    id: '2',
    name: 'Black Friday Promo',
    startDate: '2024-11-20',
    endDate: '2024-11-30',
    clicks: 48200,
    cost: 8900,
    revenue: 34500,
  },
  {
    id: '3',
    name: 'Spring Collection Launch',
    startDate: '2024-03-15',
    endDate: '2024-04-15',
    clicks: 8750,
    cost: 2200,
    revenue: 6100,
  },
  {
    id: '4',
    name: 'Holiday Season Push',
    startDate: '2024-12-01',
    endDate: '2024-12-25',
    clicks: 62300,
    cost: 15000,
    revenue: 52000,
  },
  {
    id: '5',
    name: 'New Year Clearance',
    startDate: '2025-01-01',
    endDate: '2025-01-15',
    clicks: 21000,
    cost: 4500,
    revenue: 8200,
  },
];

