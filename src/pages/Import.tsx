import { useRef, useState } from 'react';
import { useFinanceStore } from '../store/FinanceStore';
import { buildTransactions, guessMapping, parseCsvFile, type ColumnMapping, type ParsedCsv } from '../lib/csv';
import { Card, formatCurrency } from '../components/ui';
import type { NetWorthSnapshot } from '../types/finance';

export default function Import() {
  const { addTransactions, addNetWorthSnapshot, netWorthSnapshots, exportState, importState } =
    useFinanceStore();
  const [parsed, setParsed] = useState<ParsedCsv | null>(null);
  const [mapping, setMapping] = useState<Partial<ColumnMapping>>({});
  const [importedCount, setImportedCount] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const jsonInputRef = useRef<HTMLInputElement>(null);

  const latest = netWorthSnapshots[netWorthSnapshots.length - 1];
  const [nw, setNw] = useState<NetWorthSnapshot>({ ...latest, date: new Date().toISOString().slice(0, 10) });

  async function handleFile(file: File) {
    const result = await parseCsvFile(file);
    setParsed(result);
    setMapping(guessMapping(result.headers));
    setImportedCount(null);
  }

  function handleImport() {
    if (!parsed || !mapping.date || !mapping.description || !mapping.amount) return;
    const txs = buildTransactions(parsed, mapping as ColumnMapping);
    addTransactions(txs);
    setImportedCount(txs.length);
    setParsed(null);
  }

  function handleJsonImport(file: File) {
    const reader = new FileReader();
    reader.onload = () => importState(reader.result as string);
    reader.readAsText(file);
  }

  function handleExport() {
    const blob = new Blob([exportState()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finance-tracker-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold" style={{ color: 'var(--text)' }}>
          Import Data
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Upload your MPower transaction/cash-flow CSV export, or update your net worth snapshot manually.
        </p>
      </div>

      <Card>
        <h2 className="font-semibold mb-2" style={{ color: 'var(--text)' }}>
          Transaction CSV
        </h2>
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          className="text-sm"
        />
        {parsed && (
          <div className="mt-4 flex flex-col gap-3">
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              Found {parsed.rows.length} rows. Map the columns below (auto-detected where possible):
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(['date', 'description', 'amount', 'account'] as const).map((field) => (
                <label key={field} className="text-sm">
                  <div style={{ color: 'var(--text-muted)' }} className="capitalize">
                    {field}
                  </div>
                  <select
                    value={mapping[field] ?? ''}
                    onChange={(e) => setMapping((m) => ({ ...m, [field]: e.target.value }))}
                    className="mt-1 rounded-md border px-2 py-1 w-full"
                    style={{ borderColor: 'var(--border)', background: 'var(--surface-2)', color: 'var(--text)' }}
                  >
                    <option value="">—</option>
                    {parsed.headers.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
            <button
              onClick={handleImport}
              disabled={!mapping.date || !mapping.description || !mapping.amount}
              className="self-start rounded-md px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
              style={{ background: 'var(--accent)' }}
            >
              Import {parsed.rows.length} rows
            </button>
          </div>
        )}
        {importedCount !== null && (
          <p className="text-sm mt-3" style={{ color: 'var(--positive)' }}>
            Imported {importedCount} transactions. Categorization is keyword-based — review the Spending/
            Income pages and re-categorize anything that landed in the wrong bucket by editing the
            transaction in <code>localStorage</code> (a proper edit UI can be added if you want one).
          </p>
        )}
      </Card>

      <Card>
        <h2 className="font-semibold mb-3" style={{ color: 'var(--text)' }}>
          Manual net worth snapshot
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
          <label className="text-sm">
            <div style={{ color: 'var(--text-muted)' }}>Date</div>
            <input
              type="date"
              value={nw.date}
              onChange={(e) => setNw((s) => ({ ...s, date: e.target.value }))}
              className="mt-1 rounded-md border px-2 py-1 w-full"
              style={{ borderColor: 'var(--border)', background: 'var(--surface-2)', color: 'var(--text)' }}
            />
          </label>
          {(['cash', 'investments', 'otherAssets', 'creditCards', 'loans', 'mortgage', 'otherLiabilities'] as const).map(
            (field) => (
              <label key={field} className="text-sm">
                <div style={{ color: 'var(--text-muted)' }} className="capitalize">
                  {field.replace(/([A-Z])/g, ' $1')}
                </div>
                <input
                  type="number"
                  value={nw[field]}
                  onChange={(e) => setNw((s) => ({ ...s, [field]: Number(e.target.value) }))}
                  className="mt-1 rounded-md border px-2 py-1 w-full"
                  style={{ borderColor: 'var(--border)', background: 'var(--surface-2)', color: 'var(--text)' }}
                />
              </label>
            ),
          )}
        </div>
        <button
          onClick={() => addNetWorthSnapshot(nw)}
          className="rounded-md px-4 py-2 text-sm font-medium text-white"
          style={{ background: 'var(--accent)' }}
        >
          Save snapshot
        </button>
      </Card>

      <Card>
        <h2 className="font-semibold mb-2" style={{ color: 'var(--text)' }}>
          Backup / restore
        </h2>
        <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
          All data lives in your browser's local storage. Export a backup periodically so you don't lose
          history if you clear browser data.
        </p>
        <div className="flex gap-3">
          <button
            onClick={handleExport}
            className="rounded-md px-4 py-2 text-sm font-medium"
            style={{ background: 'var(--surface-2)', color: 'var(--text)' }}
          >
            Export backup (.json)
          </button>
          <button
            onClick={() => jsonInputRef.current?.click()}
            className="rounded-md px-4 py-2 text-sm font-medium"
            style={{ background: 'var(--surface-2)', color: 'var(--text)' }}
          >
            Restore from backup
          </button>
          <input
            ref={jsonInputRef}
            type="file"
            accept=".json"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleJsonImport(e.target.files[0])}
          />
        </div>
      </Card>

      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
        Current net worth on file: {formatCurrency(latest.cash + latest.investments + latest.otherAssets - latest.creditCards - latest.loans - latest.mortgage - latest.otherLiabilities)} as of {latest.date}.
      </p>
    </div>
  );
}
