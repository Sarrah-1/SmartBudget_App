import type { Transaction, Budget } from '../models/types';
export function dateLocale(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
export function centimes(texte: string) {
  const s = texte.trim().replace(',', '.');
  if (!/^\d+(\.\d{1,2})?$/.test(s)) throw new Error('Montant invalide (2 décimales maximum).');
  const n = Math.round(Number(s)*100);
  if (!Number.isSafeInteger(n) || n <= 0) throw new Error('Le montant doit être positif.');
  return n;
}
export function dateValide(s: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(s+'T12:00:00');
  return !isNaN(d.getTime()) && dateLocale(d) === s;
}
export function montant(n: number, devise = 'MAD') { return (n/100).toFixed(2).replace('.', ',') + ' ' + (devise === 'MAD' ? 'DH' : devise); }
export function totaux(liste: Transaction[]) {
  let revenus = 0, depenses = 0;
  for (const t of liste) { if (t.type === 'INCOME') revenus += t.amount; else depenses += t.amount; }
  return {revenus, depenses, solde: revenus-depenses, taux: revenus>0 ? (revenus-depenses)/revenus*100 : null};
}
export function consommation(b: Budget, liste: Transaction[]) {
  const mois = `${b.year}-${String(b.month).padStart(2,'0')}`;
  return liste.filter(t=>t.type==='EXPENSE' && t.date.startsWith(mois) && (b.category_id===null || t.category_id===b.category_id)).reduce((s,t)=>s+t.amount,0);
}
export function periode(p: string, maintenant = new Date()) {
  const fin = new Date(maintenant.getFullYear(),maintenant.getMonth(),maintenant.getDate(),12);
  const debut = new Date(fin);
  if (p==='Semaine') { debut.setDate(debut.getDate()-(debut.getDay()+6)%7); fin.setTime(debut.getTime()); fin.setDate(fin.getDate()+6); }
  if (p==='Mois') { debut.setDate(1); fin.setMonth(fin.getMonth()+1,0); }
  if (p==='Année') { debut.setMonth(0,1); fin.setMonth(11,31); }
  return {debut:dateLocale(debut), fin:dateLocale(fin), jours:Math.round((Date.UTC(fin.getFullYear(),fin.getMonth(),fin.getDate())-Date.UTC(debut.getFullYear(),debut.getMonth(),debut.getDate()))/86400000)+1};
}
