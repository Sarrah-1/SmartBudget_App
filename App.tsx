import React,{useEffect,useState} from 'react';
import {View,ActivityIndicator,Text} from 'react-native';
import {PaperProvider,MD3LightTheme,MD3DarkTheme} from 'react-native-paper';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar} from 'expo-status-bar';
import {initialiser,base} from './src/database/database';
import {preference} from './src/repositories/repository';
import {BudgetProvider,useBudget} from './src/hooks/BudgetContext';
import AppNavigation from './src/navigation/AppNavigation';
import WelcomeScreen from './src/screens/WelcomeScreen';

function Interface(){
 const {data}=useBudget();
 const [bienvenue,setBienvenue]=useState(()=>!base().getFirstSync("SELECT value FROM settings WHERE key='bienvenue'"));
 const theme=data.sombre?MD3DarkTheme:MD3LightTheme;
 const colors={...theme.colors,primary:data.sombre?'#6CDB9E':'#006B40',onPrimary:data.sombre?'#06341F':'#FFFFFF',background:data.sombre?'#10191A':'#F6F8F7',surface:data.sombre?'#1B2728':'#FFFFFF',surfaceVariant:data.sombre?'#263637':'#EDF1EF',outline:data.sombre?'#617672':'#DDE5E0'};
 return <PaperProvider theme={{...theme,roundness:3,colors}}><StatusBar style={data.sombre?'light':'dark'}/>{bienvenue?<WelcomeScreen commencer={()=>{preference('bienvenue','1');setBienvenue(false);}}/>:<AppNavigation/>}</PaperProvider>;
}
export default function App(){
 const [pret,setPret]=useState(false),[erreur,setErreur]=useState('');
 useEffect(()=>{try{initialiser();setPret(true);}catch(e){setErreur(String(e));}},[]);
 if(!pret)return <View style={{flex:1,justifyContent:'center',alignItems:'center',padding:24}}>{erreur?<Text>Erreur SQLite : {erreur}</Text>:<ActivityIndicator/>}</View>;
 return <SafeAreaProvider><BudgetProvider><Interface/></BudgetProvider></SafeAreaProvider>;
}
