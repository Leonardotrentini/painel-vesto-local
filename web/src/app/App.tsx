import React, { useMemo, useState } from 'react';
import { Dashboard } from './componentes/Dashboard';
import { GestorForm } from './componentes/GestorForm';
import { RegistroVendaForm } from './componentes/RegistroVendaForm';
import { RegistrosTabela } from './componentes/RegistrosTabela';
import { MetasForm } from './componentes/MetasForm';
import { AdminPanel } from './componentes/AdminPanel';
import { ToastProvider, useToast } from './componentes/Toast';
import { rangeDays } from '../app/lib/utils';
import type { Sessao } from './tipos/sessao';
import type { Venda } from './tipos/venda';
import { formatDateISO } from './lib/format';

type Tab = 'dashboard' | 'gestor' | 'registrar' | 'registros' | 'metas' | 'admin';

function AppInner() {
  const [tab, setTab] = useState<Tab>('dashboard');
  const [sessao, setSessao] = useState<Sessao | null>(null);
  const { push } = useToast();

  const [inicio, setInicio] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() - 29);
    return formatDateISO(d);
  });
  const [fim, setFim] = useState<string>(() => formatDateISO(new Date()));

  const [vendas, setVendas] = useState<Venda[]>([]);

  const periodo = useMemo(() => ({ inicio, fim, dias: rangeDays(new Date(inicio), new Date(fim)) }), [inicio, fim]);

  return (
    <div className="container">
      <div className="stack-lg">
        <header className="row" style={{ alignItems: 'center' }}>
          <h1 style={{ margin: 0, fontSize: 20 }}>Painel Vesto</h1>
          <div className="spacer" />
          <div className="filters">
            <div>
              <div className="section-title">Início</div>
              <input className="date" type="date" value={inicio} onChange={(e) => setInicio(e.target.value)} />
            </div>
            <div>
              <div className="section-title">Fim</div>
              <input className="date" type="date" value={fim} onChange={(e) => setFim(e.target.value)} />
            </div>
          </div>
        </header>

        <nav className="tabs">
          {(['dashboard', 'gestor', 'registrar', 'registros', 'metas', 'admin'] as Tab[]).map((t) => (
            <div key={t} className={['tab', t === tab ? 'active' : ''].join(' ')} onClick={() => setTab(t)}>
              {t}
            </div>
          ))}
          <div className="spacer" />
          {sessao ? (
            <button className="btn" onClick={() => { setSessao(null); push({ type: 'success', message: 'Sessão encerrada' }); }}>Sair</button>
          ) : (
            <button className="btn primary" onClick={() => { setSessao({ tipo: 'admin', usuario: 'admin@local' }); push({ type: 'success', message: 'Sessão admin' }); }}>Entrar admin</button>
          )}
        </nav>

        {tab === 'dashboard' && (
          <Dashboard vendas={vendas} periodo={periodo} />
        )}
        {tab === 'gestor' && (
          <GestorForm onSaved={() => push({ type: 'success', message: 'Gestor salvo' })} />
        )}
        {tab === 'registrar' && (
          <RegistroVendaForm onAdd={(v) => setVendas((prev) => [v, ...prev])} />
        )}
        {tab === 'registros' && (
          <RegistrosTabela vendas={vendas} onRemove={(id) => setVendas((list) => list.filter((v) => v.id !== id))} />
        )}
        {tab === 'metas' && (
          <MetasForm onSaved={() => push({ type: 'success', message: 'Metas atualizadas' })} />
        )}
        {tab === 'admin' && (
          <AdminPanel />
        )}
      </div>
    </div>
  );
}

export function App() {
  return (
    <ToastProvider>
      <AppInner />
    </ToastProvider>
  );
}

