import { Link, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from '../contextos/AuthContext';

// Define as telas que existem, conforme o login
function Rotas() {
    const { logado, carregando } = useAuth();

    if (carregando) {
        return (
            <View style={styles.carregando}>
                <ActivityIndicator size="large" color="#1B5E9A" />
            </View>
        );
    }

    return (
        <Stack
            screenOptions={{
                headerTintColor: '#1B5E9A',
                headerTitleStyle: { fontWeight: 'bold' },
            }}
        >
            <Stack.Protected guard={logado}>
                <Stack.Screen
                    name="index"
                    options={{
                        title: 'Minhas tarefas',
                        headerRight: () => (
                            <View style={styles.acoesCabecalho}>
                                <Link href="/formulario" style={styles.linkCabecalho}>
                                    + Nova
                                </Link>
                                <Link href="/perfil" style={styles.linkCabecalho}>
                                    Perfil
                                </Link>
                            </View>
                        ),
                    }}
                />
                <Stack.Screen name="tarefa/[id]" options={{ title: 'Tarefa' }} />
                <Stack.Screen name="formulario" options={{ title: 'Tarefa' }} />
                <Stack.Screen name="perfil" options={{ title: 'Perfil' }} />
            </Stack.Protected>

            <Stack.Protected guard={!logado}>
                <Stack.Screen name="login" options={{ headerShown: false }} />
            </Stack.Protected>

            <Stack.Screen name="sobre" options={{ title: 'Sobre o app' }} />
        </Stack>
    );
}

export default function RootLayout() {
    return (
        <SafeAreaProvider>
            <AuthProvider>
                <Rotas />
                <StatusBar style="dark" />
            </AuthProvider>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    carregando: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
    },
    acoesCabecalho: {
        flexDirection: 'row',
        gap: 20,
    },
    linkCabecalho: {
        color: '#1B5E9A',
        fontSize: 16,
        fontWeight: 'bold',
    },
});