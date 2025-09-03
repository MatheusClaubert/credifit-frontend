'use client';

import { useState } from 'react';
import EmprestimoForm from '../components/EmprestimoForm';
import EmprestimosList from '../components/EmprestimosList';

export default function Home() {
  const [atualizarLista, setAtualizarLista] = useState(false);

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Dart Crédito</h1>
      <p className='text-center '>Faça seu empréstimo de forma rápida e fácil.</p>
    
      <EmprestimoForm onNovoEmprestimo={() => setAtualizarLista(prev => !prev)} />
      <EmprestimosList key={atualizarLista ? 'true' : 'false'} />
    </main>
  );
}
