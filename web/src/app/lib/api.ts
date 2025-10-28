import { retry } from './retry';
import { sbFetch } from './supabase';
import type { Empresa } from '../tipos/empresa';
import type { Venda, NovaVenda } from '../tipos/venda';

// Wrappers tipados para REST do Supabase (sem supabase-js)
// Endpoints padrão: /rest/v1/<tabela>
// Fallback: retorna dados simulados se REST falhar (para ambiente local).

export async function listarEmpresas(): Promise<Empresa[]> {
  return retry(async () => {
    try {
      const data = await sbFetch('/rest/v1/empresas?select=*', { method: 'GET' });
      return data as Empresa[];
    } catch {
      // Fallback mock
      return [
        { id: 'emp_1', nome: 'Vesto', criadoEm: new Date().toISOString() },
      ];
    }
  });
}

export async function criarEmpresa(payload: Pick<Empresa, 'nome'>): Promise<Empresa> {
  return retry(async () => {
    try {
      const data = await sbFetch('/rest/v1/empresas', { method: 'POST', body: JSON.stringify({ ...payload }) });
      if (Array.isArray(data)) return data[0] as Empresa; // supabase retorna array
      return data as Empresa;
    } catch {
      return { id: 'emp_' + Math.random().toString(36).slice(2, 8), nome: payload.nome, criadoEm: new Date().toISOString() };
    }
  });
}

export async function loginEmpresa(nomeOuId: string): Promise<Empresa | null> {
  return retry(async () => {
    try {
      const q = encodeURIComponent(nomeOuId);
      const data = await sbFetch(`/rest/v1/empresas?or=(id.eq.${q},nome.eq.${q})&select=*`, { method: 'GET' });
      const list = data as Empresa[];
      return list[0] ?? null;
    } catch {
      const list = await listarEmpresas();
      return list.find((e) => e.id === nomeOuId || e.nome === nomeOuId) ?? null;
    }
  });
}

export async function listarVendas(params?: { empresaId?: string; de?: string; ate?: string }): Promise<Venda[]> {
  return retry(async () => {
    try {
      const filters: string[] = [];
      if (params?.empresaId) filters.push(`empresaId=eq.${encodeURIComponent(params.empresaId)}`);
      if (params?.de) filters.push(`data=gte.${encodeURIComponent(params.de)}`);
      if (params?.ate) filters.push(`data=lte.${encodeURIComponent(params.ate)}`);
      const qs = filters.length ? `&${filters.join('&')}` : '';
      const data = await sbFetch(`/rest/v1/vendas?select=*&order=data.desc${qs}`, { method: 'GET' });
      return data as Venda[];
    } catch {
      return [];
    }
  });
}

export async function criarVenda(nova: NovaVenda): Promise<Venda> {
  return retry(async () => {
    try {
      const data = await sbFetch('/rest/v1/vendas', { method: 'POST', body: JSON.stringify(nova) });
      if (Array.isArray(data)) return data[0] as Venda;
      return data as Venda;
    } catch {
      return { id: 'ven_' + Math.random().toString(36).slice(2, 8), criadoEm: new Date().toISOString(), ...nova } as Venda;
    }
  });
}

