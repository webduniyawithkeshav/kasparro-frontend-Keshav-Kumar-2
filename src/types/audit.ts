export interface AuditIssue {
  id?: string;
  description: string;
  severity?: 'low' | 'medium' | 'high';
}

export interface AuditRecommendation {
  id?: string;
  text: string;
  effort?: 'low' | 'medium' | 'high';
}

export interface AuditModule {
  id: string;
  name: string;
  score: number;
  insights: string[];
  issues: AuditIssue[];
  recommendations: AuditRecommendation[];
}

export interface AuditReport {
  brandId: string;
  lastRun: string; // ISO date
  modules: AuditModule[];
}
