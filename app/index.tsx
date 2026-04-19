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

    if (token) {
      // 🔥 ya está logueado
      router.replace('/home');
    } else {
      // 🔥 no está logueado
      router.replace('/login');
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <ActivityIndicator size="large" />
    </View>
  );
}