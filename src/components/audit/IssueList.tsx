import React from 'react';
import type { AuditIssue } from '../../types/audit';

type IssueListProps = {
    issues: AuditIssue[];
};

const severityColorMap = {
    high: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-800',
    low: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800',
};

export default function IssueList({ issues }: IssueListProps) {
    if (!issues || issues.length === 0) {
        return (
            <div className="space-y-3">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 uppercase tracking-wider">
                    Issues (0)
                </h3>
                <div className="flex flex-col items-center justify-center py-8 px-4 text-center bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-100 dark:border-gray-800">
                    <svg className="w-10 h-10 text-green-500 mb-2 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">No Issues Detected</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">This module passed all checks.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 uppercase tracking-wider">
                Issues ({issues.length})
            </h3>
            <div className="space-y-2">
                {issues.map((issue, idx) => {
                    const sev = issue.severity || 'low';
                    return (
                        <div
                            key={issue.id || idx}
                            className="flex items-start justify-between p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="text-sm text-gray-700 dark:text-gray-300">{issue.description}</div>
                            <span
                                className={`ml-3 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${severityColorMap[sev]}`}
                            >
                                {sev}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
