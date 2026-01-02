'use client';

import { Campaign, SortConfig, SortField } from '@/lib/types';
import CampaignRow from './CampaignRow';
import EmptyState from './EmptyState';

interface CampaignTableProps {
  campaigns: Campaign[];
  sortConfig: SortConfig;
  onSort: (field: SortField) => void;
  onDelete: (id: string) => void;
  onAddClick: () => void;
}

interface SortableHeaderProps {
  label: string;
  field: SortField;
  currentSort: SortConfig;
  onSort: (field: SortField) => void;
}

function SortableHeader({ label, field, currentSort, onSort }: SortableHeaderProps) {
  const isActive = currentSort.field === field;

  return (
    <th
      className="px-4 py-3 text-left cursor-pointer group select-none"
      onClick={() => onSort(field)}
    >
      <div className="flex items-center gap-1.5">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider group-hover:text-slate-200 transition-colors">
          {label}
        </span>
        <span
          className={`transition-all duration-200 ${
            isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
          }`}
        >
          {isActive && currentSort.direction === 'asc' ? (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5 text-cyan-400">
              <path fillRule="evenodd" d="M8 14a.75.75 0 0 1-.75-.75V4.56L4.03 7.78a.75.75 0 0 1-1.06-1.06l4.5-4.5a.75.75 0 0 1 1.06 0l4.5 4.5a.75.75 0 0 1-1.06 1.06L8.75 4.56v8.69A.75.75 0 0 1 8 14Z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-3.5 h-3.5 text-cyan-400">
              <path fillRule="evenodd" d="M8 2a.75.75 0 0 1 .75.75v8.69l3.22-3.22a.75.75 0 1 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.22 3.22V2.75A.75.75 0 0 1 8 2Z" clipRule="evenodd" />
            </svg>
          )}
        </span>
      </div>
    </th>
  );
}

export default function CampaignTable({
  campaigns,
  sortConfig,
  onSort,
  onDelete,
  onAddClick,
}: CampaignTableProps) {
  if (campaigns.length === 0) {
    return (
      <div className="rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 overflow-hidden">
        <EmptyState onAddClick={onAddClick} />
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-900/50 border-b border-slate-700/50">
            <tr>
              <SortableHeader label="Name" field="name" currentSort={sortConfig} onSort={onSort} />
              <SortableHeader label="Start Date" field="startDate" currentSort={sortConfig} onSort={onSort} />
              <SortableHeader label="End Date" field="endDate" currentSort={sortConfig} onSort={onSort} />
              <SortableHeader label="Clicks" field="clicks" currentSort={sortConfig} onSort={onSort} />
              <SortableHeader label="Cost" field="cost" currentSort={sortConfig} onSort={onSort} />
              <SortableHeader label="Revenue" field="revenue" currentSort={sortConfig} onSort={onSort} />
              <SortableHeader label="Profit" field="profit" currentSort={sortConfig} onSort={onSort} />
              <th className="px-4 py-3 w-16"></th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((campaign) => (
              <CampaignRow
                key={campaign.id}
                campaign={campaign}
                onDelete={onDelete}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

