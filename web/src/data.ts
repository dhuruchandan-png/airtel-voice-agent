import evalSet from '../../eval/eval_set.json';
import results from '../../eval/results.json';
export { evalSet, results };

const captured = import.meta.glob('../../eval/captured/*.json', { eager: true, import: 'default' }) as Record<string, Record<string, unknown>>;
export const response = (id: string) => captured[`../../eval/captured/${id}.json`];

export type Tool = { name: string; description: string; pre_call_message: string; value: { method: string; url: string } };
export const tools = Object.values(import.meta.glob('../../agent/tools/*.json', { eager: true, import: 'default' }) as Record<string, Tool>);

const csvFiles = import.meta.glob('../../data/*.csv', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>;
export function csv(name: string): Record<string, string>[] {
  const text = csvFiles[`../../data/${name}.csv`]?.trim();
  if (!text) return [];
  const [head, ...rows] = text.split('\n').map((l) => l.split(','));
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
}

export function median(values: number[]) {
  if (!values.length) return null;
  const s = [...values].sort((a, b) => a - b);
  const mid = s.length >> 1;
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}
