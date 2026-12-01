import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import * as DocumentPicker from 'expo-document-picker';
import type {Donnees} from '../models/types';
async function partager(nom:string,contenu:string,mime:string){
 const uri=FileSystem.cacheDirectory+nom;
 await FileSystem.writeAsStringAsync(uri,contenu,{encoding:FileSystem.EncodingType.UTF8});
 if(!await Sharing.isAvailableAsync())throw new Error('Partage indisponible.');
 await Sharing.shareAsync(uri,{mimeType:mime,dialogTitle:'Enregistrer ou partager'});
}
export function sauvegarder(d:Donnees){return partager('smartbudget-sauvegarde.json',JSON.stringify(d,null,2),'application/json');}
export function exporterCSV(d:Donnees){
 const champ=(v:string|number)=>'"'+String(v).replace(/"/g,'""')+'"';
 const lignes=d.transactions.map(t=>[t.title,t.amount/100,t.type,d.categories.find(c=>c.id===t.category_id)?.name||'',t.date,t.payment_method,t.description,d.devise].map(champ).join(';'));
 return partager('smartbudget-transactions.csv','\uFEFFLibellé;Montant;Type;Catégorie;Date;Paiement;Description;Devise\n'+lignes.join('\n'),'text/csv');
}
export async function choisirSauvegarde():Promise<Donnees|null>{
 const r=await DocumentPicker.getDocumentAsync({type:['application/json','text/plain','application/octet-stream'],copyToCacheDirectory:true});
 if(r.canceled)return null;
 const texte=await FileSystem.readAsStringAsync(r.assets[0].uri);return JSON.parse(texte);
}
