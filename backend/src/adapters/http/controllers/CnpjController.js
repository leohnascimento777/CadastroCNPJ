class CnpjController {
  /** @param {import('../../../application/use-cases/BuscarEmpresaPorCnpj')} buscarEmpresaPorCnpj */
  constructor(buscarEmpresaPorCnpj) {
    this.#buscarEmpresaPorCnpj = buscarEmpresaPorCnpj;
    this.buscar = this.buscar.bind(this);
  }

  #buscarEmpresaPorCnpj;

  async buscar(req, res, next) {
    try {
      const empresa = await this.#buscarEmpresaPorCnpj.execute(req.params.cnpj);
      res.json(this.#toResponse(empresa));
    } catch (error) {
      next(error);
    }
  }

  #toResponse(empresa) {
    return {
      cnpj: empresa.cnpj,
      razao_social: empresa.razao_social,
      nome_fantasia: empresa.nome_fantasia,
      endereco: empresa.endereco,
      situacao: empresa.situacao,
      cnae_principal: empresa.cnae_principal
        ? { codigo: empresa.cnae_principal.codigo, descricao: empresa.cnae_principal.descricao, elegivel: empresa.cnae_principal.elegivel }
        : null,
      cnaes_secundarios: empresa.cnaes_secundarios.map((c) => ({
        codigo: c.codigo,
        descricao: c.descricao,
      })),
      qsa: empresa.socios.map((s) => ({ nome: s.nome, qualificacao: s.qualificacao })),
      elegivel: empresa.elegivel,
      motivo_inelegibilidade: empresa.motivo_inelegibilidade,
    };
  }
}

module.exports = CnpjController;
