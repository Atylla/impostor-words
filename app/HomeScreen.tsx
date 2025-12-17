import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

import Botao from '../app/componentes/home/Botao'

import {
  heroisMarvel,
  viloesMarvel,
  heroisDC,
  viloesDC,
  lol,
  seriesFamosas,
  animacoesFamosas,
  animesFamosos,
  filmesFamosos,
  jogosFamosos,
  personagensJogos
} from '../app/data/palavras';

export default function Home() {
  const [visivelCategorias, setVisivelCategorias] = useState(false);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState<string | null>(null);

  const categorias: Record<string, string[]> = {
    'Heróis Marvel': heroisMarvel,
    'Vilões Marvel': viloesMarvel,
    'Heróis DC': heroisDC,
    'Vilões DC': viloesDC,
    'LoL': lol,
    'Séries Famosas': seriesFamosas,
    'Animações Famosas': animacoesFamosas,
    'Animes Famosos': animesFamosos,
    'Filmes Famosos': filmesFamosos,
    'Jogos Famosos': jogosFamosos,
    'Personagens de Jogos': personagensJogos
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Migué</Text>
      <StatusBar style="auto" />
      <Botao />

      <TouchableOpacity
        style={styles.botao}
        onPress={() => {
          setVisivelCategorias(!visivelCategorias);
          setCategoriaSelecionada(null);
        }}
      >
        <Text style={styles.texto}>Palavras que existem</Text>
      </TouchableOpacity>

      {visivelCategorias && (
        <ScrollView style={styles.listaCategorias}>
          {Object.keys(categorias).map(cat => (
            <TouchableOpacity
              key={cat}
              style={styles.categoriaBotao}
              onPress={() =>
                setCategoriaSelecionada(categoriaSelecionada === cat ? null : cat)
              }
            >
              <Text style={styles.categoriaTexto}>{cat}</Text>

              {categoriaSelecionada === cat && (
                <View style={styles.listaPalavras}>
                  {categorias[cat].map((palavra, index) => (
                    <Text key={index} style={styles.palavraTexto}>
                      {palavra}
                    </Text>
                  ))}
                </View>
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({


  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontWeight: 'bold',
    fontSize: 32,
    marginBottom: 80,
  },
  botao: {
    width: '75%',
    height: '10%',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#222',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  texto: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#fff',
    alignSelf: 'center',
  },
  listaCategorias: {
    marginTop: 10,
    maxHeight: 300,
    width: '80%',
  },
  categoriaBotao: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 6,
    marginBottom: 5
  },
  categoriaTexto: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  listaPalavras: {
    marginTop: 5,
    paddingLeft: 10
  },
  palavraTexto: {
    fontSize: 14,
    color: '#333',
    marginVertical: 2
  }
});