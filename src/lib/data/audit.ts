import data from '../../data/audit/content.json';
import type { AuditReport } from '../../types/audit';

/**
 * Mocks an API call to fetch the audit report.
 * In the future, this will be replaced with:
 * return fetch('/api/audit/${brandId}').then(res => res.json());
 */
export function getAuditReport(brandId: string): AuditReport {
    // Simulate API response shape
    // Note: Currently synchronous to maintain existing app behavior.
    // TODO: Convert to async/Promise when integrating real API.
    return data as AuditReport;
}

/**
 * Mocks an API call to get a specific module detail.
 * @param moduleId 
 */
export function getAuditModule(moduleId: string) {
    // API Readiness: This would efficiently fetch only the required module data
    const report = getAuditReport('current-brand');
    return report.modules.find(m => m.id === moduleId);
}
