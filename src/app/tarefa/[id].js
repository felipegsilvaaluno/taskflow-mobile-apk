import { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import {
    Stack,
    useFocusEffect,
    useLocalSearchParams,
    useRouter,
} from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import api, { mensagensDeErro } from '../../api';

export default function DetalheTarefa() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const [tarefa, setTarefa] = useState(null);
    const [erro, setErro] = useState('');

    // Busca a tarefa sempre que a tela ganha o foco
    // (ao abrir e ao voltar do formulário de edição)
    useFocusEffect(
        useCallback(() => {
            async function carregarTarefa() {
                try {
                    const resposta = await api.get(`/tarefas/${id}`);
                    setTarefa(resposta.data);
                } catch (e) {
                    setErro(mensagensDeErro(e).join('\n'));
                }
            }
            carregarTarefa();
        }, [id])
    );

    // Pergunta antes de excluir
    function confirmarExclusao() {
        Alert.alert('Excluir tarefa', 'Deseja mesmo excluir esta tarefa?', [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Excluir', style: 'destructive', onPress: excluir },
        ]);
    }

    async function excluir() {
        try {
            await api.delete(`/tarefas/${id}`);
            router.back();
        } catch (e) {
            setErro(mensagensDeErro(e).join('\n'));
        }
    }

    return (
        <SafeAreaView style={styles.tela} edges={['bottom']}>
            <Stack.Screen options={{ title: tarefa?.texto || 'Tarefa' }} />
            <View style={styles.conteudo}>
                {tarefa === null && erro === '' && (
                    <ActivityIndicator size="large" color="#1B5E9A" />
                )}
                {erro !== '' && <Text style={styles.erro}>{erro}</Text>}
                {tarefa !== null && (
                    <View style={styles.card}>
                        <View
                            style={[
                                styles.faixa,
                                { backgroundColor: tarefa.prioridade_cor },
                            ]}
                        />
                        <View style={styles.cardConteudo}>
                            <Text style={styles.titulo}>{tarefa.texto}</Text>
                            <Text style={styles.rotulo}>Prioridade</Text>
                            <Text style={{ color: tarefa.prioridade_cor }}>
                                ● {tarefa.prioridade}
                            </Text>
                            <Text style={styles.rotulo}>Projeto</Text>
                            <Text style={styles.valor}>{tarefa.projeto}</Text>
                            <Text style={styles.rotulo}>Responsável</Text>
                            <Text style={styles.valor}>{tarefa.usuario}</Text>
                            <Text style={styles.rotulo}>Situação</Text>
                            <Text style={styles.valor}>
                                {tarefa.concluida_em ? 'Concluída' : 'Pendente'}
                            </Text>
                        </View>
                    </View>
                )}

                {tarefa !== null && (
                    <View style={styles.acoes}>
                        <Pressable
                            onPress={() => router.push(`/formulario?id=${id}`)}
                            accessibilityRole="button"
                            style={[styles.botaoAcao, styles.botaoEditar]}
                        >
                            <Text style={styles.textoEditar}>Editar</Text>
                        </Pressable>
                        <Pressable
                            onPress={confirmarExclusao}
                            accessibilityRole="button"
                            style={[styles.botaoAcao, styles.botaoExcluir]}
                        >
                            <Text style={styles.textoExcluir}>Excluir</Text>
                        </Pressable>
                    </View>
                )}
            </View>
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
        padding: 16,
    },
    erro: {
        color: '#B91C1C',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 10,
        overflow: 'hidden',
    },
    faixa: {
        height: 6,
    },
    cardConteudo: {
        padding: 16,
    },
    titulo: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1E293B',
        marginBottom: 8,
    },
    rotulo: {
        fontSize: 13,
        fontWeight: 'bold',
        color: '#64748B',
        marginTop: 12,
    },
    valor: {
        fontSize: 16,
        color: '#1E293B',
    },
    acoes: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 16,
    },
    botaoAcao: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    botaoEditar: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#1B5E9A',
    },
    textoEditar: {
        color: '#1B5E9A',
        fontSize: 16,
        fontWeight: 'bold',
    },
    botaoExcluir: {
        backgroundColor: '#DC2626',
    },
    textoExcluir: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});