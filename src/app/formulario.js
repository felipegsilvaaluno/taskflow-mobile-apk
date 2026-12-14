import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Picker } from '@react-native-picker/picker';
import api, { mensagensDeErro } from '../api';
import { useAuth } from '../contextos/AuthContext';
import SeletorOpcoes from './componentes/SeletorOpcoes';

// As três colunas do kanban, com o texto que aparece no app
const SITUACOES = [
    { valor: 'afazer', texto: 'A fazer' },
    { valor: 'andamento', texto: 'Em andamento' },
    { valor: 'concluido', texto: 'Concluída' },
];

// Sem id: cria uma tarefa. Com id (/formulario?id=7): edita
export default function Formulario() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { usuario } = useAuth();
    const editando = !!id;

    // Os campos da tarefa
    const [texto, setTexto] = useState('');
    const [idPrioridade, setIdPrioridade] = useState(2);
    const [usuarioId, setUsuarioId] = useState(usuario?.id);
    const [projetoId, setProjetoId] = useState(null);
    const [coluna, setColuna] = useState('afazer');

    // As listas que vêm da API
    const [prioridades, setPrioridades] = useState([]);
    const [usuarios, setUsuarios] = useState([]);
    const [projetos, setProjetos] = useState([]);

    const [carregando, setCarregando] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [erros, setErros] = useState([]);

    // Busca as listas e, na edição, a própria tarefa
    useEffect(() => {
        async function carregarDados() {
            try {
                const [rPrioridades, rUsuarios, rProjetos] = await Promise.all([
                    api.get('/prioridades'),
                    api.get('/usuarios'),
                    api.get('/projetos'),
                ]);

                setPrioridades(rPrioridades.data);
                setUsuarios(rUsuarios.data);
                setProjetos(rProjetos.data);
                setProjetoId(rProjetos.data[0]?.id);

                if (editando) {
                    const resposta = await api.get(`/tarefas/${id}`);
                    const tarefa = resposta.data;
                    setTexto(tarefa.texto);
                    setIdPrioridade(tarefa.idprioridade);
                    setUsuarioId(tarefa.usuario_id);
                    setProjetoId(tarefa.projeto_id);
                    setColuna(tarefa.coluna);
                }
            } catch (e) {
                setErros(mensagensDeErro(e));
            } finally {
                setCarregando(false);
            }
        }
        carregarDados();
    }, [id, editando]);

    async function salvar() {
        setErros([]);
        setSalvando(true);

        const dados = {
            texto: texto.trim(),
            coluna,
            id_prioridade: idPrioridade,
            usuario_id: usuarioId,
            projeto_id: projetoId,
        };

        try {
            if (editando) {
                await api.put(`/tarefas/${id}`, dados);
            } else {
                await api.post('/tarefas', dados);
            }
            router.back();
        } catch (e) {
            setErros(mensagensDeErro(e));
        } finally {
            setSalvando(false);
        }
    } // <-- A função salvar() precisa fechar aqui!

    if (carregando) {
        return (
            <View style={styles.centro}>
                <ActivityIndicator size="large" color="#1B5E9A" />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.tela} edges={['bottom']}>
            <Stack.Screen
                options={{ title: editando ? 'Editar tarefa' : 'Nova tarefa' }}
            />
            <ScrollView
                contentContainerStyle={styles.conteudo}
                keyboardShouldPersistTaps="handled"
            >
                <Text style={styles.rotulo}>Tarefa</Text>
                <TextInput
                    style={styles.campoTexto}
                    value={texto}
                    onChangeText={setTexto}
                    placeholder="Descreva a tarefa"
                    multiline
                />

                <Text style={styles.rotulo}>Responsável</Text>
                <View style={styles.caixaPicker}>
                    <Picker selectedValue={usuarioId} onValueChange={setUsuarioId}>
                        {usuarios.map((u) => (
                            <Picker.Item key={u.id} label={u.nome} value={u.id} />
                        ))}
                    </Picker>
                </View>

                <Text style={styles.rotulo}>Projeto</Text>
                <View style={styles.caixaPicker}>
                    <Picker selectedValue={projetoId} onValueChange={setProjetoId}>
                        {projetos.map((p) => (
                            <Picker.Item key={p.id} label={p.nome} value={p.id} />
                        ))}
                    </Picker>
                </View>

                <SeletorOpcoes
                    rotulo="Prioridade"
                    opcoes={prioridades.map((p) => ({
                        valor: p.id,
                        texto: p.descricao,
                    }))}
                    valor={idPrioridade}
                    onMudar={setIdPrioridade}
                />

                <SeletorOpcoes
                    rotulo="Situação"
                    opcoes={SITUACOES}
                    valor={coluna}
                    onMudar={setColuna}
                />

                {erros.length > 0 && (
                    <View style={styles.caixaErros}>
                        {erros.map((mensagem, i) => (
                            <Text key={i} style={styles.erro}>
                                - {mensagem}
                            </Text>
                        ))}
                    </View>
                )}

                <Pressable
                    onPress={salvar}
                    disabled={salvando}
                    accessibilityRole="button"
                    style={({ pressed }) => [
                        styles.botao,
                        pressed && styles.botaoPressionado,
                    ]}
                >
                    {salvando ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Text style={styles.textoBotao}>Salvar</Text>
                    )}
                </Pressable>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    centro: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
    },
    conteudo: {
        padding: 16,
    },
    rotulo: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#1E293B',
        marginBottom: 8,
    },
    campoTexto: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 10,
        padding: 12,
        fontSize: 16,
        minHeight: 80,
        textAlignVertical: 'top',
        marginBottom: 16,
    },
    caixaPicker: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 10,
        marginBottom: 16,
    },
    caixaErros: {
        backgroundColor: '#FEF2F2',
        borderRadius: 10,
        padding: 12,
        marginBottom: 16,
        gap: 4,
    },
    erro: {
        color: '#B91C1C',
    },
    botao: {
        backgroundColor: '#1B5E9A',
        borderRadius: 10,
        paddingVertical: 14,
        alignItems: 'center',
    },
    botaoPressionado: {
        backgroundColor: '#164A7A',
    },
    textoBotao: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});