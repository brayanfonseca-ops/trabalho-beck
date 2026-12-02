const express = require("express");
const tarefasController = require("../controllers/tarefasController");

const router = express.Router();

router.get("/", tarefasController.listar);
router.get("/:id", tarefasController.buscarPorId);
router.post("/", tarefasController.criar);
router.put("/:id", tarefasController.substituir);
router.patch("/:id", tarefasController.atualizarParcialmente);
router.delete("/:id", tarefasController.excluir);

module.exports = router;
