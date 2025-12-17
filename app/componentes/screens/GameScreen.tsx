import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../App';

import { heroisMarvel } from '../../data/palavras';
import { viloesMarvel } from '../../data/palavras';
import { heroisDC } from '../../data/palavras';
import { viloesDC } from '../../data/palavras';
import { lol } from '../../data/palavras';
import { seriesFamosas } from '../../data/palavras';
import { animacoesFamosas } from '../../data/palavras';
import { animesFamosos } from '../../data/palavras';
import { filmesFamosos } from '../../data/palavras';
import { jogosFamosos } from '../../data/palavras';
import { personagensJogos } from '../../data/palavras';
import { SafeAreaView } from 'react-native-safe-area-context';

type Distribuicao = {
    [jogador: string]: string;
}

type Jogador = {
    id: string;
    nome: string;
};

type GameProps = NativeStackScreenProps<RootStackParamList, 'jogo'>;

export default function Game({ route }: GameProps) {
    const { jogadores, categorias, modo } = route.params;
    const [jogadorSelecionado, setJogadorSelecionado] = useState<string | null>(null);

    const [distribuicao, setDistribuicao] = useState<Distribuicao>({});

    const distribuido = Object.keys(distribuicao).length > 0;

    const [revelado, setRevelado] = useState(false);

    function montarPoolDePalavras() {
        const pool: string[] = [];

        if (categorias.heroisMarvel) {
            pool.push(...heroisMarvel);
        }

        if (categorias.viloesMarvel) {
            pool.push(...viloesMarvel);
        }

        if (categorias.heroisDC) {
            pool.push(...heroisDC);
        }

        if (categorias.viloesDC) {
            pool.push(...viloesDC);
        }

        if (categorias.lol) {
            pool.push(...lol);
        }

        if (categorias.seriesFamosas) {
            pool.push(...seriesFamosas);
        }

        if (categorias.animacoesFamosas) {
            pool.push(...animacoesFamosas);
        }

        if (categorias.animesFamosos) {
            pool.push(...animesFamosos);
        }

        if (categorias.filmesFamosos) {
            pool.push(...filmesFamosos);
        }

        if (categorias.jogosFamosos) {
            pool.push(...jogosFamosos);
        }

        if (categorias.personagensJogos) {
            pool.push(...personagensJogos);
        }

        return pool;
    }

    function capitalizeWords(str: string) {
        return str
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }


    function distribuir() {
        if (jogadores.length < 3) return;

        const poolDePalavras = montarPoolDePalavras();
        if (poolDePalavras.length < jogadores.length) return;

        const resultado: Distribuicao = {};

        const escaralhoAtivado = modo.escaralho && Math.random() <= 0.05;

        if (escaralhoAtivado) {
            if (modo.impostorSabe) {
                jogadores.forEach(jogador => {
                    resultado[jogador.trim().toLowerCase()] = 'Você é o impostor';
                });
            } else if (modo.ninguemSabe) {
                const palavrasDisponiveis = [...poolDePalavras].sort(() => Math.random() - 0.5); // embaralha
                jogadores.forEach((jogador, index) => {
                    resultado[jogador.trim().toLowerCase()] = capitalizeWords(palavrasDisponiveis[index]);
                });
            }
        } else {
            const indice1 = Math.floor(Math.random() * poolDePalavras.length);
            let indice2 = Math.floor(Math.random() * poolDePalavras.length);
            while (indice2 === indice1) {
                indice2 = Math.floor(Math.random() * poolDePalavras.length);
            }
            const palavraPrincipal = poolDePalavras[indice1];
            const palavraImpostor = poolDePalavras[indice2];

            const indiceImpostor = Math.floor(Math.random() * jogadores.length);
            const impostor = jogadores[indiceImpostor];

            jogadores.forEach(jogador => {
                const chave = jogador.trim().toLowerCase();
                if (jogador === impostor) {
                    resultado[chave] = modo.ninguemSabe ? capitalizeWords(palavraImpostor) : 'Você é o impostor';
                } else {
                    resultado[chave] = capitalizeWords(palavraPrincipal);
                }
            });
        }

        setDistribuicao(resultado);
    }

    useEffect(() => {
        distribuir();
    }, [jogadores]);

    console.log(modo);


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            <ScrollView
                contentContainerStyle={styles.container}
                showsVerticalScrollIndicator={false}

            >
                <StatusBar style="auto" />
                {jogadores.map(j => (
                    <TouchableOpacity
                        key={j}
                        style={styles.jogadorContainer}
                        onPress={() => setJogadorSelecionado(j)}
                    >
                        <Text style={styles.nomeJogador}>{j}</Text>
                    </TouchableOpacity>
                ))}

                {jogadorSelecionado && distribuido && (
                    <View style={styles.overlay}>
                        <View style={styles.modalRevelar}>
                            <TouchableOpacity
                                onPress={() => setRevelado(true)}

                            >
                                <Text style={styles.textoRevelar}>
                                    {revelado && jogadorSelecionado
                                        ? distribuicao[jogadorSelecionado.trim().toLowerCase()]
                                        : 'Toque para revelar'}
                                </Text>
                            </TouchableOpacity>


                            <TouchableOpacity
                                style={styles.botaoFechar}
                                onPress={() => {
                                    setJogadorSelecionado(null)
                                    setRevelado(false);
                                }}
                            >
                                <Text style={styles.textoBotaoFechar}>Fechar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.6)',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
    },

    container: {
        flexGrow: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 24,
        paddingTop: 40,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },

    jogadorContainer: {
        marginBottom: 20,
        padding: 15,
        borderRadius: 10,
        height: 150,
        width: '48%',
        borderWidth: 1,
        borderColor: '#000',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },

    nomeJogador: {
        fontSize: 18,
        color: '#000',
        fontWeight: '600',
        textAlign: 'center',
    },

    modalRevelar: {
        width: '80%',
        minHeight: 300,
        backgroundColor: '#fff',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'space-around',
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 10,
    },

    textoRevelar: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#000',
        textAlign: 'center',
        backgroundColor: '#f0f0f0',
        padding: 20,
        borderRadius: 10,
    },

    botaoFechar: {
        marginTop: 10,
        backgroundColor: '#000',
        paddingVertical: 13,
        paddingHorizontal: 25,
        borderRadius: 8,
    },

    textoBotaoFechar: {
        color: '#fff',
        fontSize: 20,
        fontWeight: '600',
    },
});
