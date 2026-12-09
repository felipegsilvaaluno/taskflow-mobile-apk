import { useState } from 'react';
import {
    ActivityIndicator,
    Image,
    KeyboardAvoidingView,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import api, { mensagensDeErro } from '../api';
import { useAuth } from '../contextos/AuthContext';

export default function Login() {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [erro, setErro] = useState('');
    const [carregando, setCarregando] = useState(false);

    async function entrar() {
        if (email.trim() === '' || senha === '') {
            setErro('Preencha o e-mail e a senha.');
            return;
        }
        setErro('');
        setCarregando(true);
        try {
            const resposta = await api.post('/auth/login', {
                email: email.trim(),
                senha,
            });
            const { token, usuario } = resposta.data;
            await login(usuario, token);
        } catch (e) {
            setErro(mensagensDeErro(e).join('\n'));
        } finally {
            setCarregando(false);
        }
    }

    return (
        <SafeAreaView style={styles.tela}>
            <KeyboardAvoidingView behavior="padding" style={styles.conteudo}>
                <Image
                    source={require('../../assets/logo.jpeg')}
                    style={styles.logo}
                />
                <Text style={styles.titulo}>TaskFlow</Text>
                <Text style={styles.subtitulo}>Entre para ver suas tarefas</Text>

                <Text style={styles.rotulo}>E-mail</Text>
                <TextInput
                    style={styles.campo}
                    placeholder="seu@email.com"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                    editable={!carregando}
                />

                <Text style={styles.rotulo}>Senha</Text>
                {/* Caixa unificada com o ícone dentro */}
                <View style={styles.containerSenha}>
                    <TextInput
                        style={styles.inputSenhaInterno}
                        placeholder="Sua senha"
                        value={senha}
                        onChangeText={setSenha}
                        secureTextEntry={!mostrarSenha}
                        autoCapitalize="none"
                        editable={!carregando}
                    />
                    <Pressable
                        onPress={() => setMostrarSenha(!mostrarSenha)}
                        accessibilityRole="button"
                        accessibilityLabel={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
                        style={styles.botaoOlho}
                    >
                        <View style={styles.olhoContainer}>
                            {/* Formato amendoado do olho */}
                            <View style={styles.olhoPalpebra}>
                                {/* Íris e pupila */}
                                <View style={styles.olhoIris}>
                                    <View style={styles.olhoPupila} />
                                </View>
                            </View>
                            {/* Traço diagonal quando a senha estiver visível */}
                            {mostrarSenha && (
                                <View style={styles.olhoTracoBorda}>
                                    <View style={styles.olhoTraco} />
                                </View>
                            )}
                        </View>
                    </Pressable>
                </View>

                {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

                <Pressable
                    onPress={entrar}
                    disabled={carregando}
                    accessibilityRole="button"
                    style={({ pressed }) => [
                        styles.botao,
                        pressed && styles.botaoPressionado,
                    ]}
                >
                    {carregando ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Text style={styles.textoBotao}>Entrar</Text>
                    )}
                </Pressable>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },

    conteudo: {
        flex: 1,
        justifyContent: 'center',
        padding: 24,
    },

    logo: {
        width: 88,
        height: 88,
        alignSelf: 'center',
        marginBottom: 12,
    },

    titulo: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#003B95',
        textAlign: 'center',
    },

    subtitulo: {
        fontSize: 15,
        color: '#64748B',
        textAlign: 'center',
        marginBottom: 16,
    },

    rotulo: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#1E293B',
        marginTop: 16,
        marginBottom: 6,
    },

    campo: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 10,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 16,
    },

    containerSenha: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 10,
        paddingRight: 8,
    },

    inputSenhaInterno: {
        flex: 1,
        paddingHorizontal: 14,
        paddingVertical: 12,
        fontSize: 16,
    },

    botaoOlho: {
        padding: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },

    // Estilos que formam o ícone de olho realista sem dependências
    olhoContainer: {
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },

    olhoPalpebra: {
        width: 18,
        height: 18,
        borderTopLeftRadius: 14,
        borderBottomRightRadius: 14,
        borderTopRightRadius: 2,
        borderBottomLeftRadius: 2,
        borderWidth: 2,
        borderColor: '#64748B',
        transform: [{ rotate: '45deg' }],
        justifyContent: 'center',
        alignItems: 'center',
    },

    olhoIris: {
        width: 8,
        height: 8,
        borderRadius: 4,
        borderWidth: 1.8,
        borderColor: '#64748B',
        justifyContent: 'center',
        alignItems: 'center',
    },

    olhoPupila: {
        width: 2.5,
        height: 2.5,
        borderRadius: 1.5,
        backgroundColor: '#64748B',
    },

    olhoTracoBorda: {
        position: 'absolute',
        width: 24,
        height: 4,
        backgroundColor: '#FFFFFF', // Cria o recorte branco igual aos ícones de APK
        justifyContent: 'center',
        alignItems: 'center',
        transform: [{ rotate: '-45deg' }],
    },

    olhoTraco: {
        width: 22,
        height: 2,
        backgroundColor: '#64748B',
        borderRadius: 1,
    },

    erro: {
        color: '#B91C1C',
        marginTop: 12,
    },

    botao: {
        backgroundColor: '#0072CE',
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 24,
    },

    botaoPressionado: {
        backgroundColor: '#003B95',
    },

    textoBotao: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});