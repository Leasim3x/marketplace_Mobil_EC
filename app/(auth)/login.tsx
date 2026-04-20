import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { api } from '../../src/services/api';

export default function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Modificar la función handleLogin para guardar el token
    const handleLogin = async () => {
        try {
            const response = await api.post('/auth/login', {
                email,
                password
            });

            const token = response.data.access_token;

            // Guardar token
            await AsyncStorage.setItem('token', token);

            console.log('TOKEN GUARDADO:', token);

            // Redirección
            router.replace('/seleccionar-modo');

        } catch (error: any) {
            console.log('Error login:', error.response?.data || error.message);
        }
    };

    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 24, marginBottom: 20 }}>
                Iniciar sesión
            </Text>

            <TextInput
                placeholder="Correo"
                value={email}
                onChangeText={setEmail}
                style={{
                    borderWidth: 1,
                    marginBottom: 10,
                    padding: 10
                }}
            />

            <TextInput
                placeholder="Contraseña"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                style={{
                    borderWidth: 1,
                    marginBottom: 20,
                    padding: 10
                }}
            />

            <Button title="Login" onPress={handleLogin} />
        </View>
    );
}