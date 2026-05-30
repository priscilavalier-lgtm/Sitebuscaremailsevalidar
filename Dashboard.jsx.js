import React, { useState } from 'react';

const Dashboard = () => {
  const [email, setEmail] = useState('Clique para iniciar');

  const iniciarVarredura = async (url) => {
    const resposta = await fetch('/api/varrer', {
      method: 'POST',
      body: JSON.stringify({ url }),
      headers: { 'Content-Type': 'application/json' }
    });
    const dados = await resposta.json();
    setEmail(dados.email);
  };

  return (
    <div>
      <button onClick={() => iniciarVarredura('https://exemplo.com')}>Iniciar Varredura</button>
      <p>Resultado: {email}</p>
    </div>
  );
};
export default Dashboard;