export interface Campaign {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  clicks: number;
  cost: number;
  revenue: number;
}

export interface CampaignFormData {
  name: string;
  startDate: string;
  endDate: string;
  clicks: number;
  cost: number;
  revenue: number;
}

export type SortField = 'name' | 'startDate' | 'endDate' | 'profit' | 'clicks' | 'cost' | 'revenue';
export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

export interface CampaignMetrics {
  totalCampaigns: number;
  totalRevenue: number;
  totalCost: number;
  totalProfit: number;
  totalClicks: number;
}

export interface DailyPerformance {
  date: string;
  clicks: number;
  cost: number;
  revenue: number;
  profit: number;
}

export type ChartMetric = 'clicks' | 'revenue' | 'profit' | 'cost';
