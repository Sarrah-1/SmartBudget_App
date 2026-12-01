import React,{createContext,useContext,useState} from 'react';
import { Alert } from 'react-native';
import type { Donnees } from '../models/types';
import { lire } from '../repositories/repository';
import { verifierBudgets } from '../services/notifications';
const Context=createContext<{data:Donnees;agir:(action:()=>void,alertes?:boolean)=>boolean}|null>(null);
export function BudgetProvider({children}:{children:React.ReactNode}){
 const [data,setData]=useState(lire);
 function agir(action:()=>void,alertes=true){
  try{const avant=lire();action();const apres=lire();setData(apres);if(alertes) verifierBudgets(avant,apres).catch(()=>{});return true;}
  catch(e){Alert.alert('Erreur',e instanceof Error?e.message:String(e));return false;}
 }
 return <Context.Provider value={{data,agir}}>{children}</Context.Provider>;
}
export function useBudget(){const c=useContext(Context);if(!c) throw new Error('Contexte manquant');return c;}
