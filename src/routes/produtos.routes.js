const express = require('express');
const router = express.Router();
const controller = require('../controllers/produtos.controller');

/**
 * @swagger
 * /produtos:
 *   post:
 *     summary: Cadastrar um produto
 *     tags: [Produtos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *                 example: "Notebook"
 *               preco:
 *                 type: number
 *                 example: 2500
 *     responses:
 *       201:
 *         description: Produto criado com sucesso
 *       400:
 *         description: Erro de validação
 */
router.post('/', controller.criarProduto);

module.exports = router;