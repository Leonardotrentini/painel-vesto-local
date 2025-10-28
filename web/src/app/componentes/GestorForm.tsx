import React, { useState } from 'react';
import { Card } from './ui/Card';
import { uid } from '../lib/utils';

export function GestorForm({ onSaved }: { onSaved?: () => void }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [empresaId, setEmpresaId] = useState('emp_1');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    // Aqui faríamos POST na API; por ora, simula sucesso
    console.log('novo gestor', { id: uid('gst'), nome, email, empresaId });
    setNome(''); setEmail('');
    onSaved?.();
  }

  return (
    <Card title="Cadastrar Gestor">
      <form className="grid" onSubmit={submit}>
        <div>
          <div className="section-title">Nome</div>
          <input className="input" value={nome} onChange={(e) => setNome(e.target.value)} required />
        </div>
        <div>
          <div className="section-title">Email</div>
          <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <div className="section-title">Empresa</div>
          <input className="input" value={empresaId} onChange={(e) => setEmpresaId(e.target.value)} />
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
          <button className="btn primary" type="submit">Salvar</button>
        </div>
      </form>
    </Card>
  );
}

