import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../App';

type NavigationProps = NativeStackNavigationProp<RootStackParamList>;

export default function Botao() {
  const navigation = useNavigation<NavigationProps>();

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => navigation.navigate('novojogo')}>
      <Text style={styles.texto}>Novo jogo</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '75%',
    height: '15%',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#222',
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#fff',
    alignSelf: 'center',
  }
});