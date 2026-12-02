# API de Tarefas (CRUD)

API REST monolítica, pública e sem autenticação, desenvolvida com Node.js e Express. O código-fonte fica organizado na pasta `src/`, enquanto os dados permanecem em `data/`. O arquivo `data/tarefas.json` funciona como banco de dados local: a API carrega seus registros ao iniciar e grava nele as tarefas criadas, atualizadas ou excluídas.

## Requisitos

- Node.js e npm instalados.
- Thunder Client instalado no VS Code para executar os testes.

## Arquivos do projeto

- `src/server.js` configura o Express, o middleware JSON e o tratamento global de erros.
- `src/routes/tarefas.js` declara os endpoints de tarefas.
- `src/controllers/tarefasController.js` valida requisições e executa as operações CRUD.
- `data/tarefas.json` contém os registros do banco simulado e é atualizado pelas operações de escrita.
- `package.json` guarda o nome do projeto, o script de inicialização (`node src/server.js`) e as dependências.
- `package-lock.json` é gerado pelo npm e registra as versões exatas das dependências.

## Instalação e execução

Os comandos precisam ser executados na pasta do projeto, onde estão `package.json` e a pasta `src/`. Se o terminal estiver na pasta pai, entre no projeto:

```powershell
cd .\api-trabalhos
```

Depois execute:

```bash
npm install
npm start
```

O servidor ficará disponível em `http://localhost:3000`. Mantenha o terminal aberto enquanto testa a API.

## Rotas

| Método | Caminho | Descrição | Resposta de sucesso |
| --- | --- | --- | --- |
| `GET` | `/` | Verifica se a API está funcionando. | `200 OK` |
| `GET` | `/tarefas` | Lista todas as tarefas. | `200 OK` |
| `GET` | `/tarefas/:id` | Busca uma tarefa pelo ID. | `200 OK` |
| `POST` | `/tarefas` | Cria uma tarefa. | `201 Created` |
| `PUT` | `/tarefas/:id` | Atualiza uma tarefa pelo ID. | `200 OK` |
| `PATCH` | `/tarefas/:id` | Atualiza título e/ou descrição parcialmente. | `200 OK` |
| `DELETE` | `/tarefas/:id` | Remove uma tarefa pelo ID. | `200 OK` |

IDs devem ser inteiros positivos. `POST` e `PUT` exigem `titulo` e `descricao` como textos não vazios. `PATCH` exige ao menos um desses campos como texto não vazio e mantém os campos não enviados. Erros de validação e JSON malformado retornam `400 Bad Request`; tarefa ou rota inexistente retorna `404 Not Found`. Erros inesperados retornam `500 Internal Server Error` em JSON.

## Testes com Thunder Client

1. No VS Code, instale a extensão **Thunder Client** pela aba Extensions.
2. Inicie o servidor com `npm start`.
3. Abra Thunder Client, selecione **New Request**, escolha o método HTTP e informe a URL `http://localhost:3000` seguida do caminho da rota.
4. Para requisições com corpo, abra **Body**, escolha **JSON** e insira o conteúdo indicado abaixo.
5. Selecione **Send** e confira o status HTTP e a resposta.

Execute os testes nesta ordem:

### 1. Verificar a API

- Método: `GET`
- URL: `http://localhost:3000/`
- Esperado: `200 OK`

### 2. Listar tarefas

- Método: `GET`
- URL: `http://localhost:3000/tarefas`
- Esperado: `200 OK` e uma lista JSON com as cinco tarefas de exemplo.

### 3. Criar uma tarefa

- Método: `POST`
- URL: `http://localhost:3000/tarefas`
- Corpo JSON:

```json
{
  "titulo": "Estudar Express",
  "descricao": "Finalizar entrega da API"
}
```

- Esperado: `201 Created` e a tarefa criada. Anote o ID retornado para as próximas requisições.

### 4. Buscar a tarefa pelo ID

- Método: `GET`
- URL: `http://localhost:3000/tarefas/ID`

- Substitua `ID` pelo valor retornado ao criar a tarefa.
- Esperado: `200 OK` e os dados da tarefa.

### 5. Atualizar a tarefa

- Método: `PUT`
- URL: `http://localhost:3000/tarefas/ID`

- Substitua `ID` pelo valor retornado ao criar a tarefa.
- Corpo JSON:

```json
{
  "titulo": "Estudar Express e Node.js",
  "descricao": "Concluir e testar a API"
}
```

- Esperado: `200 OK` e a tarefa atualizada.

### 6. Atualizar parcialmente a tarefa

- Método: `PATCH`
- URL: `http://localhost:3000/tarefas/ID`
- Corpo JSON:

```json
{
  "descricao": "Atualização parcial sem alterar o título"
}
```

- Substitua `ID` pelo valor retornado ao criar a tarefa.
- Esperado: `200 OK`; o título permanece igual e somente a descrição muda.

### 7. Excluir a tarefa

- Método: `DELETE`
- URL: `http://localhost:3000/tarefas/ID`
- Substitua `ID` pelo valor retornado ao criar a tarefa.
- Esperado: `200 OK` e uma confirmação da exclusão.

### 8. Conferir respostas de erro

- Envie `GET http://localhost:3000/tarefas/abc`: esperado `400 Bad Request` por ID inválido.
- Envie `GET http://localhost:3000/tarefas/999`: esperado `404 Not Found` se esse ID não existir.
- Envie `POST http://localhost:3000/tarefas` com `{}` como corpo: esperado `400 Bad Request` por campos obrigatórios.
- Envie `PUT http://localhost:3000/tarefas/abc` com um corpo válido: esperado `400 Bad Request` por ID inválido.
- Envie `PATCH http://localhost:3000/tarefas/ID` com `{}`: esperado `400 Bad Request`, pois nenhum campo foi informado.
- Envie `POST http://localhost:3000/tarefas` com `titulo` numérico ou `descricao` vazia: esperado `400 Bad Request`.
- Para testar JSON malformado, envie uma requisição com `Content-Type: application/json` e corpo bruto inválido, por exemplo `{ "titulo":`: esperado `400 Bad Request`.
- Envie `GET http://localhost:3000/rota-inexistente`: esperado `404 Not Found` com mensagem JSON.

## Publicar no GitHub

1. No GitHub, crie um repositório novo e marque-o como **Public**. Para evitar conflitos, não inicialize o repositório com README, `.gitignore` ou licença.
2. Abra o terminal na pasta `api-trabalhos`. Se estiver na pasta pai, execute `cd .\api-trabalhos` primeiro. Substitua `SEU_USUARIO` e `NOME_DO_REPOSITORIO` pela sua conta e pelo nome do repositório:

```powershell
git init
git add .
git commit -m "Entrega API de tarefas"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git
git push -u origin main
```

3. Se o GitHub solicitar autenticação, conclua o login pelo navegador ou use um token de acesso pessoal; sua senha da conta não é aceita como senha Git.
4. Atualize a página do repositório no GitHub e confirme que `src/server.js`, `src/routes/tarefas.js`, `src/controllers/tarefasController.js`, `data/tarefas.json`, `package.json`, `package-lock.json`, `.gitignore` e `README.md` foram enviados. A pasta `node_modules/` é ignorada pelo Git.
