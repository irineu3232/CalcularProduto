const express = require('express');
const cors = require('cors');

const app = express();
const port = 3001;

app.use(express.json());
app.use(cors());

const produtov = {
   caderno: 30.99,
   lapis: 1.50,
   caneta: 1.50,
   lapiseira: 7.99 
};

app.post('/calcularproduto', (req,res)=> {
    const {quantidade, tipoProduto} = req.body;

    if (quantidade === undefined)
    {
        return res.status(400).json({ error: 'Quantidade inserida inválida' });
    }
    else if (tipoProduto === undefined)
    {
        return res.status(400).json({error: 'Tipo do produto inválido'});
    }
    
    const precoPorProduto = produtov[tipoProduto.toLowerCase()];

    if(precoPorProduto === undefined)
    {
        return res.status(400).json({error: 'Erro ao realizar o calculo'});
    }

    const valorTotal = quantidade* precoPorProduto;

    res.json({valorTotal: valorTotal.toFixed(2)});
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});