"use client";
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import useAuditStore from '../../../store/useAuditStore';
import brands from '../../../data/brands.json';
import SnapshotCard from '../../../components/dashboard/SnapshotCard';

export default function DashboardPage() {
  const { report } = useAuditStore();
  const [selectedBrandId, setSelectedBrandId] = useState<string>(brands[0]?.id || '');

  const metrics = useMemo(() => {
    if (!report || !report.modules) return null;

    const visibilityModule = report.modules.find(m => m.id === 'ai_visibility');
    const trustModule = report.modules.find(m => m.id === 'trust_eeat');
    const keywordModule = report.modules.find(m => m.id === 'keyword_coverage');

    return {
      visibilityScore: visibilityModule?.score || 0,
      trustScore: trustModule?.score || 'N/A',
      keywordScore: keywordModule?.score || 'N/A',
      lastRun: report.lastRun
    };
  }, [report]);

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-gray-950 p-6 md:p-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header & Brand Selector */}
        <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Dashboard Overview</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xl leading-relaxed">
              Real-time snapshot of your brand's standing in AI-generated search responses.
            </p>
          </div>

          <div className="relative min-w-[240px]">
            <label htmlFor="brand-selector" className="sr-only">Select Brand</label>
            <div className="relative">
              <select
                id="brand-selector"
                value={selectedBrandId}
                onChange={(e) => setSelectedBrandId(e.target.value)}
                className="appearance-none w-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 py-2.5 pl-4 pr-10 rounded-lg shadow-sm hover:border-gray-300 dark:hover:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors cursor-pointer text-sm font-medium"
              >
                {brands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>
        </header>

        {/* Snapshot Metrics Grid */}
        <section aria-label="Snapshot Metrics">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <SnapshotCard
              label="AI Visibility Score"
              value={`${metrics?.visibilityScore || 0}%`}
              trend={metrics && metrics.visibilityScore >= 70 ? "Healthy" : "Needs Work"}
              trendUp={!!(metrics && metrics.visibilityScore >= 70)}
            />
            <SnapshotCard
              label="Trust / EEAT Score"
              value={`${metrics?.trustScore || 0}%`}
              trend="Based on KG"
              trendUp={true}
            />
            <SnapshotCard
              label="Non-Branded Coverage"
              value={`${metrics?.keywordScore || 0}%`}
              trend="Low Visibility"
              trendUp={false}
            />
            <SnapshotCard
              label="Last Audit Timestamp"
              value={metrics?.lastRun ? new Date(metrics.lastRun).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}
            />
          </div>
        </section>

        {/* Primary Action */}
        <div className="flex justify-start border-t border-gray-100 dark:border-gray-800 pt-8">
          <Link
            href="/app/audit"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors group"
          >
            View Full Audit Details
            <svg className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
