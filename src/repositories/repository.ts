import { base } from '../database/database';
import type { Budget, Categorie, Donnees, Transaction, TransactionForm } from '../models/types';
import { dateValide } from '../utils/calculs';
export function lire(): Donnees {
 const b=base();
 const settings=b.getAllSync<{key:string;value:string}>('SELECT * FROM settings');
 return {categories:b.getAllSync<Categorie>('SELECT * FROM categories ORDER BY name'),transactions:b.getAllSync<Transaction>('SELECT * FROM transactions ORDER BY date DESC,id DESC'),budgets:b.getAllSync<Budget>('SELECT * FROM budgets ORDER BY year DESC,month DESC'),devise:settings.find(s=>s.key==='devise')?.value || 'MAD',sombre:settings.find(s=>s.key==='sombre')?.value==='1'};
}
export function enregistrerTransaction(t: TransactionForm,id?:number) {
 if (!t.title.trim() || !dateValide(t.date) || !Number.isSafeInteger(t.amount) || t.amount<=0) throw new Error('Vérifie le libellé, la date et le montant.');
 const v=[t.title.trim(),t.amount,t.type,t.category_id,t.date,t.payment_method,t.description];
 if (id) base().runSync('UPDATE transactions SET title=?,amount=?,type=?,category_id=?,date=?,payment_method=?,description=? WHERE id=?',...v,id);
 else base().runSync('INSERT INTO transactions(title,amount,type,category_id,date,payment_method,description,created_at) VALUES (?,?,?,?,?,?,?,?)',...v,new Date().toISOString());
}
export function supprimerTransaction(id:number){base().runSync('DELETE FROM transactions WHERE id=?',id);}
export function enregistrerCategorie(c: Omit<Categorie,'id'>,id?:number){
 if (!c.name.trim() || !/^#[0-9a-f]{6}$/i.test(c.color) || !c.icon.trim()) throw new Error('Nom, couleur (#RRGGBB) et icône requis.');
 if(id) base().runSync('UPDATE categories SET name=?,type=?,color=?,icon=? WHERE id=?',c.name.trim(),c.type,c.color,c.icon,id);
 else base().runSync('INSERT INTO categories(name,type,color,icon) VALUES (?,?,?,?)',c.name.trim(),c.type,c.color,c.icon);
}
export function supprimerCategorie(id:number){
 const b=base();
 if(b.getFirstSync('SELECT id FROM transactions WHERE category_id=? UNION SELECT id FROM budgets WHERE category_id=?',id,id)) throw new Error('Catégorie utilisée. Réaffecte les transactions et les budgets avant de la supprimer.');
 b.runSync('DELETE FROM categories WHERE id=?',id);
}
export function enregistrerBudget(b: Omit<Budget,'id'>,id?:number){
 if(!Number.isInteger(b.month)||b.month<1||b.month>12||!Number.isInteger(b.year)||b.year<1900||b.year>9999||!Number.isSafeInteger(b.amount)||b.amount<=0) throw new Error('Montant, mois ou année invalide.');
 if(id) base().runSync('UPDATE budgets SET category_id=?,amount=?,month=?,year=? WHERE id=?',b.category_id,b.amount,b.month,b.year,id);
 else base().runSync('INSERT INTO budgets(category_id,amount,month,year) VALUES (?,?,?,?)',b.category_id,b.amount,b.month,b.year);
}
export function supprimerBudget(id:number){base().runSync('DELETE FROM budgets WHERE id=?',id);}
export function preference(cle:string,valeur:string){base().runSync('INSERT OR REPLACE INTO settings(key,value) VALUES (?,?)',cle,valeur);}
// Restauration atomique : si une ligne est invalide, SQLite annule tout.
export function restaurer(d:Donnees){
 if(!Array.isArray(d.categories)||!Array.isArray(d.transactions)||!Array.isArray(d.budgets)||!['MAD','EUR','USD'].includes(d.devise)||typeof d.sombre!=='boolean') throw new Error('Sauvegarde invalide.');
 const b=base();
 b.withTransactionSync(()=>{
  b.execSync('DELETE FROM transactions; DELETE FROM budgets; DELETE FROM categories;');
  for(const c of d.categories) { if(!/^#[0-9a-f]{6}$/i.test(c.color)||!c.icon.trim()) throw new Error('Catégorie invalide'); b.runSync('INSERT INTO categories(id,name,type,color,icon) VALUES (?,?,?,?,?)',c.id,c.name,c.type,c.color,c.icon); }
  for(const t of d.transactions) { if(!dateValide(t.date)) throw new Error('Date invalide'); b.runSync('INSERT INTO transactions(id,title,amount,type,category_id,date,payment_method,description,created_at) VALUES (?,?,?,?,?,?,?,?,?)',t.id,t.title,t.amount,t.type,t.category_id,t.date,t.payment_method,t.description,t.created_at); }
  for(const x of d.budgets) b.runSync('INSERT INTO budgets(id,category_id,amount,month,year) VALUES (?,?,?,?,?)',x.id,x.category_id,x.amount,x.month,x.year);
  preference('devise',d.devise); preference('sombre',d.sombre?'1':'0');
 });
}
