import React from 'react';
import {Alert,View} from 'react-native';
import {Text,Button,Switch,List,useTheme} from 'react-native-paper';
import type {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import type {Onglets} from '../navigation/AppNavigation';
import {Page,Bloc,Choix,styles} from '../components/UI';
import {useBudget} from '../hooks/BudgetContext';
import {preference,restaurer} from '../repositories/repository';
import {sauvegarder,exporterCSV,choisirSauvegarde} from '../services/fichiers';
export default function ParametresScreen({navigation}:BottomTabScreenProps<Onglets,'Paramètres'>){
 const {data,agir}=useBudget();const theme=useTheme();
 function erreur(e:unknown){Alert.alert('Erreur',e instanceof Error?e.message:String(e));}
 async function importer(){try{const d=await choisirSauvegarde();if(d)Alert.alert('Restaurer','Les données actuelles seront remplacées.',[{text:'Annuler'},{text:'Restaurer',onPress:()=>{if(agir(()=>restaurer(d),false))Alert.alert('Restauration terminée');}}]);}catch(e){erreur(e);}}
 return <Page><Bloc titre="Affichage"><List.Item title="Devise d’affichage" description="Sans conversion automatique" left={p=><List.Icon {...p} icon="cash-multiple"/>}/><Choix items={['MAD','EUR','USD'].map(x=>({label:x,value:x}))} value={data.devise} onChange={v=>agir(()=>preference('devise',v),false)}/><View style={styles.row}><List.Item style={{flex:1}} title="Thème sombre" left={p=><List.Icon {...p} icon="weather-night"/>}/><Switch value={data.sombre} onValueChange={v=>agir(()=>preference('sombre',v?'1':'0'),false)}/></View></Bloc>
 <Bloc><List.Item title="Catégories" description="Personnaliser les icônes et couleurs" left={p=><List.Icon {...p} icon="shape-outline"/>} right={p=><List.Icon {...p} icon="chevron-right"/>} onPress={()=>navigation.navigate('Catégories')}/></Bloc>
 <Bloc titre="Mes données"><List.Item title="Exporter les données" description="Format CSV" left={p=><List.Icon {...p} icon="download"/>} right={p=><List.Icon {...p} icon="chevron-right"/>} onPress={()=>exporterCSV(data).catch(erreur)}/><List.Item title="Sauvegarde" description="Créer un fichier JSON" left={p=><List.Icon {...p} icon="cloud-upload-outline"/>} right={p=><List.Icon {...p} icon="chevron-right"/>} onPress={()=>sauvegarder(data).catch(erreur)}/><List.Item title="Restauration" description="Importer une sauvegarde locale" left={p=><List.Icon {...p} icon="backup-restore"/>} right={p=><List.Icon {...p} icon="chevron-right"/>} onPress={importer}/></Bloc><Bloc titre="À propos"><Text style={{fontWeight:'800',color:theme.colors.primary}}>SmartBudget • version 2.0</Text><Text>Application de gestion des finances personnelles. Les données sont enregistrées localement avec SQLite.</Text></Bloc></Page>;
}
