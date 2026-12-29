export const DAILY_CALENDAR: Record<string, readonly number[]> = {
  megasena: [2,4,6], quina: [1,2,3,4,5,6], lotofacil: [1,2,3,4,5,6],
  lotomania: [1,3,5], timemania: [2,4,6], duplasena: [1,3,5],
  diadesorte: [1,2,3,4,5,6], supersete: [1,3,5], maismilionaria: [3,6],
};
export function brtParts(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now);
  const get = (t: string) => parts.find(p => p.type === t)?.value ?? '';
  const day = `${get('year')}-${get('month')}-${get('day')}`;
  return {day, time:`${get('hour')}:${get('minute')}`, weekday:new Date(`${day}T12:00:00Z`).getUTCDay()};
}
export function officialApi(value: string, lottery: string): boolean {
  try { const u = new URL(value); return u.protocol==='https:' && u.hostname==='servicebus2.caixa.gov.br' && !u.port && !u.username && !u.password && !u.search && !u.hash && u.pathname===`/portaldeloterias/api/${lottery}`; } catch {return false;}
}
export function normalizeDate(value: unknown): string {
  const s=String(value??''); const m=s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/); return m ? `${m[3]}-${m[2]}-${m[1]}` : /^\d{4}-\d{2}-\d{2}(T.*)?$/.test(s) ? s.slice(0,10) : '';
}
export function matchesDraw(bet: {concurso?: number; data_sorteio_alvo?: string}, draw: {concurso: number; data: string}) {
  return Number(bet.concurso)===draw.concurso && bet.data_sorteio_alvo===draw.data;
}
export function prizeNumber(value: unknown): number | null {
  if(value===undefined || value===null || value==='') return null;
  const s=String(value).replace(/R\$|\s/g,''); const n=Number(s.includes(',')?s.replace(/\./g,'').replace(',','.'):s);
  return Number.isFinite(n)&&n>=0?n:null;
}
// Próximo sorteio informado junto do último resultado coletado (CAIXA ou espelho).
export function nextDraw(raw: unknown): {concurso: number; data: string} | null {
  const r = (raw ?? {}) as Record<string, unknown>;
  const data = normalizeDate(r.dataProximoConcurso);
  const last = Number(r.numero ?? r.concurso);
  const n = Number(r.numeroConcursoProximo ?? r.proximoConcurso ?? (Number.isInteger(last) ? last + 1 : NaN));
  return data && Number.isInteger(n) && n > 0 ? {concurso: n, data} : null;
}
