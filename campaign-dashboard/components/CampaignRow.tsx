'use client';

import { useState } from 'react';
import { Campaign } from '@/lib/types';
import { calculateProfit, formatCurrency, formatDate, formatNumber } from '@/lib/utils';

interface CampaignRowProps {
  campaign: Campaign;
  onDelete: (id: string) => void;
}

export default function CampaignRow({ campaign, onDelete }: CampaignRowProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const profit = calculateProfit(campaign.revenue, campaign.cost);
  const isPositive = profit >= 0;

  const handleDelete = () => {
    if (showConfirm) {
      onDelete(campaign.id);
    } else {
      setShowConfirm(true);
      setTimeout(() => setShowConfirm(false), 3000);
    }
  };

  return (
    <tr className="group border-b border-slate-700/50 hover:bg-slate-800/30 transition-colors">
      <td className="px-4 py-4">
        <span className="font-medium text-white">{campaign.name}</span>
      </td>
      <td className="px-4 py-4 text-slate-300 font-mono text-sm">
        {formatDate(campaign.startDate)}
      </td>
      <td className="px-4 py-4 text-slate-300 font-mono text-sm">
        {formatDate(campaign.endDate)}
      </td>
      <td className="px-4 py-4 text-slate-300 font-mono text-sm">
        {formatNumber(campaign.clicks)}
      </td>
      <td className="px-4 py-4 text-slate-300 font-mono text-sm">
        {formatCurrency(campaign.cost)}
      </td>
      <td className="px-4 py-4 text-slate-300 font-mono text-sm">
        {formatCurrency(campaign.revenue)}
      </td>
      <td className="px-4 py-4">
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-mono text-sm font-medium ${
            isPositive
              ? 'bg-emerald-500/10 text-emerald-400'
              : 'bg-rose-500/10 text-rose-400'
          }`}
        >
          {isPositive ? '+' : ''}
          {formatCurrency(profit)}
        </span>
      </td>
      <td className="px-4 py-4">
        <button
          onClick={handleDelete}
          className={`p-2 rounded-lg transition-all duration-200 ${
            showConfirm
              ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/25'
              : 'text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 opacity-0 group-hover:opacity-100'
          }`}
          title={showConfirm ? 'Click again to confirm' : 'Delete campaign'}
        >
          {showConfirm ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.519.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z" clipRule="evenodd" />
            </svg>
          )}
        </button>
      </td>
    </tr>
  );
}

