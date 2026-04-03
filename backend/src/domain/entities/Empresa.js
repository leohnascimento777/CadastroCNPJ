class Empresa {
  constructor({ cnpj, razao_social, nome_fantasia, endereco, email, telefone, situacao, cnae_principal, cnaes_secundarios, socios }) {
    this.cnpj = cnpj;
    this.razao_social = razao_social;
    this.nome_fantasia = nome_fantasia || '';
    this.endereco = endereco || '';
    this.email = email || '';
    this.telefone = telefone || '';
    this.situacao = (situacao || '').toUpperCase();
    this.cnae_principal = cnae_principal || null;
    this.cnaes_secundarios = cnaes_secundarios || [];
    this.socios = socios || [];
  }

  get ativa() {
    return this.situacao === 'ATIVA';
  }

  get elegivel() {
    return this.ativa && this.cnae_principal?.elegivel === true;
  }

  get motivo_inelegibilidade() {
    if (!this.ativa) return 'Situação cadastral inativa';
    if (!this.cnae_principal?.elegivel) return 'CNAE não autorizado para cadastro';
    return null;
  }
}

module.exports = Empresa;
