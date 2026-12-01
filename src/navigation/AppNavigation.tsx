import React from 'react';
import {NavigationContainer,DefaultTheme,DarkTheme} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {MaterialCommunityIcons} from '@expo/vector-icons';
import {IconButton,useTheme} from 'react-native-paper';
import HomeScreen from '../screens/HomeScreen';
import TransactionsScreen from '../screens/TransactionsScreen';
import CategoriesScreen from '../screens/CategoriesScreen';
import BudgetsScreen from '../screens/BudgetsScreen';
import StatistiquesScreen from '../screens/StatistiquesScreen';
import ParametresScreen from '../screens/ParametresScreen';
export type Onglets={Accueil:undefined;Transactions:undefined;Budgets:undefined;Stats:undefined;Paramètres:undefined;Catégories:undefined};
const Tab=createBottomTabNavigator<Onglets>();
export default function AppNavigation(){
 const t=useTheme();const base=t.dark?DarkTheme:DefaultTheme;
 const icones:Record<keyof Onglets,React.ComponentProps<typeof MaterialCommunityIcons>['name']>={Accueil:'home-outline',Transactions:'swap-horizontal',Catégories:'shape-outline',Budgets:'wallet-outline',Stats:'chart-bar',Paramètres:'cog-outline'};
 return <NavigationContainer theme={{...base,colors:{...base.colors,primary:t.colors.primary,background:t.colors.background,card:t.colors.surface,text:t.colors.onSurface,border:t.colors.outline}}}>
 <Tab.Navigator screenOptions={({route})=>({headerTitle:route.name==='Accueil'?'SmartBudget':route.name==='Stats'?'Statistiques':route.name,headerTitleStyle:{fontWeight:'800',fontSize:21},headerTintColor:route.name==='Accueil'?t.colors.primary:t.colors.onSurface,headerShadowVisible:false,tabBarActiveTintColor:t.colors.primary,tabBarInactiveTintColor:t.colors.onSurfaceVariant,tabBarLabelStyle:{fontSize:10,fontWeight:'600'},tabBarIcon:({color,size})=><MaterialCommunityIcons name={icones[route.name]} color={color} size={size}/>})}>
 <Tab.Screen name="Accueil" component={HomeScreen}/><Tab.Screen name="Transactions" component={TransactionsScreen}/><Tab.Screen name="Budgets" component={BudgetsScreen}/><Tab.Screen name="Stats" component={StatistiquesScreen}/><Tab.Screen name="Paramètres" component={ParametresScreen}/><Tab.Screen name="Catégories" component={CategoriesScreen} options={({navigation})=>({tabBarButton:()=>null,tabBarItemStyle:{display:'none'},headerLeft:()=> <IconButton icon="arrow-left" onPress={()=>navigation.navigate('Paramètres')}/>})}/>
 </Tab.Navigator></NavigationContainer>;
}
