import React, { useEffect, useState } from 'react';
import { Card } from './ui/Card';
import { listarEmpresas, criarEmpresa, loginEmpresa } from '../lib/api';
import type { Empresa } from '../tipos/empresa';
import { useToast } from './Toast';

export function AdminPanel() {
  const [empresas, setEmpresas] = useState<Empresa[]>([]);
  const [nome, setNome] = useState('');
  const [login, setLogin] = useState('');
  const { push } = useToast();

  useEffect(() => {
    listarEmpresas().then(setEmpresas).catch(() => setEmpresas([]));
  }, []);

  async function criar() {
    if (!nome.trim()) return;
    const e = await criarEmpresa({ nome });
    setEmpresas((prev) => [e, ...prev]);
    setNome('');
    push({ type: 'success', message: 'Empresa criada' });
  }

  async function doLogin() {
    const e = await loginEmpresa(login);
    if (e) push({ type: 'success', message: `Logado na empresa ${e.nome}` });
    else push({ type: 'error', message: 'Empresa não encontrada' });
  }

  return (
    <div className="grid">
      <Card title="Empresas">
        <div className="stack">
          <div className="row">
            <input className="input" placeholder="Nome da empresa" value={nome} onChange={(e) => setNome(e.target.value)} />
            <button className="btn primary" onClick={criar}>Criar</button>
          </div>
          <div className="row">
            <input className="input" placeholder="ID ou nome para login" value={login} onChange={(e) => setLogin(e.target.value)} />
            <button className="btn" onClick={doLogin}>Login empresa</button>
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {empresas.map((e) => (
              <li key={e.id} style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                <strong>{e.nome}</strong>
                <div style={{ color: 'var(--muted)', fontSize: 12 }}>id: {e.id}</div>
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </div>
  );
}

