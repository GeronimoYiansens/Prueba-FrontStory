'use client';

import { useState, useMemo } from 'react';
import { Campaign, DailyPerformance, ChartMetric } from '@/lib/types';
import { formatCurrency, formatNumber } from '@/lib/utils';

interface PerformanceChartProps {
  campaigns: Campaign[];
}

const metricConfig: Record<ChartMetric, { label: string; color: string; format: (n: number) => string }> = {
  clicks: { label: 'Clicks', color: '#f59e0b', format: formatNumber },
  revenue: { label: 'Revenue', color: '#10b981', format: formatCurrency },
  profit: { label: 'Profit', color: '#06b6d4', format: formatCurrency },
  cost: { label: 'Cost', color: '#f43f5e', format: formatCurrency },
};

function generateDailyData(campaigns: Campaign[]): DailyPerformance[] {
  const days = 14;
  const data: DailyPerformance[] = [];
  const today = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    const activeCampaigns = campaigns.filter((c) => {
      const start = new Date(c.startDate);
      const end = new Date(c.endDate);
      return date >= start && date <= end;
    });

    if (activeCampaigns.length > 0) {
      let dailyClicks = 0;
      let dailyCost = 0;
      let dailyRevenue = 0;

      activeCampaigns.forEach((campaign) => {
        const start = new Date(campaign.startDate);
        const end = new Date(campaign.endDate);
        const durationDays = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
        
        dailyClicks += Math.round(campaign.clicks / durationDays);
        dailyCost += Math.round(campaign.cost / durationDays);
        dailyRevenue += Math.round(campaign.revenue / durationDays);
      });

      data.push({
        date: dateStr,
        clicks: dailyClicks,
        cost: dailyCost,
        revenue: dailyRevenue,
        profit: dailyRevenue - dailyCost,
      });
    } else {
      data.push({
        date: dateStr,
        clicks: 0,
        cost: 0,
        revenue: 0,
        profit: 0,
      });
    }
  }

  return data;
}

function formatDateShort(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function PerformanceChart({ campaigns }: PerformanceChartProps) {
  const [selectedMetric, setSelectedMetric] = useState<ChartMetric>('revenue');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const dailyData = useMemo(() => generateDailyData(campaigns), [campaigns]);

  const config = metricConfig[selectedMetric];
  const values = dailyData.map((d) => d[selectedMetric]);
  const maxValue = Math.max(...values, 1);
  const minValue = Math.min(...values, 0);
  const range = maxValue - minValue || 1;

  const chartHeight = 200;
  const chartWidth = 100;

  const points = values.map((value, index) => {
    const x = (index / (values.length - 1)) * 100;
    const y = chartHeight - ((value - minValue) / range) * (chartHeight - 20);
    return { x, y, value };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L 100 ${chartHeight} L 0 ${chartHeight} Z`;

  return (
    <div className="rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-6 mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-lg font-semibold text-white">Daily Performance</h2>
          <p className="text-sm text-slate-400">Last 14 days activity</p>
        </div>

        <div className="flex gap-2 flex-wrap">
          {(Object.keys(metricConfig) as ChartMetric[]).map((metric) => (
            <button
              key={metric}
              onClick={() => setSelectedMetric(metric)}
              className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-all ${
                selectedMetric === metric
                  ? 'bg-slate-700 text-white'
                  : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
              }`}
            >
              {metricConfig[metric].label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-[200px] w-full">
        <div className="absolute left-0 top-0 bottom-0 w-16 flex flex-col justify-between text-xs text-slate-500 font-mono pr-2">
          <span className="text-right">{config.format(maxValue)}</span>
          <span className="text-right">{config.format((maxValue + minValue) / 2)}</span>
          <span className="text-right">{config.format(minValue)}</span>
        </div>

        <div className="absolute left-16 right-0 top-0 bottom-0">
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
            {[0, 1, 2].map((i) => (
              <div key={i} className="border-t border-slate-700/50 w-full" />
            ))}
          </div>

          <svg
            className="w-full h-full"
            viewBox={`0 0 100 ${chartHeight}`}
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id={`gradient-${selectedMetric}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={config.color} stopOpacity="0.3" />
                <stop offset="100%" stopColor={config.color} stopOpacity="0" />
              </linearGradient>
            </defs>

            <path
              d={areaPath}
              fill={`url(#gradient-${selectedMetric})`}
              className="transition-all duration-300"
            />

            <path
              d={linePath}
              fill="none"
              stroke={config.color}
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              className="transition-all duration-300"
            />

            {points.map((point, index) => (
              <circle
                key={index}
                cx={point.x}
                cy={point.y}
                r={hoveredIndex === index ? 4 : 2}
                fill={config.color}
                className="transition-all duration-150"
                style={{ cursor: 'pointer' }}
              />
            ))}
          </svg>

          <div className="absolute inset-0 flex">
            {dailyData.map((data, index) => (
              <div
                key={index}
                className="flex-1 relative"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {hoveredIndex === index && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-10">
                    <div className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 shadow-xl whitespace-nowrap">
                      <p className="text-xs text-slate-400 mb-1">{formatDateShort(data.date)}</p>
                      <p className="text-sm font-semibold" style={{ color: config.color }}>
                        {config.format(data[selectedMetric])}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-2 ml-16 text-xs text-slate-500 font-mono">
        <span>{formatDateShort(dailyData[0]?.date || '')}</span>
        <span>{formatDateShort(dailyData[Math.floor(dailyData.length / 2)]?.date || '')}</span>
        <span>{formatDateShort(dailyData[dailyData.length - 1]?.date || '')}</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-700/50">
        {(Object.keys(metricConfig) as ChartMetric[]).map((metric) => {
          const total = dailyData.reduce((sum, d) => sum + d[metric], 0);
          const avg = total / dailyData.length;
          return (
            <div key={metric} className="text-center">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                Avg {metricConfig[metric].label}
              </p>
              <p
                className="text-lg font-semibold font-mono"
                style={{ color: metricConfig[metric].color }}
              >
                {metricConfig[metric].format(Math.round(avg))}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

