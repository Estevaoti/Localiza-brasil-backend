# Localiza Brasil — Backend

Meu nome é Estevão Enoque Israel de Melo Campelo, aluno de Análise e Desenvolvimento de Sistemas (ADS). Este backend faz parte do meu projeto individual Localiza Brasil, desenvolvido para a avaliação final/recuperação.

## Para que serve o backend?

O aplicativo identifica uma localização pelo GPS e consulta o IBGE para encontrar o código oficial do município. O backend recebe essas informações, guarda no banco de dados e permite consultar, alterar ou excluir os registros depois.

A API está hospedada no Render e o banco de dados fica no MongoDB Atlas. Dessa forma, o aplicativo consegue acessar os registros pela internet.

## Tecnologias utilizadas

- Node.js: execução do backend.
- Express: criação das rotas da API.
- Mongoose: comunicação com o MongoDB.
- MongoDB Atlas: armazenamento dos registros.
- Render: hospedagem da API.
- CORS e dotenv: configuração do acesso e das variáveis de ambiente.

## Organização dos arquivos

| Arquivo | Para que serve |
| --- | --- |
| server.js | Conexão com o banco, modelo de dados, proteção e rotas |
| package.json | Dependências e configuração do Node.js |
| README.md | Explicação de como o projeto funciona |

## O que é salvo no banco?

O aplicativo envia estes cinco dados de cada localização:

| Campo | Tipo | Informação |
| --- | --- | --- |
| estado | String | Estado |
| municipio | String | Nome do município |
| codigoIBGE | Number | Código oficial do IBGE |
| latitude | Number | Latitude |
| longitude | Number | Longitude |

Os registros possuem um identificador próprio (_id), usado para editar ou excluir um registro específico.

## Rotas da API (CRUD)

| Método | Rota | O que faz |
| --- | --- | --- |
| GET | / | Verifica se a API está funcionando |
| POST | /registros | Cadastra uma localização |
| GET | /registros | Consulta os registros salvos |
| PUT | /registros/:id | Atualiza um registro |
| DELETE | /registros/:id | Exclui um registro |

A rota inicial é pública. As rotas de registros precisam da chave de acesso no cabeçalho x-api-key.

## Como testar pelo navegador

Usei o [Hoppscotch](https://hoppscotch.io/) para fazer os testes, sem precisar instalar programas.

1. Abra https://localiza-brasil-backend.onrender.com/ para verificar a API.
2. No Hoppscotch, selecione POST e use a URL https://localiza-brasil-backend.onrender.com/registros.
3. Na aba Cabeçalhos, informe Content-Type com o valor application/json e x-api-key com a chave configurada no Render.
4. Na aba Corpo, escolha o formato JSON e envie um exemplo como este (coordenadas ilustrativas):

```json
{
  "estado": "Pernambuco",
  "municipio": "Recife",
  "codigoIBGE": 2611606,
  "latitude": -8.0476,
  "longitude": -34.8770
}
```

5. Para consultar, troque o método para GET e mantenha a chave.
6. Para editar, use PUT em /registros/ID_DO_REGISTRO, enviando os dados atualizados no JSON.
7. Para excluir, use DELETE em /registros/ID_DO_REGISTRO. Faça isso apenas com o registro de teste.

## Como configurar e executar

### Pelo Render (sem terminal local)

1. Acesse o serviço do backend no [Render](https://render.com/), já conectado ao GitHub.
2. Na área Environment, confira a variável de conexão do MongoDB e a API_KEY. Não divulgue seus valores.
3. Faça o deploy da branch main, mantendo as configurações de build e start do serviço.
4. Aguarde o serviço ficar disponível e abra a URL da API.
5. Use a mesma API_KEY na tela Configurações do aplicativo.

### Execução local (outra opção)

Para executar em um computador com Node.js e npm instalados:

```bash
git clone https://github.com/Estevaoti/Localiza-brasil-backend.git
cd Localiza-brasil-backend
npm install
```

Crie um arquivo .env privado com a conexão do MongoDB Atlas, a API_KEY e a porta. Exemplo (valores fictícios):

```dotenv
MONGO_URI=mongodb+srv://USUARIO:SENHA@CLUSTER/Localiza-brasil
API_KEY=SUA_CHAVE_PRIVADA
PORT=3000
```

O nome da variável do MongoDB deve ser igual ao usado no server.js. Se o código usar MONGODB_URI, utilize esse nome em vez de MONGO_URI.

Inicie o servidor:

```bash
node server.js
```

Acesse http://localhost:3000 para testar. Para usar o backend pela internet no aplicativo, mantenha a URL do Render.

## Cuidados

A chave de acesso e as credenciais do MongoDB não devem ser publicadas no GitHub. A chave é compartilhada neste projeto acadêmico e não funciona como um sistema de login individual, então use somente dados próprios ou de teste.

O Render pode levar alguns segundos para responder depois de um período sem uso. Se uma gravação demorar, confira os registros antes de tentar novamente.

## Links

- [Repositório do aplicativo](https://github.com/Estevaoti/Localiza-brasil-app)
- [API publicada](https://localiza-brasil-backend.onrender.com/)
- [Documentação do IBGE](https://servicodados.ibge.gov.br/api/docs/)
