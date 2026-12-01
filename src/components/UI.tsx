import React from 'react';
import {ScrollView, View, StyleSheet, Alert} from 'react-native';
import {Text, Card, Chip, Button, TextInput, useTheme, IconButton} from 'react-native-paper';
import {MaterialCommunityIcons} from '@expo/vector-icons';

// Composants réutilisés pour garder le même design sur tous les écrans.
export const vert = '#006B40';
export const rouge = '#D83B41';
export function Page({children}:{children:React.ReactNode}) {
 const t=useTheme();
 return <ScrollView keyboardShouldPersistTaps="handled" style={{backgroundColor:t.colors.background}} contentContainerStyle={styles.page}>{children}</ScrollView>;
}
export function Bloc({titre,children}:{titre?:string;children:React.ReactNode}) {
 const t=useTheme();
 return <Card mode="elevated" elevation={1} style={[styles.card,{backgroundColor:t.colors.surface}]}><Card.Content style={{gap:12}}>{titre&&<Text variant="titleMedium" style={{fontWeight:'700'}}>{titre}</Text>}{children}</Card.Content></Card>;
}
export function Choix({items,value,onChange}:{items:{label:string;value:string}[];value:string;onChange:(v:string)=>void}) {
 const t=useTheme();
 return <View style={styles.wrap}>{items.map(i=><Chip key={i.value} compact showSelectedCheck={false} selected={i.value===value} style={{borderRadius:20,backgroundColor:i.value===value?t.colors.primary:t.colors.surfaceVariant}} textStyle={{color:i.value===value?t.colors.onPrimary:t.colors.onSurface,fontSize:12}} onPress={()=>onChange(i.value)}>{i.label}</Chip>)}</View>;
}
export function Champ({label,value,onChange,numerique=false,icone}:{label:string;value:string;onChange:(s:string)=>void;numerique?:boolean;icone?:string}) {
 const t=useTheme();
 return <TextInput mode="outlined" outlineStyle={{borderRadius:13}} style={{backgroundColor:t.colors.surface}} label={label} value={value} onChangeText={onChange} keyboardType={numerique?'decimal-pad':'default'} left={icone?<TextInput.Icon icon={icone}/>:undefined}/>;
}
export function confirmer(action:()=>void){Alert.alert('Confirmation','Supprimer cet élément ?',[{text:'Annuler'},{text:'Supprimer',style:'destructive',onPress:action}]);}
export function Actions({modifier,supprimer}:{modifier:()=>void;supprimer:()=>void}) {
 return <View style={{flexDirection:'row',justifyContent:'flex-end'}}><IconButton size={19} icon="pencil-outline" accessibilityLabel="Modifier" onPress={modifier}/><IconButton size={19} icon="trash-can-outline" iconColor={rouge} accessibilityLabel="Supprimer" onPress={()=>confirmer(supprimer)}/></View>;
}
export function Bulle({emoji,couleur='#006B40'}:{emoji:string;couleur?:string}) {
 return <View style={{width:44,height:44,borderRadius:14,backgroundColor:couleur+'22',alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:22}}>{emoji}</Text></View>;
}
export function Vide({texte}:{texte:string}) {
 const t=useTheme();return <View style={{alignItems:'center',padding:22,gap:8}}><MaterialCommunityIcons name="wallet-outline" size={36} color={t.colors.outline}/><Text style={{textAlign:'center',color:t.colors.onSurfaceVariant}}>{texte}</Text></View>;
}
export const styles=StyleSheet.create({page:{padding:16,gap:14,paddingBottom:35},card:{borderRadius:18,marginBottom:2},wrap:{flexDirection:'row',flexWrap:'wrap',gap:7},row:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:10}});
