const produtos = require('../data/produtos.data');
const schema = require('../validators/produto.validator');

exports.criarProduto = (req, res) => {
    const { error, value } = schema.validate(req.body);

    if (error) {
        return res.status(400).json({ erro: error.details[0].message });
    }

    const novoProduto = {
        id: produtos.length + 1,
        ...value
    };

    produtos.push(novoProduto);

    return res.status(201).json(novoProduto);
};