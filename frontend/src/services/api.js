import axios from 'axios';

const api = axios.create({
  baseURL: '',
  timeout: 15000,
});

export async function buscarCnpj(cnpj) {
  const cnpjLimpo = cnpj.replace(/\D/g, '');
  const { data } = await api.get(`/cnpj/${cnpjLimpo}`);
  return data;
}

export async function salvarEmpresa(payload) {
  const { data } = await api.post('/empresa', payload);
  return data;
}
