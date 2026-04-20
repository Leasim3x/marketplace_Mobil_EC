import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { api } from '../../src/services/api';

export default function CrearProducto() {

  // Agregando inputs
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [idEmpresa, setIdEmpresa] = useState('');

  const router = useRouter();

  const crearProducto = async () => {

    // Opción hardcodeada
    try {
      await api.post('/productos', {
        nombre,
        precio: Number(precio),
        stock: Number(stock),
        id_empresa: Number(idEmpresa)
      });

      if (!nombre || !precio) {
        console.log('Faltan campos');
        return;
      }

      console.log('Producto creado');

      // Regresar a lista
      router.replace('/productos');

    } catch (error: any) {
      console.log('Error crear producto:', error.response?.data || error.message);
    }
  };

  return (
    <View style={{ padding: 20 }}>

      <Text>Nombre</Text>
      <TextInput
        value={nombre}
        onChangeText={setNombre}
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Text>Precio</Text>
      <TextInput
        value={precio}
        onChangeText={setPrecio}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Text>Stock</Text>
      <TextInput
        value={stock}
        onChangeText={setStock}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 20 }}
      />

      <Text>ID Empresa</Text>
      <TextInput
        value={idEmpresa}
        onChangeText={setIdEmpresa}
        keyboardType="numeric"
        style={{ borderWidth: 1, marginBottom: 10 }}
      />

      <Button title="Crear producto" onPress={crearProducto} />

    </View>
  );
}