import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function HomeProveedor() {

  const router = useRouter();

  const logout = async () => {
    await AsyncStorage.multiRemove(['token', 'modo']);
    router.replace('/login');
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Panel proveedor 🏢</Text>

      <Button
        title="Mis productos"
        onPress={() => router.push('/productos' as any)}
      />

      <Button title="Cerrar sesión" onPress={logout} />
    </View>
  );
}