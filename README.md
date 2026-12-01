# Sistema Acadêmico DS II

Sistema de cadastro de alunos desenvolvido na disciplina de Desenvolvimento
de Software para Servidores II (Fatec São Roque). O frontend consome uma API
em Node.js que grava os dados em um banco MySQL.

## Funcionalidades

- Cadastro, listagem, edição e exclusão de alunos
- Validação dos dados e bloqueio de RA duplicado
- Mensagens de sucesso e erro na interface
- Dados persistidos no MySQL (continuam salvos depois de reiniciar o backend)

## Tecnologias

- Frontend: HTML, CSS e JavaScript (fetch)
- Backend: Node.js e Express
- Banco de dados: MySQL
- Pacotes: mysql2 e dotenv
- Testes da API: Insomnia

## Arquitetura

```
Frontend:  View -> Controller -> Service -> fetch()
Backend:   Router -> Controller -> Service -> Model / Repository -> MySQL
```

- Model: valida e normaliza os dados
- Service: aplica as regras de negócio
- Repository: executa os comandos SQL
- Controller: trata a requisição HTTP
- Router: define as rotas da API

## Estrutura do projeto

```
sistema-academico-ds2/
├── backend/
│   ├── src/
│   │   ├── config/        (conexão com o MySQL)
│   │   ├── controller/
│   │   ├── model/
│   │   ├── repository/
│   │   ├── routes/
│   │   ├── service/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── database/
│   └── schema.sql
├── docs/
│   ├── Evidencias/
│   └── insomnia/
├── frontend/
│   ├── css/
│   ├── js/
│   └── index.html
└── README.md
```

## Pré-requisitos

- Node.js
- MySQL Server em execução
- MySQL Workbench (ou outro cliente MySQL)
- Extensão Live Server do VS Code

## Como executar

### 1. Banco de dados

Abra o arquivo `database/schema.sql` no MySQL Workbench e execute o script
inteiro. Ele cria o banco `sistema_academico` e a tabela `alunos`.

### 2. Variáveis de ambiente

Dentro da pasta `backend`, copie o arquivo `.env.example` para `.env` e
preencha `DB_PASSWORD` com a senha do seu MySQL:

```
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=sistema_academico
DB_CONNECTION_LIMIT=10
```

### 3. Backend

```bash
cd backend
npm install
npm run dev
```

O terminal deve mostrar:

```
Conexão com o MySQL realizada com sucesso.
Servidor Express disponivel em http://localhost:3000
```

### 4. Frontend

Abra `frontend/index.html` com o Live Server.

## Endpoints

| Método | Endpoint | Finalidade | Status esperado |
|---|---|---|---|
| GET | /api/health | Verificar o servidor | 200 |
| GET | /api/alunos | Listar os alunos | 200 |
| GET | /api/alunos/:id | Consultar um aluno | 200 (404 se não existir) |
| POST | /api/alunos | Cadastrar um aluno | 201 (409 se o RA já existir) |
| PUT | /api/alunos/:id | Atualizar um aluno | 200 |
| DELETE | /api/alunos/:id | Excluir um aluno | 200 |

## Testes no Insomnia

A coleção exportada está em `docs/insomnia/`. Ela contém os testes de
verificar servidor, listar, buscar por ID, cadastrar, atualizar, excluir,
cadastro com RA duplicado (409) e busca de aluno inexistente (404).

## Evidências

### 1. Frontend
![Frontend](docs/Evidencias/01-frontend.png)

### 2. Edição
![Edição](docs/Evidencias/02-edicao.png)

### 3. Servidor e MySQL
![Servidor e MySQL](docs/Evidencias/03-servidor-mysql.png)

### 4. Cadastro no Insomnia
![Cadastro](docs/Evidencias/04-cadastro-insomnia.png)

### 5. Atualização no Insomnia
![Atualização](docs/Evidencias/05-atualizacao-insomnia.png)

### 6. Exclusão no Insomnia
![Exclusão](docs/Evidencias/06-exclusao-insomnia.png)

### 7. Banco de dados
![Banco de dados](docs/Evidencias/07-banco-dados.png)

### 8. Persistência
![Persistência](docs/Evidencias/08-persistencia.png)

## Persistência

Os alunos ficam gravados na tabela `alunos` do MySQL. Ao encerrar e iniciar o
backend novamente, os registros continuam disponíveis.

## Segurança

O arquivo `backend/.env`, que contém a senha do banco, não é enviado ao GitHub.
Ele está listado no `.gitignore`. O repositório traz apenas o modelo
`backend/.env.example`, sem senha.

## Autor

Raphael Guilherme Santos || 
Fatec São Roque, Desenvolvimento de Software para Servidores II
