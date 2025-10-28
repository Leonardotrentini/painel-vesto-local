import type { Venda } from '../tipos/venda';

export type KpiInput = {
  vendas: Venda[];
  leads?: number;
  custoMarketing?: number; // total gasto
};

export function ticketMedio(vendas: Venda[]) {
  if (!vendas.length) return 0;
  return vendas.reduce((s, v) => s + v.valor, 0) / vendas.length;
}

export function conversao(leads: number, vendas: number) {
  if (leads <= 0) return 0;
  return vendas / leads;
}

export function cpl(custoMarketing: number, leads: number) {
  if (leads <= 0) return 0;
  return custoMarketing / leads;
}

export function cpa(custoMarketing: number, vendas: number) {
  if (vendas <= 0) return 0;
  return custoMarketing / vendas;
}

export function recorrencia(vendas: Venda[]) {
  const porCliente = new Map<string, number>();
  for (const v of vendas) {
    if (!v.clienteId) continue;
    porCliente.set(v.clienteId, (porCliente.get(v.clienteId) ?? 0) + 1);
  }
  const clientes = Array.from(porCliente.values());
  if (!clientes.length) return 0;
  const repetiram = clientes.filter((c) => c > 1).length;
  return repetiram / clientes.length;
}

export type MetasDerivadas = {
  receitaMensalMeta: number;
  ticketMedioEsperado: number;
  vendasNecessarias: number;
  leadsNecessarios: number;
  cpaMaximo: number; // custo por aquisição máximo aceitável
};

export function metasDerivadas(receitaMensalMeta: number, ticketMedioEsperado: number, taxaConversao: number, budgetMarketing: number): MetasDerivadas {
  const vendasNecessarias = ticketMedioEsperado > 0 ? Math.ceil(receitaMensalMeta / ticketMedioEsperado) : 0;
  const leadsNecessarios = taxaConversao > 0 ? Math.ceil(vendasNecessarias / taxaConversao) : 0;
  const cpaMaximo = vendasNecessarias > 0 ? budgetMarketing / vendasNecessarias : 0;
  return { receitaMensalMeta, ticketMedioEsperado, vendasNecessarias, leadsNecessarios, cpaMaximo };
}

