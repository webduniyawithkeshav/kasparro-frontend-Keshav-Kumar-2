"use client";
import React from 'react';
import type { AuditModule } from '../../types/audit';
import useAuditStore from '../../store/useAuditStore';
import ScoreCard from './ScoreCard';
import InsightList from './InsightList';
import IssueList from './IssueList';
import { Skeleton } from '../ui/Skeleton';

export default function ModuleDetails({ module }: { module?: AuditModule }) {
  const selected = useAuditStore(s => s.selectedModule());
  const m = module ?? selected;

  if (!m) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-4 w-20" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-40 w-full" />
          <Skeleton className="h-40 w-full hidden md:block" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-8">
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-48 w-full" />
          </div>
          <div className="space-y-8">
            <Skeleton className="h-96 w-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* Header Section */}
      <header className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{m.name}</h2>
      </header>

      {/* KPI / Score Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ScoreCard
          title="Module Health"
          value={m.score}
          description="Overall performance score based on recent audits."
        />
        {/* Quick Actions (Toned down) */}
        <div className="hidden md:block p-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
          <div className="text-gray-900 dark:text-gray-100 text-sm font-medium uppercase tracking-wider">Quick Actions</div>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Review the recommendations below to improve your score. Optimizing this module can impact your overall audit rating.
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        <div className="space-y-8">
          {/* Insights */}
          <InsightList insights={m.insights} className="" />

          {/* Recommendations (Inline for now as not required to be a separate component by strictly listed requirements, but good for completeness) */}
          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 uppercase tracking-wider">
              Recommendations
            </h3>
            <div className="bg-emerald-50/50 dark:bg-emerald-900/10 rounded-xl p-1">
              <div className="space-y-1">
                {m.recommendations && m.recommendations.map((rec, idx) => (
                  <div key={idx} className="flex gap-3 items-start p-3 bg-white dark:bg-gray-800 rounded-lg border border-emerald-100/50 dark:border-emerald-800/30 shadow-sm hover:border-emerald-200 dark:hover:border-emerald-700 transition-colors">
                    <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                      {idx + 1}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-200">{'text' in rec ? rec.text : String(rec)}</p>
                      {'effort' in rec && (
                        <span className="inline-block mt-1 text-xs text-emerald-600 dark:text-emerald-400 font-medium px-1.5 py-0.5 bg-emerald-50 dark:bg-emerald-900/30 rounded">
                          Effort: {rec.effort}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
                {(!m.recommendations || m.recommendations.length === 0) && (
                  <div className="flex flex-col items-center justify-center py-6 px-4 text-center border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-lg">
                    <svg className="w-8 h-8 text-gray-300 dark:text-gray-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">All good! No recommendations.</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-8">
          {/* Issues */}
          <IssueList issues={m.issues} />
        </div>
      </div>
    </div>
  );
}
