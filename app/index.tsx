import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';

export default function Index() {

  const router = useRouter();

  useEffect(() => {
    verificarSesion();
  }, []);

  const verificarSesion = async () => {
    const token = await AsyncStorage.getItem('token');
    const modo = await AsyncStorage.getItem('modo');

    if (!token) {
      router.replace('/login');
      return;
    }

    if (!modo) {
      router.replace('/seleccionar-modo');
      return;
    }

    if (modo === 'cliente') {
      router.replace('/home');
    } else {
      router.replace('/home-proveedor');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <ActivityIndicator size="large" />
    </View>
  );
}