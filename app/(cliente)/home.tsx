import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function Home() {

  const router = useRouter();

  const logout = async () => {
    await AsyncStorage.removeItem('token');
    router.replace('/login');
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Bienvenido 🚀</Text>

      <Button
        title="Ver productos"
        onPress={() => router.push('/productos' as any)}
      />

      <Button title="Cerrar sesión" onPress={logout} />
    </View>
  );
}