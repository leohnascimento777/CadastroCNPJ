# Onboarding de Empresas

Aplicação fullstack para onboarding de empresas via CNPJ.

## Stack

- **Backend:** Node.js + Express + SQLite (libSQL)
- **Frontend:** React + Vite

## Estrutura

```
onboarding-empresas/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   └── database/
│   ├── .env
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   └── hooks/
    └── vite.config.js
```

## Como rodar

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

O servidor sobe em `http://localhost:3001`.

### 2. Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

A aplicação fica disponível em `http://localhost:3000`.

## Endpoints da API

### `GET /cnpj/:cnpj`

Consulta dados de uma empresa pelo CNPJ na API pública [publica.cnpj.ws](https://publica.cnpj.ws).

**Resposta:**
```json
{
  "cnpj": "00000000000191",
  "razao_social": "BANCO DO BRASIL SA",
  "nome_fantasia": "BANCO DO BRASIL",
  "endereco": "SBS Quadra 1, S/N, BLOCO G, BRASILIA, DF, 70073901",
  "situacao": "ATIVA"
}
```

### `POST /empresa`

Salva os dados de uma empresa no banco.

**Body:**
```json
{
  "cnpj": "00000000000191",
  "razao_social": "BANCO DO BRASIL SA",
  "nome_fantasia": "BANCO DO BRASIL",
  "endereco": "SBS Quadra 1, S/N",
  "email": "contato@bb.com.br",
  "telefone": "(61) 3493-9999",
  "situacao": "ATIVA"
}
```

### `GET /empresa`

Lista todas as empresas cadastradas.

## Variáveis de ambiente

Crie um arquivo `.env` no diretório `backend/` com:

```env
PORT=3001
CNPJ_API_URL=https://publica.cnpj.ws/cnpj
NODE_ENV=development
```

## Observações

- O banco SQLite é criado automaticamente em `backend/data/empresas.db`.
- O Vite faz proxy automático das rotas `/cnpj` e `/empresa` para o backend em desenvolvimento.
- A API pública de CNPJ tem limite de requisições; caso retorne erro 429, aguarde alguns segundos.
