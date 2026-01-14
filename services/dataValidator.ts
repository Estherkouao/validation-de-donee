
import { DataRow, ValidationRule, ValidationError, DataQualitySummary, FieldStat } from "../types";

export const validateData = (data: DataRow[], rules: ValidationRule[]): { errors: ValidationError[], summary: DataQualitySummary } => {
  const errors: ValidationError[] = [];
  const fieldStats: Record<string, FieldStat> = {};
  
  // Initialize stats
  const headers = Object.keys(data[0] || {});
  headers.forEach(h => {
    fieldStats[h] = { missing: 0, distinct: 0, typeMatch: 0 };
  });

  const distinctValues: Record<string, Set<any>> = {};
  headers.forEach(h => distinctValues[h] = new Set());

  data.forEach((row, index) => {
    rules.forEach(rule => {
      const value = row[rule.field];
      const isEmpty = value === undefined || value === null || value === "";

      // Track missing
      if (isEmpty) fieldStats[rule.field].missing++;
      
      // Track distinct
      if (!isEmpty) distinctValues[rule.field].add(value);

      // 1. Required check
      if (rule.required && isEmpty) {
        errors.push({
          row: index + 1,
          field: rule.field,
          message: "Champ requis manquant",
          severity: 'error',
          value: value
        });
      }

      if (!isEmpty) {
        let isTypeMatch = true;
        // 2. Type check
        switch (rule.type) {
          case 'number':
            if (isNaN(Number(value))) {
              isTypeMatch = false;
              errors.push({ row: index + 1, field: rule.field, message: "Devrait être un nombre", severity: 'error', value });
            } else {
              const num = Number(value);
              if (rule.min !== undefined && num < rule.min) {
                errors.push({ row: index + 1, field: rule.field, message: `Valeur trop petite (min: ${rule.min})`, severity: 'warning', value });
              }
              if (rule.max !== undefined && num > rule.max) {
                errors.push({ row: index + 1, field: rule.field, message: `Valeur trop grande (max: ${rule.max})`, severity: 'warning', value });
              }
            }
            break;
          case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(String(value))) {
              isTypeMatch = false;
              errors.push({ row: index + 1, field: rule.field, message: "Format d'email invalide", severity: 'error', value });
            }
            break;
          case 'date':
            if (isNaN(Date.parse(String(value)))) {
              isTypeMatch = false;
              errors.push({ row: index + 1, field: rule.field, message: "Format de date invalide", severity: 'error', value });
            }
            break;
        }

        if (isTypeMatch) fieldStats[rule.field].typeMatch++;

        // 3. Pattern check
        if (rule.pattern) {
          try {
            const re = new RegExp(rule.pattern);
            if (!re.test(String(value))) {
              errors.push({ row: index + 1, field: rule.field, message: "Ne respecte pas le format attendu", severity: 'warning', value });
            }
          } catch(e) {}
        }
      }
    });
  });

  headers.forEach(h => {
    fieldStats[h].distinct = distinctValues[h].size;
  });

  const totalRows = data.length;
  const errorCount = errors.filter(e => e.severity === 'error').length;
  const warningCount = errors.filter(e => e.severity === 'warning').length;
  const validRowsCount = data.length - new Set(errors.filter(e => e.severity === 'error').map(e => e.row)).size;

  const summary: DataQualitySummary = {
    totalRows,
    errorCount,
    warningCount,
    validRows: validRowsCount,
    completeness: Math.round(((totalRows * headers.length - Object.values(fieldStats).reduce((acc, curr) => acc + curr.missing, 0)) / (totalRows * headers.length)) * 100),
    fieldStats
  };

  return { errors, summary };
};
