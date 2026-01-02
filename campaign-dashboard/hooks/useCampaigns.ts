'use client';

import { useState, useEffect, useCallback } from 'react';
import { Campaign, CampaignFormData, SortConfig, SortField } from '@/lib/types';
import {
  generateId,
  loadFromStorage,
  saveToStorage,
  sortCampaigns,
  sampleCampaigns,
} from '@/lib/utils';

const INITIALIZED_KEY = 'campaign-dashboard-initialized';

export function useCampaigns() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: 'startDate',
    direction: 'desc',
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = loadFromStorage();
    const initialized = localStorage.getItem(INITIALIZED_KEY);
    
    if (stored.length > 0) {
      setCampaigns(stored);
    } else if (!initialized) {
      setCampaigns(sampleCampaigns);
      saveToStorage(sampleCampaigns);
      localStorage.setItem(INITIALIZED_KEY, 'true');
    }
    
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      saveToStorage(campaigns);
    }
  }, [campaigns, isLoading]);

  const addCampaign = useCallback((formData: CampaignFormData) => {
    const newCampaign: Campaign = {
      ...formData,
      id: generateId(),
    };
    setCampaigns((prev) => [...prev, newCampaign]);
  }, []);

  const deleteCampaign = useCallback((id: string) => {
    setCampaigns((prev) => prev.filter((campaign) => campaign.id !== id));
  }, []);

  const updateSort = useCallback((field: SortField) => {
    setSortConfig((prev) => ({
      field,
      direction: prev.field === field && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  }, []);

  const sortedCampaigns = sortCampaigns(campaigns, sortConfig);

  return {
    campaigns: sortedCampaigns,
    sortConfig,
    isLoading,
    addCampaign,
    deleteCampaign,
    updateSort,
  };
}

