// Leitura das variáveis de ambiente via import.meta.env
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export function getSupabaseEnv() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return null;
  }
  return { url: SUPABASE_URL, anonKey: SUPABASE_ANON_KEY };
}

export type SupabaseRequestInit = Omit<RequestInit, 'headers'> & { headers?: Record<string, string> };

// Cliente REST minimalista para Supabase (sem dependências externas)
export async function sbFetch(path: string, init: SupabaseRequestInit = {}) {
  const env = getSupabaseEnv();
  if (!env) throw new Error('Variáveis VITE_SUPABASE_URL/ANON_KEY não configuradas');
  const headers: Record<string, string> = {
    'apikey': env.anonKey,
    'Authorization': `Bearer ${env.anonKey}`,
    'Content-Type': 'application/json',
    ...init.headers,
  };
  const res = await fetch(`${env.url}${path}`, { ...init, headers });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Supabase request failed ${res.status}: ${text}`);
  }
  const ct = res.headers.get('content-type') || '';
  if (ct.includes('application/json')) return res.json();
  return res.text();
}

