import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, ScrollView } from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../App';
import { SafeAreaView } from 'react-native-safe-area-context';

type NavigationProps = NativeStackNavigationProp<RootStackParamList>;

type Categorias = {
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
}

type Modo = {
    impostorSabe: boolean;
    ninguemSabe: boolean;
    escaralho: boolean;
}

export default function NewGame() {
    const navigation = useNavigation<NavigationProps>();

    const [visivelJogadores, setVisivelJogadores] = useState(false);
    const [visivelCategorias, setVisivelCategorias] = useState(false);
    const [visivelModo, setVisivelModo] = useState(false);

    const [jogadores, setJogadores] = useState<string[]>([]);
    const [novoJogador, setNovoJogador] = useState('');

    const [categorias, setCategorias] = useState<Categorias>({
        viloesMarvel: false,
        heroisMarvel: false,
        viloesDC: false,
        heroisDC: false,
        lol: false,
        seriesFamosas: false,
        animacoesFamosas: false,
        animesFamosos: false,
        filmesFamosos: false,
        jogosFamosos: false,
        personagensJogos: false,
    });
    const [modo, setModo] = useState<Modo>({
        impostorSabe: true,
        ninguemSabe: false,
        escaralho: false,
    })

    function adicionarJogador() {
        const nome = novoJogador.trim();
        if (!nome) return;

        if (jogadores.some(j => j.toLowerCase() === nome.toLowerCase())) return;

        setJogadores([...jogadores, nome]);
        setNovoJogador('');
    }
    function removerJogador(indexRemover: number) {
        setJogadores(prev =>
            prev.filter((_, index) => index !== indexRemover)
        );
    }

    function toggleCategoria(nome: keyof Categorias) {
        setCategorias(prev => ({
            ...prev,
            [nome]: !prev[nome],
        }));
    }

    function toggleModo(nome: keyof Modo) {
        setModo(prev => ({
            impostorSabe: nome === 'impostorSabe' ? true : (nome === 'ninguemSabe' ? false : prev.impostorSabe),
            ninguemSabe: nome === 'ninguemSabe' ? true : (nome === 'impostorSabe' ? false : prev.ninguemSabe),
            escaralho: nome === 'escaralho' ? !prev.escaralho : prev.escaralho,
        }));
    }


    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            <ScrollView
                contentContainerStyle={styles.container}
                showsVerticalScrollIndicator={false}

            >
                <StatusBar style="dark" />

                <Text style={styles.titulo}>Miguezero</Text>

                <TouchableOpacity
                    style={styles.sectionButton}
                    onPress={() => setVisivelJogadores(!visivelJogadores)}
                >
                    <Text style={styles.sectionTitle}>Jogadores</Text>
                </TouchableOpacity>

                {visivelJogadores && (
                    <View style={styles.card}>
                        {jogadores.length > 0 &&
                            <View style={styles.inputAfter}>
                                {jogadores.map((jogador, index) => (
                                    <View key={index} style={styles.linhaJogador}>
                                        <Text style={styles.item}>{jogador}</Text>

                                        <TouchableOpacity
                                            onPress={() => removerJogador(index)}
                                            style={styles.botaoExcluir}
                                        >
                                            <Text style={styles.botaoExcluirTexto}>✕</Text>
                                        </TouchableOpacity>
                                    </View>
                                ))}
                            </View>
                        }

                        <TextInput
                            style={styles.input}
                            placeholder="Nome do jogador"
                            placeholderTextColor="#666"
                            value={novoJogador}
                            onChangeText={setNovoJogador}
                        />

                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={adicionarJogador}
                        >
                            <Text style={styles.actionButtonText}>Adicionar</Text>
                        </TouchableOpacity>
                    </View>
                )}

                <TouchableOpacity
                    style={styles.sectionButton}
                    onPress={() => setVisivelCategorias(!visivelCategorias)}
                >
                    <Text style={styles.sectionTitle}>Categorias</Text>
                </TouchableOpacity>

                {visivelCategorias && (
                    <View style={styles.card}>
                        <TouchableOpacity
                            style={[
                                styles.optionButton,
                                categorias.viloesMarvel && styles.optionSelected,
                            ]}
                            onPress={() => toggleCategoria('viloesMarvel')}
                        >
                            <Text style={styles.optionText}>Vilões Marvel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.optionButton,
                                categorias.heroisMarvel && styles.optionSelected,
                            ]}
                            onPress={() => toggleCategoria('heroisMarvel')}
                        >
                            <Text style={styles.optionText}>Heróis Marvel</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.optionButton,
                                categorias.viloesDC && styles.optionSelected,
                            ]}
                            onPress={() => toggleCategoria('viloesDC')}
                        >
                            <Text style={styles.optionText}>Vilões DC</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.optionButton,
                                categorias.heroisDC && styles.optionSelected,
                            ]}
                            onPress={() => toggleCategoria('heroisDC')}
                        >
                            <Text style={styles.optionText}>Heróis DC</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.optionButton,
                                categorias.seriesFamosas && styles.optionSelected,
                            ]}
                            onPress={() => toggleCategoria('seriesFamosas')}
                        >
                            <Text style={styles.optionText}>Séries Famosas</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.optionButton,
                                categorias.animacoesFamosas && styles.optionSelected,
                            ]}
                            onPress={() => toggleCategoria('animacoesFamosas')}
                        >
                            <Text style={styles.optionText}>Animações Famosas</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.optionButton,
                                categorias.lol && styles.optionSelected,
                            ]}
                            onPress={() => toggleCategoria('lol')}
                        >
                            <Text style={styles.optionText}>League of Legends</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.optionButton,
                                categorias.animesFamosos && styles.optionSelected,
                            ]}
                            onPress={() => toggleCategoria('animesFamosos')}
                        >
                            <Text style={styles.optionText}>Animes Famosos</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.optionButton,
                                categorias.filmesFamosos && styles.optionSelected,
                            ]}
                            onPress={() => toggleCategoria('filmesFamosos')}
                        >
                            <Text style={styles.optionText}>Filmes Famosos</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.optionButton,
                                categorias.jogosFamosos && styles.optionSelected,
                            ]}
                            onPress={() => toggleCategoria('jogosFamosos')}
                        >
                            <Text style={styles.optionText}>Jogos Famosos</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.optionButton,
                                categorias.personagensJogos && styles.optionSelected,
                            ]}
                            onPress={() => toggleCategoria('personagensJogos')}
                        >
                            <Text style={styles.optionText}>Personagens de Jogos</Text>
                        </TouchableOpacity>

                    </View>
                )}

                <TouchableOpacity
                    style={styles.sectionButton}
                    onPress={() => setVisivelModo(!visivelModo)}
                >
                    <Text style={styles.sectionTitle}>Modo</Text>
                </TouchableOpacity>

                {visivelModo && (
                    <View style={styles.card}>
                        <TouchableOpacity
                            style={[
                                styles.optionButton,
                                modo.impostorSabe && styles.optionSelected,
                            ]}
                            onPress={() => toggleModo('impostorSabe')}
                        >
                            <Text style={styles.optionText}>Impostor sabe que é impostor</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.optionButton,
                                modo.ninguemSabe && styles.optionSelected,
                            ]}
                            onPress={() => toggleModo('ninguemSabe')}
                        >
                            <Text style={styles.optionText}>Ninguém sabe se é impostor</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.optionButton,
                                modo.escaralho && styles.optionSelected,
                            ]}
                            onPress={() => toggleModo('escaralho')}
                        >
                            <Text style={styles.optionText}>Escaralho total (5%)</Text>
                        </TouchableOpacity>
                    </View>
                )}

                <TouchableOpacity
                    style={styles.startButton}
                    onPress={() => {
                        if (jogadores.length <= 2) return;

                        if (!categorias.viloesMarvel &&
                            !categorias.heroisMarvel &&
                            !categorias.viloesDC &&
                            !categorias.heroisDC &&
                            !categorias.lol &&
                            !categorias.seriesFamosas &&
                            !categorias.animacoesFamosas &&
                            !categorias.animesFamosos &&
                            !categorias.filmesFamosos &&
                            !categorias.jogosFamosos &&
                            !categorias.personagensJogos) {
                            return;
                        }

                        navigation.navigate('jogo', {
                            jogadores,
                            categorias,
                            modo,
                        });
                    }}
                >
                    <Text style={styles.startButtonText}>Iniciar Jogo</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#fff',
        paddingHorizontal: 24,
        paddingTop: 40,
    },

    titulo: {
        fontSize: 28,
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: 32,
        color: '#000',
    },

    sectionButton: {
        paddingHorizontal: 4,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderColor: '#000',
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#000',
    },

    card: {
        borderWidth: 1,
        borderColor: '#000',
        padding: 16,
        marginTop: 12,
        marginBottom: 20,
    },

    input: {
        borderWidth: 1,
        borderColor: '#000',
        padding: 10,
        marginBottom: 10,
        fontSize: 16,
        color: '#000',
        height: 50,
        textAlignVertical: 'center',
    },
    inputAfter: {
        marginBottom: 10,
    },

    actionButton: {
        borderWidth: 1,
        borderColor: '#000',
        paddingVertical: 10,
        alignItems: 'center',
    },

    actionButtonText: {
        fontWeight: '600',
        color: '#000',
    },

    item: {
        fontSize: 16,
        paddingVertical: 6,
        color: '#000',
    },

    optionButton: {
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderColor: '#000',
        paddingHorizontal: 6,
        borderRadius: 4,
    },

    optionText: {
        fontSize: 16,
        color: '#000',
    },

    startButton: {
        marginTop: 'auto',
        marginBottom: 24,
        borderWidth: 2,
        borderColor: '#000',
        paddingVertical: 14,
        alignItems: 'center',
    },

    startButtonText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#000',
    },
    optionSelected: {
        backgroundColor: '#e0e0e0',
    },

    linhaJogador: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 1,
        borderColor: '#333',
        paddingVertical: 8,
        paddingHorizontal: 10,
        marginBottom: 3,
        backgroundColor: '#f9f9f9',
    },

    botaoExcluir: {
        paddingHorizontal: 10,
        paddingVertical: 4,
    },

    botaoExcluirTexto: {
        fontSize: 18,
        fontWeight: '700',
        color: '#000',
    },
});
