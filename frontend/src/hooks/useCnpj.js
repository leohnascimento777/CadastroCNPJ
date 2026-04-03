import { useState, useRef } from 'react';
import { buscarCnpj } from '../services/api';

export function useCnpj(setForm) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [cnaeInvalido, setCnaeInvalido] = useState(false);
  const [motivoInelegibilidade, setMotivoInelegibilidade] = useState('');
  const debounceRef = useRef(null);

  function handleCnpjChange(value) {
    const digits = value.replace(/\D/g, '');
    setError('');
    setCnaeInvalido(false);
    setMotivoInelegibilidade('');

    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (digits.length === 14) {
      debounceRef.current = setTimeout(async () => {
        setLoading(true);
        setError('');
        try {
          const dados = await buscarCnpj(digits);
          setForm((prev) => ({
            ...prev,
            razao_social: dados.razao_social || '',
            nome_fantasia: dados.nome_fantasia || '',
            endereco: dados.endereco || '',
            situacao: dados.situacao || '',
            cnae_principal: dados.cnae_principal || null,
            cnaes_secundarios: dados.cnaes_secundarios || [],
            socios: dados.qsa || [],
          }));

          if (!dados.elegivel) {
            setCnaeInvalido(true);
            setMotivoInelegibilidade(dados.motivo_inelegibilidade || 'Empresa não elegível para cadastro');
          }
        } catch (err) {
          const msg = err.response?.data?.error || 'Não foi possível consultar o CNPJ.';
          setError(msg);
        } finally {
          setLoading(false);
        }
      }, 500);
    }
  }

  return { loading, error, cnaeInvalido, motivoInelegibilidade, handleCnpjChange };
}
