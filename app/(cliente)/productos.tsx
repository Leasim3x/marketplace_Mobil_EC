import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';
import { api } from '../../src/services/api';

export default function Productos() {

  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    obtenerProductos();
  }, []);

  const obtenerProductos = async () => {
    try {
      const response = await api.get('/productos');
      setProductos(response.data);
    } catch (error: any) {
      console.log('Error productos:', error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <FlatList
      data={productos}
      keyExtractor={(item: any) => item.id.toString()}
      renderItem={({ item }: any) => (
        <View style={{
          padding: 15,
          borderBottomWidth: 1
        }}>
          <Text>{item.nombre}</Text>
          <Text>${item.precio}</Text>
          <Text>Stock: {item.stock}</Text>
        </View>
      )}
    />
  );
}