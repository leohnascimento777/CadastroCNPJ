class EmpresaController {
  /**
   * @param {import('../../../application/use-cases/CadastrarEmpresa')} cadastrarEmpresa
   * @param {import('../../../application/use-cases/ListarEmpresas')} listarEmpresas
   */
  constructor(cadastrarEmpresa, listarEmpresas) {
    this.#cadastrarEmpresa = cadastrarEmpresa;
    this.#listarEmpresas = listarEmpresas;
    this.criar = this.criar.bind(this);
    this.listar = this.listar.bind(this);
  }

  #cadastrarEmpresa;
  #listarEmpresas;

  async criar(req, res, next) {
    try {
      const result = await this.#cadastrarEmpresa.execute(req.body);
      const status = result.updated ? 200 : 201;
      const message = result.updated ? 'Empresa atualizada com sucesso' : 'Empresa cadastrada com sucesso';
      res.status(status).json({ message, id: result.id });
    } catch (error) {
      next(error);
    }
  }

  async listar(req, res, next) {
    try {
      const empresas = await this.#listarEmpresas.execute();
      res.json(empresas);
    } catch (error) {
      next(error);
    }
  }
}

module.exports = EmpresaController;
