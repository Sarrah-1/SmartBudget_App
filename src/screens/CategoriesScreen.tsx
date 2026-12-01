import React,{useState} from 'react';
import {View,Pressable} from 'react-native';
import {Text,Button,useTheme} from 'react-native-paper';
import {Page,Bloc,Champ,Choix,Actions,Bulle,styles,Vide} from '../components/UI';
import {useBudget} from '../hooks/BudgetContext';
import {enregistrerCategorie,supprimerCategorie} from '../repositories/repository';
import type {Categorie,TypeTransaction} from '../models/types';
const couleurs=['#D83B41','#2563EB','#D18A20','#C04476','#7C3AED','#006B40','#008B95','#64748B'];
export default function CategoriesScreen(){
 const {data,agir}=useBudget();const theme=useTheme();
 const [mode,setMode]=useState(false),[filtre,setFiltre]=useState<TypeTransaction>('EXPENSE'),[id,setId]=useState<number|undefined>(),[nom,setNom]=useState(''),[type,setType]=useState<TypeTransaction>('EXPENSE'),[couleur,setCouleur]=useState(couleurs[0]),[icone,setIcone]=useState('📦');
 function ouvrir(c?:Categorie){setId(c?.id);setNom(c?.name||'');setType(c?.type||filtre);setCouleur(c?.color||couleurs[0]);setIcone(c?.icon||'📦');setMode(true);}
 const types=[{label:'Dépenses',value:'EXPENSE'},{label:'Revenus',value:'INCOME'}];
 const liste=data.categories.filter(c=>c.type===filtre);
 return <Page>{mode?<Bloc titre={id?'Modifier la catégorie':'Nouvelle catégorie'}><Champ label="Nom" value={nom} onChange={setNom}/><Choix items={types} value={type} onChange={v=>setType(v as TypeTransaction)}/><Text>Choisir une couleur</Text><View style={styles.wrap}>{couleurs.map(c=><Pressable key={c} accessibilityLabel={'Couleur '+c} onPress={()=>setCouleur(c)} style={{width:32,height:32,borderRadius:16,backgroundColor:c,borderWidth:couleur===c?3:0,borderColor:theme.colors.onSurface}}/>)}</View><Champ label="Couleur (#RRGGBB)" value={couleur} onChange={setCouleur}/><Champ label="Icône (emoji)" value={icone} onChange={setIcone}/><Bulle emoji={icone} couleur={/^#[0-9a-f]{6}$/i.test(couleur)?couleur:couleurs[0]}/><Button mode="contained" onPress={()=>{if(agir(()=>enregistrerCategorie({name:nom,type,color:couleur,icon:icone},id))){setFiltre(type);setMode(false);}}}>Enregistrer</Button><Button onPress={()=>setMode(false)}>Annuler</Button></Bloc>:<><Choix items={types} value={filtre} onChange={v=>setFiltre(v as TypeTransaction)}/><Button mode="contained" icon="plus" onPress={()=>ouvrir()}>Nouvelle catégorie</Button>{!liste.length&&<Vide texte="Aucune catégorie."/>}{liste.map(c=><Bloc key={c.id}><View style={styles.row}><Bulle emoji={c.icon} couleur={c.color}/><Text variant="titleMedium" style={{flex:1,fontWeight:'700'}}>{c.name}</Text><Actions modifier={()=>ouvrir(c)} supprimer={()=>agir(()=>supprimerCategorie(c.id))}/></View></Bloc>)}</>}</Page>;
}
