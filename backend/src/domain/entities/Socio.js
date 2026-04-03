class Socio {
  constructor({ nome, qualificacao = '' }) {
    this.nome = nome;
    this.qualificacao = qualificacao;
  }
}

module.exports = Socio;
