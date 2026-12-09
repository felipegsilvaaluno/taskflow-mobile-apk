import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// Instância do axios com o endereço da API (vem do .env)

const api = axios.create({
    baseURL: process.env.EXPO_PUBLIC_API_URL,
    timeout: 10000,
});

// Interceptor de requisição: roda antes de toda chamada sair

api.interceptors.request.use(async (config) => {
    const token = await SecureStore.getItemAsync('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Transforma qualquer erro do axios numa lista de mensagens

export function mensagensDeErro(erro) {
    const dados = erro.response?.data?.erro;
    // Sem resposta: sem internet, URL errada ou API fora do ar
    if (!dados) {
        return ['Não foi possível conectar à API.'];
    }
    // 400 da validação: uma mensagem por campo
    if (dados.detalhes) return dados.detalhes;
    // Demais erros (401, 404, 500...): a mensagem geral
    return [dados.mensagem];
}

export default api;