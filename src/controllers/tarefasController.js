const fs = require("node:fs");
const path = require("node:path");

const arquivoTarefas = path.join(__dirname, "..", "..", "data", "tarefas.json");

function carregarTarefas() {
  const registros = JSON.parse(fs.readFileSync(arquivoTarefas, "utf8"));

  if (
    !Array.isArray(registros) ||
    registros.some(
      (tarefa) =>
        !tarefa ||
        !Number.isSafeInteger(tarefa.id) ||
        tarefa.id <= 0 ||
        typeof tarefa.titulo !== "string" ||
        typeof tarefa.descricao !== "string"
    )
  ) {
    throw new Error("O arquivo data/tarefas.json contém dados inválidos");
  }

  return registros;
}

function salvarTarefas(registros) {
  fs.writeFileSync(arquivoTarefas, `${JSON.stringify(registros, null, 2)}\n`);
}

let tarefas = carregarTarefas();
let proximoId =
  tarefas.reduce((maiorId, tarefa) => Math.max(maiorId, tarefa.id), 0) + 1;

function obterIdValido(valor) {
  if (typeof valor !== "string" || !/^[1-9]\d*$/.test(valor)) {
    return null;
  }

  const id = Number(valor);
  return Number.isSafeInteger(id) ? id : null;
}

function corpoDeTarefaValido(corpo) {
  if (!corpo || typeof corpo !== "object" || Array.isArray(corpo)) {
    return false;
  }

  return (
    typeof corpo.titulo === "string" &&
    corpo.titulo.trim() !== "" &&
    typeof corpo.descricao === "string" &&
    corpo.descricao.trim() !== ""
  );
}

function corpoParcialValido(corpo) {
  if (!corpo || typeof corpo !== "object" || Array.isArray(corpo)) {
    return false;
  }

  const campos = Object.keys(corpo);
  const camposPermitidos = ["titulo", "descricao"];

  return (
    campos.length > 0 &&
    campos.every(
      (campo) =>
        camposPermitidos.includes(campo) &&
        typeof corpo[campo] === "string" &&
        corpo[campo].trim() !== ""
    )
  );
}

function obterTarefaExistente(id, res) {
  const indice = tarefas.findIndex((tarefa) => tarefa.id === id);

  if (indice === -1) {
    res.status(404).json({
      erro: "Tarefa não encontrada",
    });
    return null;
  }

  return indice;
}

function listar(req, res) {
  res.status(200).json(tarefas);
}

function buscarPorId(req, res) {
  const id = obterIdValido(req.params.id);

  if (id === null) {
    return res.status(400).json({
      erro: "ID inválido",
    });
  }

  const indice = obterTarefaExistente(id, res);
  if (indice === null) {
    return;
  }

  res.status(200).json(tarefas[indice]);
}

function criar(req, res) {
  if (!corpoDeTarefaValido(req.body)) {
    return res.status(400).json({
      erro: "Título e descrição são obrigatórios",
    });
  }

  const novaTarefa = {
    id: proximoId,
    titulo: req.body.titulo.trim(),
    descricao: req.body.descricao.trim(),
  };

  const tarefasAtualizadas = [...tarefas, novaTarefa];
  salvarTarefas(tarefasAtualizadas);
  tarefas = tarefasAtualizadas;
  proximoId++;

  res.status(201).json(novaTarefa);
}

function atualizar(req, res, parcial) {
  const id = obterIdValido(req.params.id);

  if (id === null) {
    return res.status(400).json({
      erro: "ID inválido",
    });
  }

  const corpoValido = parcial
    ? corpoParcialValido(req.body)
    : corpoDeTarefaValido(req.body);

  if (!corpoValido) {
    return res.status(400).json({
      erro: parcial
        ? "Informe título ou descrição válidos para atualizar"
        : "Título e descrição são obrigatórios",
    });
  }

  const indice = obterTarefaExistente(id, res);
  if (indice === null) {
    return;
  }

  const tarefaAtualizada = parcial
    ? { ...tarefas[indice] }
    : {
        id,
        titulo: req.body.titulo.trim(),
        descricao: req.body.descricao.trim(),
      };

  if (parcial) {
    for (const campo of Object.keys(req.body)) {
      tarefaAtualizada[campo] = req.body[campo].trim();
    }
  }

  const tarefasAtualizadas = [...tarefas];
  tarefasAtualizadas[indice] = tarefaAtualizada;
  salvarTarefas(tarefasAtualizadas);
  tarefas = tarefasAtualizadas;

  res.status(200).json(tarefaAtualizada);
}

function substituir(req, res) {
  return atualizar(req, res, false);
}

function atualizarParcialmente(req, res) {
  return atualizar(req, res, true);
}

function excluir(req, res) {
  const id = obterIdValido(req.params.id);

  if (id === null) {
    return res.status(400).json({
      erro: "ID inválido",
    });
  }

  const indice = obterTarefaExistente(id, res);
  if (indice === null) {
    return;
  }

  const tarefaExcluida = tarefas[indice];
  const tarefasAtualizadas = tarefas.filter((tarefa) => tarefa.id !== id);
  salvarTarefas(tarefasAtualizadas);
  tarefas = tarefasAtualizadas;

  res.status(200).json({
    mensagem: "Tarefa excluída",
    tarefa: tarefaExcluida,
  });
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  substituir,
  atualizarParcialmente,
  excluir,
};
