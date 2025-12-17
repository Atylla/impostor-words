import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './app/HomeScreen';
import NewGameScreen from './app/componentes/screens/NewGameScreen';
import GameScreen from './app/componentes/screens/GameScreen';

export type RootStackParamList = {
  Home: undefined;
  novojogo: undefined;
  jogo: {
    jogadores: string[];
    categorias: {
      viloesMarvel: boolean;
      heroisMarvel: boolean;
      viloesDC: boolean;
      heroisDC: boolean;
      lol: boolean;
      seriesFamosas: boolean;
      animacoesFamosas: boolean;
      animesFamosos: boolean;
      filmesFamosos: boolean;
      jogosFamosos: boolean;
      personagensJogos: boolean;
    };
    modo: {
      impostorSabe: boolean;
      ninguemSabe: boolean;
      escaralho: boolean;
    }
  };
}

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen 
          name="novojogo"
          component={NewGameScreen}
          options={{
            headerShown: true,
            title: 'Novo Jogo',
          }}
        />
        <Stack.Screen 
          name="jogo"
          component={GameScreen}
          options={{
            headerShown: true,
            title: 'Jogo é jogado'
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
