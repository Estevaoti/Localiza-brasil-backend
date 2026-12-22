# Localiza Brasil — Backend

## Identificação

- Aluno: Estevão Enoque Israel de Melo Campelo
- Curso: Análise e Desenvolvimento de Sistemas
- Avaliação Final Individual
- Projeto: Localiza Brasil

## 1. Projeto

Este repositório contém o backend do aplicativo Localiza Brasil, desenvolvido utilizando Node.js, Express e MongoDB Atlas.

O servidor é responsável por receber, armazenar e disponibilizar registros que relacionam a localização geográfica do usuário aos dados oficiais dos municípios brasileiros obtidos pela API do IBGE.

## 2. Objetivo

Disponibilizar uma API REST que permita a comunicação entre o aplicativo mobile e o banco de dados, garantindo a persistência e a recuperação das informações geográficas.

## 3. Tecnologias utilizadas

- Node.js: execução do JavaScript no servidor.
- Express: criação das rotas HTTP.
- MongoDB Atlas: armazenamento de dados na nuvem.
- Mongoose: conexão, modelagem e validação dos dados.
- CORS: configuração do acesso à API por diferentes origens.
- Dotenv: gerenciamento de variáveis de ambiente.
- Crypto: comparação segura da chave de acesso.
- Render: hospedagem do servidor.
- GitHub: versionamento do código.

## 4. Estrutura do projeto

| Arquivo | Responsabilidade |
|---|---|
| server.js | Configuração do servidor, conexão, modelo de dados, segurança e rotas |
| package.json | Dependências e comandos de execução |
| .gitignore | Configuração dos arquivos ignorados pelo Git |
| README.md | Documentação do backend |

## 5. Banco de dados

Banco: Localiza-brasil

Coleção: Registros

Cada registro possui os seguintes campos:

| Campo | Tipo | Descrição |
|---|---|---|
| _id | ObjectId | Identificador único |
| estado | String | Estado identificado |
| municipio | String | Município identificado |
| codigoIBGE | Number | Código oficial do município |
| latitude | Number | Latitude geográfica |
| longitude | Number | Longitude geográfica |
| createdAt | Date | Data de criação |
| updatedAt | Date | Data de atualização |

Os campos geográficos e territoriais são obrigatórios.

A latitude e a longitude possuem validação de limites geográficos.

## 6. Rotas da API

| Método | Rota | Função |
|---|---|---|
| GET | / | Verificar o servidor e a conexão com o banco |
| POST | /registros | Cadastrar uma localização |
| GET | /registros | Consultar os registros armazenados |

As rotas de cadastro e consulta exigem uma chave de acesso.

## 7. Exemplo de cadastro

Método: POST

Endpoint: /registros

Cabeçalhos:

    Content-Type: application/json
    x-api-key: SUA_CHAVE_DE_ACESSO

Exemplo de corpo da requisição:

    {
      "estado": "Pernambuco",
      "municipio": "Recife",
      "codigoIBGE": 2611606,
      "latitude": -8.0476,
      "longitude": -34.8770
    }

Os dados acima são ilustrativos.

Após o cadastro, a API retorna o registro criado e o código HTTP 201.

## 8. Consulta de registros

Método: GET

Endpoint: /registros

Cabeçalho:

    x-api-key: SUA_CHAVE_DE_ACESSO

A API retorna os registros armazenados, organizados do mais recente para o mais antigo.

## 9. Respostas HTTP

| Código | Significado |
|---|---|
| 200 | Consulta realizada com sucesso |
| 201 | Registro criado com sucesso |
| 400 | Dados inválidos ou incompletos |
| 401 | Acesso não autorizado |
| 500 | Erro interno do servidor |

## 10. Como executar localmente

Pré-requisitos:

- Node.js.
- npm.
- Conta e banco de dados no MongoDB Atlas.

Clonar e instalar o projeto:

    git clone https://github.com/Estevaoti/Localiza-brasil-backend.git
    cd Localiza-brasil-backend
    npm install

Criar um arquivo .env na raiz do projeto com as seguintes variáveis:

    MONGODB_URI=SUA_STRING_DE_CONEXAO
    API_KEY=SUA_CHAVE_DE_ACESSO
    PORT=3000

Executar o servidor:

    npm start

Endereço local:

http://localhost:3000

## 11. Hospedagem no Render

O backend utiliza o Render como serviço de hospedagem.

Configuração do serviço:

- Repositório: Localiza-brasil-backend
- Ambiente: Node.js
- Build Command: npm install
- Start Command: npm start

Variáveis de ambiente necessárias:

- MONGODB_URI
- API_KEY

O Render disponibiliza automaticamente a variável PORT.

Endereço público:

https://localiza-brasil-backend.onrender.com

## 12. Segurança

As rotas que recebem e retornam registros são protegidas pelo cabeçalho x-api-key.

A chave recebida é comparada com a variável API_KEY configurada no servidor.

As credenciais do MongoDB e a chave de acesso devem permanecer nas variáveis de ambiente, sem exposição no GitHub.

A API também possui validação dos dados recebidos, limite para o tamanho das requisições e tratamento de erros.

A proteção utilizada é adequada à demonstração acadêmica, mas não substitui um sistema completo de autenticação individual.

## 13. Integração com o aplicativo

O aplicativo obtém a localização do usuário, consulta a API de Localidades do IBGE e envia os dados ao backend.

O servidor recebe os dados, realiza a validação e armazena o registro no MongoDB Atlas.

Posteriormente, o aplicativo consulta os registros e apresenta as informações na tela de histórico.

Repositório do aplicativo:

https://github.com/Estevaoti/Localiza-brasil-app

## 14. Melhorias planejadas

- Rota PUT para atualização de registros.
- Rota DELETE para exclusão de registros.
- Integração dessas operações com a interface mobile.

## 15. Autor

Estevão Enoque Israel de Melo Campelo

Projeto acadêmico individual de Análise e Desenvolvimento de Sistemas.
