import React, { useState } from 'react';
import { Card } from './ui/Card';
import type { NovaVenda, Venda } from '../tipos/venda';
import { formatDateISO } from '../lib/format';
import { uid } from '../lib/utils';

export function RegistroVendaForm({ onAdd }: { onAdd?: (v: Venda) => void }) {
  const [form, setForm] = useState<NovaVenda>({ empresaId: 'emp_1', valor: 0, data: formatDateISO(new Date()) });

  function update<K extends keyof NovaVenda>(k: K, v: NovaVenda[K]) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const venda: Venda = { id: uid('ven'), criadoEm: new Date().toISOString(), ...form };
    onAdd?.(venda);
    setForm({ ...form, valor: 0, clienteId: undefined, canal: undefined });
  }

  return (
    <Card title="Registrar Venda">
      <form className="grid" onSubmit={submit}>
        <div>
          <div className="section-title">Empresa</div>
          <input className="input" value={form.empresaId} onChange={(e) => update('empresaId', e.target.value)} required />
        </div>
        <div>
          <div className="section-title">Valor (R$)</div>
          <input className="input" type="number" step="0.01" value={form.valor} onChange={(e) => update('valor', parseFloat(e.target.value || '0'))} required />
        </div>
        <div>
          <div className="section-title">Data</div>
          <input className="date" type="date" value={form.data} onChange={(e) => update('data', e.target.value)} required />
        </div>
        <div>
          <div className="section-title">Cliente ID</div>
          <input className="input" value={form.clienteId ?? ''} onChange={(e) => update('clienteId', e.target.value)} />
        </div>
        <div>
          <div className="section-title">Canal</div>
          <input className="input" value={form.canal ?? ''} onChange={(e) => update('canal', e.target.value)} />
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <button className="btn success" type="submit">Adicionar</button>
        </div>
      </form>
    </Card>
  );
}

