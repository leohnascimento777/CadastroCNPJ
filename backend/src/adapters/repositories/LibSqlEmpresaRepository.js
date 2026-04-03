const IEmpresaRepository = require('../../application/ports/IEmpresaRepository');

class LibSqlEmpresaRepository extends IEmpresaRepository {
  /** @param {import('@libsql/client').Client} db */
  constructor(db) {
    super();
    this.#db = db;
  }

  #db;

  async init() {
    await this.#db.execute(`
      CREATE TABLE IF NOT EXISTS empresas (
        id            INTEGER PRIMARY KEY AUTOINCREMENT,
        cnpj          TEXT NOT NULL UNIQUE,
        razao_social  TEXT NOT NULL,
        nome_fantasia TEXT,
        endereco      TEXT,
        email         TEXT,
        telefone      TEXT,
        situacao      TEXT,
        cnae_principal TEXT,
        created_at    DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await this.#db.execute(`
      CREATE TABLE IF NOT EXISTS socios (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        empresa_id  INTEGER NOT NULL,
        nome        TEXT NOT NULL,
        qualificacao TEXT,
        FOREIGN KEY (empresa_id) REFERENCES empresas(id) ON DELETE CASCADE
      )
    `);
  }

  async salvar({ cnpj, razao_social, nome_fantasia, endereco, email, telefone, situacao, cnae_principal, socios = [] }) {
    const cnaeStr = cnae_principal?.codigo ?? cnae_principal ?? null;
    const existing = await this.#findByCnpj(cnpj);

    const empresaId = existing
      ? await this.#update({ cnpj, razao_social, nome_fantasia, endereco, email, telefone, situacao, cnaeStr, id: existing.id })
      : await this.#insert({ cnpj, razao_social, nome_fantasia, endereco, email, telefone, situacao, cnaeStr });

    await this.#replaceSocios(empresaId, socios);

    return { id: empresaId, updated: Boolean(existing) };
  }

  async listar() {
    const result = await this.#db.execute('SELECT * FROM empresas ORDER BY created_at DESC');
    return result.rows;
  }

  async #findByCnpj(cnpj) {
    const result = await this.#db.execute({
      sql: 'SELECT id FROM empresas WHERE cnpj = ?',
      args: [cnpj],
    });
    return result.rows[0] ?? null;
  }

  async #insert({ cnpj, razao_social, nome_fantasia, endereco, email, telefone, situacao, cnaeStr }) {
    const result = await this.#db.execute({
      sql: `INSERT INTO empresas (cnpj, razao_social, nome_fantasia, endereco, email, telefone, situacao, cnae_principal)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [cnpj, razao_social, nome_fantasia || null, endereco || null, email || null, telefone || null, situacao || null, cnaeStr],
    });
    return Number(result.lastInsertRowid);
  }

  async #update({ id, cnpj, razao_social, nome_fantasia, endereco, email, telefone, situacao, cnaeStr }) {
    await this.#db.execute({
      sql: `UPDATE empresas
            SET razao_social = ?, nome_fantasia = ?, endereco = ?, email = ?, telefone = ?, situacao = ?, cnae_principal = ?
            WHERE cnpj = ?`,
      args: [razao_social, nome_fantasia || null, endereco || null, email || null, telefone || null, situacao || null, cnaeStr, cnpj],
    });
    return Number(id);
  }

  async #replaceSocios(empresaId, socios) {
    await this.#db.execute({ sql: 'DELETE FROM socios WHERE empresa_id = ?', args: [empresaId] });

    for (const socio of socios) {
      if (!socio?.nome) continue;
      await this.#db.execute({
        sql: 'INSERT INTO socios (empresa_id, nome, qualificacao) VALUES (?, ?, ?)',
        args: [empresaId, socio.nome, socio.qualificacao || null],
      });
    }
  }
}

module.exports = LibSqlEmpresaRepository;
