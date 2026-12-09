# READEME - fisiohomework

Projeto final da disciplina de Programação Full Stack, do Curso de Análise e Desenvolvimento de Sistemas (ADS), do Centro Universitário UniSenac-RS, em Porto Alegre.

Aplicação web em que o fisioterapeuta cadastra e acompanha seus pacientes. Cada fisioterapeuta vê apenas os próprios pacientes. A tela de exercícios consulta uma API externa (wger) com exercícios de reabilitação e treino.

## Aplicação publicada

- Front-end: https://fisio-homework.onrender.com
- API (back-end): https://fisiohomework-api.onrender.com

Atenção: o plano gratuito do Render coloca o back-end para dormir após 15 minutos sem uso. O primeiro acesso depois disso pode levar cerca de 1 minuto.

## Contas de demonstração

| Perfil | E-mail | Senha |
|---|---|---|
| Fisioterapeuta | dr.joliveira@email.com | admin123 |
| Fisioterapeuta | dr.mcosta@email.com | admin123 |
| Administrador | admin@email.com | admin123 |
| Paciente | ana.silva@email.com | senha123 |
| Paciente | carlos.souza@email.com | senha123 |
| Paciente | beatriz.santos@email.com | senha123 |

Use um fisioterapeuta para acessar a área de pacientes. A área de pacientes é restrita ao perfil de fisioterapeuta.

## Funcionalidades

- Login com autenticação JWT
- CRUD de pacientes (cadastrar, consultar, alterar e excluir)
- Cada fisioterapeuta acessa somente os próprios pacientes
- Tela de exercícios com dados da API externa wger, com paginação

## Tecnologias

- Front-end: React, Vite, Bootstrap 5
- Back-end: Node.js, Express 5
- Banco de dados: MySQL (mysql2), com TiDB Cloud na versão publicada
- Autenticação: JWT (jsonwebtoken) e bcryptjs para as senhas
- API externa: wger (https://wger.de/api/v2/)
- Deploy: Render (back-end e front-end) e TiDB Cloud (banco de dados)

## Estrutura do projeto

```
fisio_homework/
  package.json        dependências e script start do back-end
  backend/
    db.sql            script do banco de dados
    src/              app.js, config, routes, controllers, services, repositories, middlewares, utils
  frontend/           React + Vite
```

O back-end segue a arquitetura routes > controllers > services > repositories.

## Como executar localmente

Requisitos: Node.js e um MySQL local.

1. Clone o repositório e entre na pasta:
   ```
   git clone https://github.com/bwk73/fisio_homework.git
   cd fisio_homework
   ```
2. Importe o arquivo `backend/db.sql` no MySQL. Ele cria o banco `fisio_homework_bd`, as tabelas e os dados de teste.
3. Crie o arquivo `backend/.env` com o conteúdo abaixo, trocando pelos seus valores:
   ```
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=seu_usuario
   DB_PASSWORD=sua_senha
   DB_NAME=fisio_homework_bd
   JWT_SECRET=uma_chave_secreta_longa
   JWT_EXPIRES_IN=1h
   ```
   Para um banco na nuvem que exige SSL (como o TiDB), acrescente `DB_SSL=true`.
4. Instale as dependências e inicie o back-end (na raiz do projeto):
   ```
   npm install
   npm start
   ```
   A API sobe em http://localhost:3000.
5. Em outro terminal, inicie o front-end:
   ```
   cd frontend
   npm install
   npm run dev
   ```
   O site abre em http://localhost:5173.

Variáveis opcionais: `VITE_API_URL` (endereço da API usado pelo front, padrão http://localhost:3000) e `FRONTEND_URL` (endereço do front liberado no CORS do back-end, padrão http://localhost:5173).

## Rotas da API

- `GET /` e `GET /health`: verificação de funcionamento
- `GET /health/db`: verificação da conexão com o banco
- `POST /auth/register`, `POST /auth/login`, `GET /auth/me`: autenticação
- `POST /patients`, `GET /patients`, `GET /patients/:id`, `PUT /patients/:id`, `DELETE /patients/:id`: pacientes (somente perfil fisioterapeuta, exige token JWT)

## Trabalhos futuros

- Área do administrador
- Protocolos de exercícios por paciente, salvos no banco (o schema completo já está no `db.sql`)

## Integrantes

- Benjamin Wainer Kersz (GitHub: bwk73)