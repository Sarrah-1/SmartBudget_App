import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import type { Donnees } from '../models/types';
import { consommation } from '../utils/calculs';
Notifications.setNotificationHandler({handleNotification:async()=>({shouldShowBanner:true,shouldShowList:true,shouldPlaySound:false,shouldSetBadge:false})});
export async function verifierBudgets(avant:Donnees,apres:Donnees){
 for(const b of apres.budgets){
  const ancien=avant.budgets.find(x=>x.id===b.id);
  const p0=ancien?consommation(ancien,avant.transactions)/ancien.amount:0;
  const p1=consommation(b,apres.transactions)/b.amount;
  const seuil=p1>=1&&p0<1?100:p1>=.8&&p0<.8?80:0;
  if(!seuil) continue;
  if(Platform.OS==='android') await Notifications.setNotificationChannelAsync('budget',{name:'Budgets',importance:Notifications.AndroidImportance.DEFAULT});
  let permission=await Notifications.getPermissionsAsync();
  if(!permission.granted) permission=await Notifications.requestPermissionsAsync();
  if(permission.granted) await Notifications.scheduleNotificationAsync({content:{title:'Alerte SmartBudget',body:`Budget ${apres.categories.find(c=>c.id===b.category_id)?.name||'global'} : seuil de ${seuil}% atteint.`},trigger:Platform.OS==='android'?{channelId:'budget'}:null});
 }
}
