import Papa from 'papaparse';
import type { Transaction } from '../types/finance';
import { categorizeExpense, categorizeIncome } from './categorize';

export interface ParsedCsv {
  headers: string[];
  rows: Record<string, string>[];
}

export function parseCsvFile(file: File): Promise<ParsedCsv> {
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        resolve({ headers: results.meta.fields ?? [], rows: results.data });
      },
      error: (err: Error) => reject(err),
    });
  });
}

export interface ColumnMapping {
  date: string;
  description: string;
  amount: string;
  account?: string;
}

function normalizeAmount(raw: string): number {
  const cleaned = raw.replace(/[$,]/g, '').replace(/\((.*)\)/, '-$1').trim();
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
}

function normalizeDate(raw: string): string {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return raw;
  return d.toISOString().slice(0, 10);
}

export function buildTransactions(parsed: ParsedCsv, mapping: ColumnMapping): Transaction[] {
  return parsed.rows
    .map((row, i) => {
      const rawAmount = row[mapping.amount] ?? '0';
      const amount = normalizeAmount(rawAmount);
      const description = row[mapping.description] ?? '';
      const date = normalizeDate(row[mapping.date] ?? '');
      const type: Transaction['type'] = amount < 0 ? 'expense' : 'income';
      const category =
        type === 'expense' ? categorizeExpense(description) : categorizeIncome(description);
      return {
        id: `csv-${date}-${i}-${Math.round(Math.abs(amount) * 100)}`,
        date,
        description,
        amount: Math.abs(amount),
        type,
        category,
        account: mapping.account ? row[mapping.account] : undefined,
        source: 'csv_import' as const,
      };
    })
    .filter((t) => t.date && t.amount > 0);
}

export function guessMapping(headers: string[]): Partial<ColumnMapping> {
  const find = (candidates: string[]) =>
    headers.find((h) => candidates.some((c) => h.toLowerCase().includes(c)));
  return {
    date: find(['date']),
    description: find(['description', 'name', 'merchant', 'payee']),
    amount: find(['amount']),
    account: find(['account']),
  } as Partial<ColumnMapping>;
}
