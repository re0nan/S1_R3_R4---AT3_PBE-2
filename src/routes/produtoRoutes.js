import express from "express";
import produtoController from "../controllers/ProdutoController.js";
import upload from "../config/produtoMulter.js";


const router = express.Router();


router.post("/", upload.single("imagem"), produtoController.criar);
router.put("/", produtoController.atualizar);
router.delete("/:id", produtoController.deletar);
router.get("/", produtoController.selecionar);

export default router;