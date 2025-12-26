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
    <div className="min-h-screen bg-gray-50/50 dark:bg-gray-950 p-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Header & Brand Selector */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Dashboard</h1>
            <p className="text-sm text-gray-500 mt-1 max-w-xl">
              This snapshot reflects how your brand appears in AI-generated search responses.
            </p>
          </div>

          <div className="relative">
            <label htmlFor="brand-selector" className="sr-only">Select Brand</label>
            <select
              id="brand-selector"
              value={selectedBrandId}
              onChange={(e) => setSelectedBrandId(e.target.value)}
              className="appearance-none w-full sm:w-64 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 py-2.5 px-4 pr-10 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer font-medium"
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
        </header>

        {/* Snapshot Metrics Grid */}
        <section aria-label="Snapshot Metrics">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
        <div className="flex justify-center pt-8">
          <Link
            href="/app/audit"
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:text-lg md:px-10 transition-colors shadow-sm"
          >
            View Full Audit
          </Link>
        </div>

        {/* Helper/Contextual Footer (Optional subtle hint) */}
        <p className="text-center text-xs text-gray-400 mt-4">
          Metrics are aggregated across ChatGPT, Gemini, and Perplexity simulations.
        </p>
      </div>
    </div>
  );
}
