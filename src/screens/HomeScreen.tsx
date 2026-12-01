import React from 'react';
import {View,useWindowDimensions} from 'react-native';
import {Text,useTheme} from 'react-native-paper';
import {LinearGradient} from 'expo-linear-gradient';
import {MaterialCommunityIcons} from '@expo/vector-icons';
import {BarChart} from 'react-native-gifted-charts';
import {Page,Bloc,Bulle,Vide,styles,rouge} from '../components/UI';
import {useBudget} from '../hooks/BudgetContext';
import {montant,totaux,dateLocale} from '../utils/calculs';
export default function HomeScreen(){
 const {data}=useBudget();const theme=useTheme();const {width}=useWindowDimensions();
 const mois=dateLocale().slice(0,7);const t=totaux(data.transactions.filter(x=>x.date.startsWith(mois)));const total=totaux(data.transactions);
 // Les six derniers mois sont calculés à partir des transactions SQLite.
 const noms=['Jan','Fév','Mar','Avr','Mai','Juin','Juil','Août','Sep','Oct','Nov','Déc'];
 const barres=[];const maintenant=new Date();
 for(let i=5;i>=0;i--){const d=new Date(maintenant.getFullYear(),maintenant.getMonth()-i,1);const m=dateLocale(d).slice(0,7);const r=totaux(data.transactions.filter(x=>x.date.startsWith(m)));barres.push({value:r.revenus/100,label:noms[d.getMonth()],frontColor:'#00A565',spacing:3},{value:r.depenses/100,frontColor:'#F06667',spacing:12});}
 return <Page><View><Text variant="headlineSmall" style={{fontWeight:'800'}}>Bonjour ! 👋</Text><Text variant="bodyMedium">Voici le résumé de vos finances ce mois.</Text></View>
 <LinearGradient colors={['#008A50','#004B30']} start={{x:0,y:0}} end={{x:1,y:1}} style={{padding:21,borderRadius:19}}><View style={styles.row}><View style={{flex:1,gap:5}}><Text style={{color:'#E2F7EA'}}>Solde disponible</Text><Text variant="headlineMedium" style={{color:'white',fontWeight:'800'}}>{montant(total.solde,data.devise)}</Text></View><MaterialCommunityIcons name="wallet-outline" color="white" size={40}/></View></LinearGradient>
 <View style={{flexDirection:'row',gap:10}}>{[{nom:'Revenus',val:t.revenus,c:theme.dark?'#76E6A8':'#006B40',bg:theme.dark?'#15382B':'#E8F6ED',icon:'arrow-up-circle-outline' as const},{nom:'Dépenses',val:t.depenses,c:theme.dark?'#FF8585':rouge,bg:theme.dark?'#3B2429':'#FCEEEE',icon:'arrow-down-circle-outline' as const}].map(a=><View key={a.nom} style={{flex:1,backgroundColor:a.bg,padding:13,borderRadius:15,gap:6}}><MaterialCommunityIcons name={a.icon} size={23} color={a.c}/><Text style={{color:a.c}}>{a.nom}</Text><Text variant="titleLarge" adjustsFontSizeToFit numberOfLines={1} style={{color:a.c,fontWeight:'800'}}>{montant(a.val,data.devise)}</Text></View>)}</View>
 <Bloc titre="Évolution mensuelle"><View style={{flexDirection:'row',gap:14}}><Text style={{color:theme.colors.primary}}>● Revenus</Text><Text style={{color:rouge}}>● Dépenses</Text></View>{barres.some(b=>b.value>0)?<BarChart data={barres} width={Math.max(160,width-100)} height={150} barWidth={Math.max(7,Math.floor((width-180)/12))} initialSpacing={5} yAxisLabelWidth={36} noOfSections={3} roundedTop hideRules={false} rulesColor={theme.colors.outline} yAxisTextStyle={{color:theme.colors.onSurface,fontSize:9}} xAxisLabelTextStyle={{color:theme.colors.onSurface,fontSize:10}}/>:<Vide texte="Ajoutez des transactions pour afficher le graphique."/>}</Bloc>
 <Bloc><View style={styles.row}><Text>Taux d’épargne du mois</Text><Text style={{fontWeight:'700',color:theme.colors.primary}}>{t.taux===null?'—':t.taux.toFixed(1)+' %'}</Text></View><View style={styles.row}><Text>Solde du mois</Text><Text style={{fontWeight:'700'}}>{montant(t.solde,data.devise)}</Text></View></Bloc>
 <Bloc titre="Dernières transactions">{!data.transactions.length&&<Vide texte="Aucune transaction pour le moment."/>}{data.transactions.slice(0,5).map(x=>{const c=data.categories.find(c=>c.id===x.category_id);return <View key={x.id} style={styles.row}><Bulle emoji={c?.icon||'💳'} couleur={c?.color}/><View style={{flex:1}}><Text style={{fontWeight:'700'}}>{x.title}</Text><Text variant="bodySmall">{c?.name} • {x.date}</Text></View><Text style={{fontWeight:'700',color:x.type==='INCOME'?theme.colors.primary:rouge}}>{x.type==='INCOME'?'+':'−'} {montant(x.amount,data.devise)}</Text></View>;})}</Bloc></Page>;
}
