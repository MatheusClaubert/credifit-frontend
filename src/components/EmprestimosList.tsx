'use client';

import { useEffect, useState } from 'react';
import { Emprestimo, listarEmprestimos } from '../services/api';

export default function EmprestimosList() {
  const [emprestimos, setEmprestimos] = useState<Emprestimo[]>([]);

  const carregar = async () => {
    const data = await listarEmprestimos();
    setEmprestimos(data);
  };

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Histórico de Empréstimos</h2>
      <ul className="space-y-4">
        {emprestimos.map(e => (
          <li key={e.id} className={`p-4 rounded shadow ${e.aprovado ? 'bg-green-100' : 'bg-red-100'}`}>
            <p><strong>{e.nome}</strong> ({e.cpf})</p>
            <p>Valor: R$ {e.valorSolicitado.toFixed(2)} - {e.aprovado ? 'Aprovado' : `Rejeitado: ${e.motivoRejeicao}`}</p>
            {e.opcoesParcelamento && e.opcoesParcelamento.length > 0 && (
              <div className="mt-2">
                <p className="font-medium">Parcelamento:</p>
                <ul className="list-disc ml-6">
                  {e.opcoesParcelamento.map(op => (
                    <li key={op.vezes}>
                      {op.vezes}x de R$ {op.parcelas[0].valor.toFixed(2)} (vencimento: {op.parcelas[0].vencimento})
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
