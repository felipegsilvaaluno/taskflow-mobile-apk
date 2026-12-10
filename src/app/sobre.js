import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Sobre() {
    return (
        <SafeAreaView style={styles.tela} edges={['bottom']}>
            <View style={styles.conteudo}>
                <View style={styles.card}>
                    <Text style={styles.titulo}>TaskFlow Mobile</Text>
                    <Text style={styles.subtitulo}>Versão 1.0.0</Text>
                    <Text style={styles.descricao}>
                        Aplicativo para gerenciamento de tarefas e projetos, desenvolvido com React Native e Expo Router.
                    </Text>
                </View>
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
        padding: 24,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 10,
        padding: 20,
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1E293B',
    },
    subtitulo: {
        fontSize: 14,
        color: '#64748B',
        marginTop: 4,
        marginBottom: 16,
    },
    descricao: {
        fontSize: 16,
        color: '#334155',
        lineHeight: 24,
    },
});