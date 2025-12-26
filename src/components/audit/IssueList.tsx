import React from 'react';
import type { AuditIssue } from '../../types/audit';

type IssueListProps = {
    issues: AuditIssue[];
};

// Define order for sorting: Critical/High first -> Low last
const severityOrder: Record<string, number> = {
    'high': 3,
    'medium': 2,
    'low': 1
};

const severityStyles: Record<string, string> = {
    high: 'border-l-4 border-l-red-500 bg-red-50/50 dark:bg-red-900/10 dark:border-l-red-400',
    medium: 'border-l-4 border-l-amber-500 bg-amber-50/50 dark:bg-amber-900/10 dark:border-l-amber-400',
    low: 'border-l-4 border-l-blue-400 bg-white dark:bg-gray-800 dark:border-l-blue-300',
};

export default function IssueList({ issues }: IssueListProps) {
    if (!issues || issues.length === 0) {
        return (
            <div className="space-y-3">
                <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest">
                    Issues (0)
                </h3>
                <div className="flex flex-col items-center justify-center py-8 px-4 text-center bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-100 dark:border-gray-800 dashed">
                    <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-3">
                        <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">All Clear</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">No issues detected in this module.</p>
                </div>
            </div>
        );
    }

    // Sort issues by severity
    const sortedIssues = [...issues].sort((a, b) => {
        const sevA = a.severity ?? 'low';
        const sevB = b.severity ?? 'low';
        const scoreA = severityOrder[sevA] || 0;
        const scoreB = severityOrder[sevB] || 0;
        return scoreB - scoreA;
    });

    return (
        <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest">
                Identified Issues ({issues.length})
            </h3>
            <div className="space-y-2">
                {sortedIssues.map((issue, idx) => {
                    const sev = issue.severity || 'low';
                    return (
                        <div
                            key={issue.id || idx}
                            className={`flex flex-col p-4 rounded-r-lg border-y border-r border-gray-100 dark:border-gray-800 shadow-sm transition-all hover:bg-white dark:hover:bg-gray-800 hover:shadow-md ${severityStyles[sev]}`}
                        >
                            <div className="flex items-start justify-between">
                                <span className="text-sm text-gray-800 dark:text-gray-200 font-medium leading-relaxed">
                                    {issue.description}
                                </span>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 ml-3 shrink-0">
                                    {sev}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
