export type Sessao = {
  tipo: 'admin' | 'empresa';
  usuario: string;
  empresaId?: string;
};

