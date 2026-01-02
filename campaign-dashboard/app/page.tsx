'use client';

import { useState } from 'react';
import { useCampaigns } from '@/hooks/useCampaigns';
import Header from '@/components/Header';
import MetricsCards from '@/components/MetricsCards';
import PerformanceChart from '@/components/PerformanceChart';
import CampaignTable from '@/components/CampaignTable';
import AddCampaignModal from '@/components/AddCampaignModal';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { campaigns, sortConfig, isLoading, addCampaign, deleteCampaign, updateSort } = useCampaigns();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400">Loading campaigns...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Header onAddClick={() => setIsModalOpen(true)} />
        
        <MetricsCards campaigns={campaigns} />
        
        <PerformanceChart campaigns={campaigns} />
        
        <CampaignTable
          campaigns={campaigns}
          sortConfig={sortConfig}
          onSort={updateSort}
          onDelete={deleteCampaign}
          onAddClick={() => setIsModalOpen(true)}
        />
      </div>

      {/* Modal */}
      <AddCampaignModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={addCampaign}
      />
    </main>
  );
}
