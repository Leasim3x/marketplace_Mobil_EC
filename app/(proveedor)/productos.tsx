import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Button, FlatList, Text, View } from 'react-native';
import { api } from '../../src/services/api';

export default function ProductosProveedor() {

  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  useEffect(() => {
    obtenerProductos();
  }, []);

  const obtenerProductos = async () => {
    try {
      const response = await api.get('/productos'); // luego lo filtramos por proveedor
      setProductos(response.data);
    } catch (error: any) {
      console.log('Error productos proveedor:', error.response?.data || error.message);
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
    <View style={{ flex: 1, padding: 10 }}>

      <Button
        title="Crear producto"
        onPress={() => router.push({
            pathname:'/crear-producto',
        })}
      />

      <FlatList
        data={productos}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={({ item }: any) => (
          <View style={{
            padding: 15,
            borderBottomWidth: 1
          }}>
            <Text>Nombre: {item.nombre}</Text>
            <Text>Precio: ${item.precio}</Text>
            <Text>Stock: {item.stock}</Text>

            <View style={{ flexDirection: 'row', marginTop: 10 }}>
              <Button
                title="Editar"
                onPress={() => router.push(`/editar-producto?id=${item.id}` as any)}
              />

              <View style={{ width: 10 }} />

              <Button
                title="Eliminar"
                onPress={() => eliminarProducto(item.id)}
              />
            </View>
          </View>
        )}
      />
    </View>
  );

  async function eliminarProducto(id: number) {
    try {
      await api.delete(`/productos/${id}`);
      console.log('Producto eliminado');

      // 🔄 recargar lista
      obtenerProductos();

    } catch (error: any) {
      console.log('Error eliminar:', error.response?.data || error.message);
    }
  }
}