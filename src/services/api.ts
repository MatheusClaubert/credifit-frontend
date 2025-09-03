export interface Parcela {
  numero: number;
  valor: number;
  vencimento: string;
}

export interface OpcaoParcelamento {
  vezes: number;
  parcelas: Parcela[];
}

export interface Emprestimo {
  id: number;
  createdAt: string;
  nome: string;
  cpf: string;
  salario: number;
  valorSolicitado: number;
  score: number;
  aprovado: boolean;
  motivoRejeicao?: string;
  opcoesParcelamento?: OpcaoParcelamento[];
}

const BASE_URL = 'http://localhost:3001/emprestimos';

export async function solicitarEmprestimo(dados: {
  nome: string;
  cpf: string;
  salario: number;
  valorSolicitado: number;
}): Promise<Emprestimo> {
  const resp = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
  return resp.json();
}

export async function listarEmprestimos(): Promise<Emprestimo[]> {
  const resp = await fetch(BASE_URL);
  return resp.json();
}
