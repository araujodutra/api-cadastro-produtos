const Joi = require('joi');

const produtoSchema = Joi.object({
    nome: Joi.string().min(3).required(),
    preco: Joi.number().min(0.01).required()
});

module.exports = produtoSchema;