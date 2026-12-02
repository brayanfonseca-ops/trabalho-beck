const express = require("express");
const tarefasRouter = require("./routes/tarefas");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    mensagem: "API de tarefas funcionando!",
  });
});

app.use("/tarefas", tarefasRouter);

app.use((req, res) => {
  res.status(404).json({
    erro: "Rota não encontrada",
  });
});

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      erro: "Formato JSON inválido",
    });
  }

  const status =
    Number.isInteger(err.status) && err.status >= 400 && err.status < 500
      ? err.status
      : 500;

  if (status === 500) {
    console.error(err);
  }

  let mensagem = "Requisição inválida";
  if (status === 413) {
    mensagem = "Corpo da requisição muito grande";
  } else if (status === 415) {
    mensagem = "Tipo de conteúdo não suportado";
  } else if (status === 500) {
    mensagem = "Erro interno do servidor";
  }

  res.status(status).json({
    erro: mensagem,
  });
});

const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
