const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Nosso "banco de dados" temporário
let itens = [
  { id: 1, nome: 'Item Exemplo 1' },
  { id: 2, nome: 'Item Exemplo 2' }
];

// 1. GET - Listar itens
app.get('/itens', (req, res) => {
  res.json(itens);
});

// 2. POST - Criar item
app.post('/itens', (req, res) => {
  const novoItem = { id: Date.now(), nome: req.body.nome };
  itens.push(novoItem);
  res.status(201).json(novoItem);
});

// 3. PUT - Editar item
app.put('/itens/:id', (req, res) => {
  const id = Number(req.params.id);
  const item = itens.find(i => i.id === id);
  if (item) {
    item.nome = req.body.nome;
    res.json(item);
  } else {
    res.status(404).json({ mensagem: "Item não encontrado" });
  }
});

// 4. DELETE - Apagar item
app.delete('/itens/:id', (req, res) => {
  const id = Number(req.params.id);
  itens = itens.filter(i => i.id !== id);
  res.json({ mensagem: "Item removido com sucesso!" });
});

// Ligar o servidor
app.listen(3000, () => {
  console.log('🚀 Backend rodando em http://localhost:3000');
});