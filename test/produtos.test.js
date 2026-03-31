const request = require('supertest');
const app = require('../src/app');

describe('API Produtos', () => {

    it('Cadastro com sucesso', async () => {
        const res = await request(app)
            .post('/produtos')
            .send({ nome: 'Mouse', preco: 50 });

        if (res.status !== 201) throw new Error();
    });

    it('Erro sem nome', async () => {
        const res = await request(app)
            .post('/produtos')
            .send({ preco: 50 });

        if (res.status !== 400) throw new Error();
    });

});