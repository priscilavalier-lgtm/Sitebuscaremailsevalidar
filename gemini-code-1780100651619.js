const Dashboard = () => {
  const [empresas, setEmpresas] = useState([/* lista inicial */]);

  const iniciarVarredura = async (id, url) => {
    // Atualiza status para 'Varrendo...'
    const resposta = await fetch('/api/varrer', {
      method: 'POST',
      body: JSON.stringify({ url }),
      headers: { 'Content-Type': 'application/json' }
    });
    
    const dados = await resposta.json();
    // Atualiza a tabela com o resultado
    atualizarLinhaTabela(id, { status: 'Encontrado', email: dados.email });
  };

  return (
    <table>
      {/* Cabeçalho definido anteriormente */}
      {/* Mapeamento das empresas com chamada para iniciarVarredura */}
    </table>
  );
};