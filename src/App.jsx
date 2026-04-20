import { useEffect, useState } from "react";

function App() {
  const [produtos, setProdutos] = useState([]);

  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [quantidade, setQuantidade] = useState("");

  const [editandoId, setEditandoId] = useState(null);

  const carregarProdutos = () => {
    fetch("http://localhost:8082/produtos")
      .then(res => res.json())
      .then(data => setProdutos(data));
  };

  useEffect(() => {
    carregarProdutos();
  }, []);

  const salvarProduto = () => {
    const produto = {
      nome,
      descricao,
      preco: parseFloat(preco),
      quatEmEstoque: parseInt(quantidade)
    };

    const metodo = editandoId ? "PUT" : "POST";
    const url = editandoId
      ? `http://localhost:8082/produtos/${editandoId}`
      : "http://localhost:8082/produtos";

    fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(produto)
    }).then(() => {
      limparCampos();
      carregarProdutos();
    });
  };

  const excluirProduto = (id) => {
    fetch(`http://localhost:8082/produtos/${id}`, {
      method: "DELETE"
    }).then(() => carregarProdutos());
  };

  const editarProduto = (prod) => {
    setEditandoId(prod.codigo);
    setNome(prod.nome);
    setDescricao(prod.descricao);
    setPreco(prod.preco);
    setQuantidade(prod.quatEmEstoque);
  };

  const limparCampos = () => {
    setEditandoId(null);
    setNome("");
    setDescricao("");
    setPreco("");
    setQuantidade("");
  };

  return (
  <div style={{ padding: "30px", fontFamily: "Arial" }}>
    <h1 style={{ textAlign: "center" }}>Sistema de Produtos</h1>

    <div style={{ 
      border: "1px solid #ccc", 
      padding: "15px", 
      marginBottom: "20px",
      borderRadius: "8px"
    }}>
      <h2>{editandoId ? "Editar Produto" : "Adicionar Produto"}</h2>

      <input placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} />
      <br />
      <input placeholder="Descrição" value={descricao} onChange={e => setDescricao(e.target.value)} />
      <br />
      <input placeholder="Preço" value={preco} onChange={e => setPreco(e.target.value)} />
      <br />
      <input placeholder="Quantidade" value={quantidade} onChange={e => setQuantidade(e.target.value)} />
      <br /><br />

      <button onClick={salvarProduto}>
        {editandoId ? "Atualizar" : "Adicionar"}
      </button>

      {editandoId && (
        <button onClick={limparCampos} style={{ marginLeft: "10px" }}>
          Cancelar
        </button>
      )}
    </div>

    <div>
      <h2>Lista de Produtos</h2>

      <table border="1" cellPadding="10" style={{ width: "100%", textAlign: "center" }}>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Preço</th>
            <th>Estoque</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {produtos.map(prod => (
            <tr key={prod.codigo}>
              <td>{prod.nome}</td>
              <td>R$ {prod.preco}</td>
              <td>{prod.quatEmEstoque}</td>
              <td>
                <button onClick={() => editarProduto(prod)}>✏️</button>
                <button onClick={() => excluirProduto(prod.codigo)}>❌</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
}

export default App;