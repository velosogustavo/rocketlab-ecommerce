import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Search, Trash2, Info } from 'lucide-react';

const api = axios.create({ baseURL: 'http://127.0.0.1:8000' });

export default function App() {
  const [produtos, setProdutos] = useState([]);
  const [busca, setBusca] = useState('');

  const carregar = async () => {
    try {
      const res = await api.get(`/produtos?busca=${busca}`);
      setProdutos(res.data);
    } catch (err) {
      console.error("Erro ao carregar produtos. O Backend está ligado?");
    }
  };

  useEffect(() => { carregar(); }, []);

  const deletar = async (id: string) => {
    if (window.confirm("Deseja excluir este produto?")) {
      await api.delete(`/produtos/${id}`);
      carregar();
    }
  };

  return (
    <div style={{ padding: '40px', backgroundColor: '#f5f5f5', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <header style={{ marginBottom: '30px' }}>
        <h1>Gerenciamento de Estoque</h1>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input 
            style={{ padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ddd' }}
            placeholder="Buscar por nome..." 
            value={busca} 
            onChange={e => setBusca(e.target.value)}
          />
          <button onClick={carregar} style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px' }}>
            <Search size={18} />
          </button>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {produtos.map((p: any) => (
          <div key={p.id_produto} style={{ backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '1.1rem' }}>{p.nome_produto}</h3>
            <p style={{ color: '#666', fontSize: '0.9rem' }}>Categoria: {p.categoria_produto}</p>
            <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between' }}>
              <button 
                onClick={() => alert(`Detalhes:\nDimensões: ${p.comprimento_centimetros}x${p.altura_centimetros}x${p.largura_centimetros} cm\nPeso: ${p.peso_produto_gramas}g`)}
                style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'none', border: '1px solid #007bff', color: '#007bff', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
              >
                <Info size={16} /> Detalhes
              </button>
              <button 
                onClick={() => deletar(p.id_produto)}
                style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'none', border: '1px solid #dc3545', color: '#dc3545', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
              >
                <Trash2 size={16} /> Excluir
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}