import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function SeleccionarModo() {

  const router = useRouter();

  const elegirModo = async (modo: string) => {
    await AsyncStorage.setItem('modo', modo);

    if (modo === 'cliente') {
      router.replace('/home');
    } else {
      router.replace('/home-proveedor');
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>
        ¿Cómo quieres usar la app?
      </Text>

      <Button
        title="Entrar como Cliente"
        onPress={() => elegirModo('cliente')}
      />

      <View style={{ height: 10 }} />

      <Button
        title="Entrar como Proveedor"
        onPress={() => elegirModo('proveedor')}
      />
    </View>
  );
}