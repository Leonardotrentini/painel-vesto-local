export type Venda = {
  id: string;
  empresaId: string;
  gestorId?: string;
  clienteId?: string;
  valor: number;
  data: string; // YYYY-MM-DD
  canal?: string; // origem
  criadoEm: string; // ISO
};

export type NovaVenda = Omit<Venda, 'id' | 'criadoEm'>;

