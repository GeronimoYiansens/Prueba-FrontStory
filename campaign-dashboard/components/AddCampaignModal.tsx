'use client';

import { useState, useEffect, FormEvent } from 'react';
import { CampaignFormData } from '@/lib/types';

interface AddCampaignModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (data: CampaignFormData) => void;
}

const initialFormData: CampaignFormData = {
  name: '',
  startDate: '',
  endDate: '',
  clicks: 0,
  cost: 0,
  revenue: 0,
};

export default function AddCampaignModal({ isOpen, onClose, onAdd }: AddCampaignModalProps) {
  const [formData, setFormData] = useState<CampaignFormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof CampaignFormData, string>>>({});

  useEffect(() => {
    if (isOpen) {
      setFormData(initialFormData);
      setErrors({});
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof CampaignFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Campaign name is required';
    }
    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }
    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    }
    if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
      newErrors.endDate = 'End date must be after start date';
    }
    if (formData.clicks < 0) {
      newErrors.clicks = 'Clicks cannot be negative';
    }
    if (formData.cost < 0) {
      newErrors.cost = 'Cost cannot be negative';
    }
    if (formData.revenue < 0) {
      newErrors.revenue = 'Revenue cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onAdd(formData);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl shadow-black/50 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700">
          <h2 className="text-xl font-bold text-white">Add New Campaign</h2>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              Campaign Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={`w-full px-4 py-2.5 bg-slate-900/50 border rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all ${
                errors.name ? 'border-rose-500' : 'border-slate-600'
              }`}
              placeholder="e.g., Summer Sale 2024"
            />
            {errors.name && (
              <p className="mt-1.5 text-sm text-rose-400">{errors.name}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Start Date
              </label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className={`w-full px-4 py-2.5 bg-slate-900/50 border rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all ${
                  errors.startDate ? 'border-rose-500' : 'border-slate-600'
                }`}
              />
              {errors.startDate && (
                <p className="mt-1.5 text-sm text-rose-400">{errors.startDate}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                End Date
              </label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className={`w-full px-4 py-2.5 bg-slate-900/50 border rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all ${
                  errors.endDate ? 'border-rose-500' : 'border-slate-600'
                }`}
              />
              {errors.endDate && (
                <p className="mt-1.5 text-sm text-rose-400">{errors.endDate}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Clicks
              </label>
              <input
                type="number"
                min="0"
                value={formData.clicks || ''}
                onChange={(e) => setFormData({ ...formData, clicks: parseInt(e.target.value) || 0 })}
                className={`w-full px-4 py-2.5 bg-slate-900/50 border rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all font-mono ${
                  errors.clicks ? 'border-rose-500' : 'border-slate-600'
                }`}
                placeholder="0"
              />
              {errors.clicks && (
                <p className="mt-1.5 text-sm text-rose-400">{errors.clicks}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Cost ($)
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.cost || ''}
                onChange={(e) => setFormData({ ...formData, cost: parseFloat(e.target.value) || 0 })}
                className={`w-full px-4 py-2.5 bg-slate-900/50 border rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all font-mono ${
                  errors.cost ? 'border-rose-500' : 'border-slate-600'
                }`}
                placeholder="0"
              />
              {errors.cost && (
                <p className="mt-1.5 text-sm text-rose-400">{errors.cost}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Revenue ($)
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.revenue || ''}
                onChange={(e) => setFormData({ ...formData, revenue: parseFloat(e.target.value) || 0 })}
                className={`w-full px-4 py-2.5 bg-slate-900/50 border rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all font-mono ${
                  errors.revenue ? 'border-rose-500' : 'border-slate-600'
                }`}
                placeholder="0"
              />
              {errors.revenue && (
                <p className="mt-1.5 text-sm text-rose-400">{errors.revenue}</p>
              )}
            </div>
          </div>

          <div className="p-4 bg-slate-900/50 border border-slate-600 rounded-xl">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Estimated Profit</span>
              <span
                className={`text-lg font-bold font-mono ${
                  formData.revenue - formData.cost >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {formData.revenue - formData.cost >= 0 ? '+' : ''}
                ${(formData.revenue - formData.cost).toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white font-semibold rounded-xl shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/40"
            >
              Add Campaign
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

