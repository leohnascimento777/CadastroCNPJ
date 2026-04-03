require('dotenv').config();

const { createDbClient } = require('./src/infra/database/client');
const { createApp } = require('./src/adapters/http/app');

const LibSqlEmpresaRepository = require('./src/adapters/repositories/LibSqlEmpresaRepository');
const CnpjWsGateway = require('./src/adapters/gateways/CnpjWsGateway');

const BuscarEmpresaPorCnpj = require('./src/application/use-cases/BuscarEmpresaPorCnpj');
const CadastrarEmpresa = require('./src/application/use-cases/CadastrarEmpresa');
const ListarEmpresas = require('./src/application/use-cases/ListarEmpresas');

const CnpjController = require('./src/adapters/http/controllers/CnpjController');
const EmpresaController = require('./src/adapters/http/controllers/EmpresaController');

async function bootstrap() {
  // Infraestrutura
  const db = createDbClient();
  const empresaRepository = new LibSqlEmpresaRepository(db);
  await empresaRepository.init();

  const cnpjGateway = new CnpjWsGateway(process.env.CNPJ_API_URL);

  // Use Cases
  const buscarEmpresaPorCnpj = new BuscarEmpresaPorCnpj(cnpjGateway);
  const cadastrarEmpresa = new CadastrarEmpresa(empresaRepository);
  const listarEmpresas = new ListarEmpresas(empresaRepository);

  // Controllers (adapters primários)
  const cnpjController = new CnpjController(buscarEmpresaPorCnpj);
  const empresaController = new EmpresaController(cadastrarEmpresa, listarEmpresas);

  // App HTTP
  const app = createApp(cnpjController, empresaController);

  const port = process.env.PORT || 3001;
  app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
}

bootstrap().catch((err) => {
  console.error('Falha ao iniciar o servidor:', err);
  process.exit(1);
});
