
export interface DataRow {
  [key: string]: any;
}

export interface ValidationRule {
  field: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'email';
  required: boolean;
  min?: number;
  max?: number;
  pattern?: string;
  description: string;
}

export interface ValidationError {
  row: number;
  field: string;
  message: string;
  severity: 'error' | 'warning';
  value: any;
}

export interface DataQualitySummary {
  totalRows: number;
  errorCount: number;
  warningCount: number;
  validRows: number;
  completeness: number; // percentage
  fieldStats: Record<string, FieldStat>;
}

export interface FieldStat {
  missing: number;
  distinct: number;
  typeMatch: number;
}

export interface AIAnalysisResult {
  suggestedRules: ValidationRule[];
  dataQualityScore: number;
  observations: string[];
  cleaningSuggestions: string[];
}
