import test from 'node:test';
import assert from 'node:assert/strict';
import {centimes,totaux,consommation,dateValide,periode} from '../src/utils/calculs.ts';
const liste=[{type:'INCOME',amount:100000,date:'2026-12-01',category_id:1},{type:'EXPENSE',amount:35000,date:'2026-12-02',category_id:2},{type:'EXPENSE',amount:1000,date:'2026-11-30',category_id:2}];
test('Conversion et validation du montant',()=>{assert.equal(centimes('12,35'),1235);for(const x of ['0','-2','abc','1.234',''])assert.throws(()=>centimes(x));});
test('Calcul du solde et taux',()=>{assert.deepEqual(totaux(liste),{revenus:100000,depenses:36000,solde:64000,taux:64});assert.equal(totaux([]).taux,null);});
test('Budget mensuel global et par catégorie',()=>{assert.equal(consommation({year:2026,month:12,category_id:null},liste),35000);assert.equal(consommation({year:2026,month:12,category_id:1},liste),0);});
test('Dates valides et périodes',()=>{assert.equal(dateValide('2026-02-30'),false);assert.equal(dateValide('2024-02-29'),true);assert.equal(periode('Mois',new Date(2026,1,5)).jours,28);});
test('Semaine à cheval sur deux mois',()=>{assert.deepEqual(periode('Semaine',new Date(2026,11,1)),{debut:'2026-11-30',fin:'2026-12-06',jours:7});});
