import React from 'react';
import {View,StyleSheet} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Text,Button,useTheme} from 'react-native-paper';
import {LinearGradient} from 'expo-linear-gradient';
import {MaterialCommunityIcons} from '@expo/vector-icons';
export default function WelcomeScreen({commencer}:{commencer:()=>void}){
 const t=useTheme();
 return <SafeAreaView style={{flex:1,backgroundColor:t.colors.background}}>
 <View style={styles.centre}><LinearGradient colors={['#00975A','#004B30']} style={styles.logo}><MaterialCommunityIcons name="wallet-outline" size={55} color="white"/></LinearGradient><Text variant="displaySmall" style={{fontWeight:'800',color:t.colors.primary}}>SmartBudget</Text><Text variant="bodyLarge" style={{textAlign:'center',lineHeight:25,maxWidth:290}}>Gérez vos dépenses et revenus en toute simplicité.</Text></View>
 <LinearGradient colors={t.dark?['#17372B','#10191A']:['#D5F6E5','#F6F8F7']} style={styles.bas}><Text variant="titleMedium" style={{textAlign:'center',fontWeight:'700'}}>Votre argent, mieux organisé.</Text><Button mode="contained" icon="arrow-right" contentStyle={{height:52}} onPress={commencer}>Commencer</Button><Text variant="bodySmall" style={{textAlign:'center'}}>Sans compte • Données enregistrées sur votre téléphone</Text></LinearGradient>
 </SafeAreaView>;
}
const styles=StyleSheet.create({centre:{flex:1,alignItems:'center',justifyContent:'center',gap:20,padding:24},logo:{width:92,height:92,borderRadius:26,alignItems:'center',justifyContent:'center'},bas:{padding:24,gap:18,borderTopLeftRadius:45,borderTopRightRadius:45}});
