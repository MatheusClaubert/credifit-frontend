'use client';

import { useState, FormEvent } from 'react';
import { solicitarEmprestimo } from '../services/api';

interface Props {
  onNovoEmprestimo: () => void;
}

export default function EmprestimoForm({ onNovoEmprestimo }: Props) {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [salario, setSalario] = useState('');
  const [valor, setValor] = useState('');
  const [mensagem, setMensagem] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const data = await solicitarEmprestimo({
        nome,
        cpf,
        salario: Number(salario),
        valorSolicitado: Number(valor),
      });
      setMensagem(data.aprovado ? 'Empréstimo aprovado!' : `Rejeitado: ${data.motivoRejeicao}`);
      onNovoEmprestimo();
    } catch (err) {
      setMensagem('Erro ao solicitar empréstimo');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow mb-6 space-y-4">
      <input className="w-full p-2 border rounded" placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} required />
      <input className="w-full p-2 border rounded" placeholder="CPF (11 dígitos)" value={cpf} onChange={e => setCpf(e.target.value)} required />
      <input className="w-full p-2 border rounded" placeholder="Salário" type="number" value={salario} onChange={e => setSalario(e.target.value)} required />
      <input className="w-full p-2 border rounded" placeholder="Valor solicitado" type="number" value={valor} onChange={e => setValor(e.target.value)} required />
      <button className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 cursor-pointer" type="submit">Solicitar</button>
      {mensagem && <p className="mt-2 font-medium">{mensagem}</p>}
    </form>
  );
}
