const axios = require('axios');
const ICnpjGateway = require('../../application/ports/ICnpjGateway');
const Empresa = require('../../domain/entities/Empresa');
const Socio = require('../../domain/entities/Socio');
const Cnae = require('../../domain/value-objects/Cnae');
const CnpjNaoEncontradoError = require('../../domain/errors/CnpjNaoEncontradoError');
const DomainError = require('../../domain/errors/DomainError');

class CnpjWsGateway extends ICnpjGateway {
  #baseUrl;

  constructor(baseUrl = 'https://publica.cnpj.ws/cnpj') {
    super();
    this.#baseUrl = baseUrl;
  }

  async buscar(cnpj) {
    const data = await this.#fetch(cnpj);
    return this.#toEmpresa(data);
  }

  async #fetch(cnpj) {
    try {
      const response = await axios.get(`${this.#baseUrl}/${cnpj}`, { timeout: 10000 });
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) throw new CnpjNaoEncontradoError();
      if (error.response?.status === 429) throw new DomainError('Limite de consultas atingido. Tente novamente em instantes.', 429);
      throw new DomainError('Erro ao consultar CNPJ. Tente novamente.', 503);
    }
  }

  #toEmpresa(data) {
    return new Empresa({
      cnpj: data.estabelecimento?.cnpj?.replace(/\D/g, '') ?? '',
      razao_social: data.razao_social ?? '',
      nome_fantasia: data.estabelecimento?.nome_fantasia ?? '',
      endereco: this.#buildEndereco(data),
      situacao: data.estabelecimento?.situacao_cadastral ?? '',
      cnae_principal: this.#toCnae(data.estabelecimento?.atividade_principal),
      cnaes_secundarios: (data.estabelecimento?.atividades_secundarias ?? []).map(this.#toCnae),
      socios: (data.socios ?? []).map(this.#toSocio),
    });
  }

  #buildEndereco(data) {
    return [
      data.estabelecimento?.logradouro,
      data.estabelecimento?.numero,
      data.estabelecimento?.complemento,
      data.estabelecimento?.bairro,
      data.estabelecimento?.cidade?.nome,
      data.estabelecimento?.estado?.sigla,
      data.estabelecimento?.cep,
    ].filter(Boolean).join(', ');
  }

  #toCnae(cnae) {
    if (!cnae) return null;
    return new Cnae(cnae.id, cnae.descricao);
  }

  #toSocio(s) {
    return new Socio({
      nome: s.nome ?? '',
      qualificacao: s.qualificacao_socio?.descricao ?? s.qualificacao?.descricao ?? '',
    });
  }
}

module.exports = CnpjWsGateway;
