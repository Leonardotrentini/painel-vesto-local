import React, { useMemo, useState } from 'react';
import { Card } from './ui/Card';
import { metasDerivadas } from '../lib/kpis';
import { formatCurrency, formatNumber, formatPercent } from '../lib/format';

export function MetasForm({ onSaved }: { onSaved?: () => void }) {
  const [empresaId, setEmpresaId] = useState('emp_1');
  const [receitaMensalMeta, setReceitaMensalMeta] = useState(50000);
  const [ticketMedioEsperado, setTicketMedioEsperado] = useState(500);
  const [taxaConversao, setTaxaConversao] = useState(0.1);
  const [budgetMarketing, setBudgetMarketing] = useState(10000);

  const calc = useMemo(() => metasDerivadas(receitaMensalMeta, ticketMedioEsperado, taxaConversao, budgetMarketing), [receitaMensalMeta, ticketMedioEsperado, taxaConversao, budgetMarketing]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    console.log('salvar metas', { empresaId, receitaMensalMeta, ticketMedioEsperado, taxaConversao, budgetMarketing });
    onSaved?.();
  }

  return (
    <div className="grid">
      <Card title="Metas do mês">
        <form className="grid" onSubmit={submit}>
          <div>
            <div className="section-title">Empresa</div>
            <input className="input" value={empresaId} onChange={(e) => setEmpresaId(e.target.value)} />
          </div>
          <div>
            <div className="section-title">Receita mensal alvo (R$)</div>
            <input className="input" type="number" value={receitaMensalMeta} onChange={(e) => setReceitaMensalMeta(parseFloat(e.target.value || '0'))} />
          </div>
          <div>
            <div className="section-title">Ticket médio esperado (R$)</div>
            <input className="input" type="number" value={ticketMedioEsperado} onChange={(e) => setTicketMedioEsperado(parseFloat(e.target.value || '0'))} />
          </div>
          <div>
            <div className="section-title">Taxa de conversão</div>
            <input className="input" type="number" step="0.01" value={taxaConversao} onChange={(e) => setTaxaConversao(parseFloat(e.target.value || '0'))} />
          </div>
          <div>
            <div className="section-title">Budget marketing (R$)</div>
            <input className="input" type="number" value={budgetMarketing} onChange={(e) => setBudgetMarketing(parseFloat(e.target.value || '0'))} />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <button className="btn primary" type="submit">Salvar metas</button>
          </div>
        </form>
      </Card>

      <Card title="Derivados">
        <div className="grid">
          <div>
            <div className="section-title">Vendas necessárias</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>{formatNumber(calc.vendasNecessarias)}</div>
          </div>
          <div>
            <div className="section-title">Leads necessários</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>{formatNumber(calc.leadsNecessarios)}</div>
          </div>
          <div>
            <div className="section-title">CPA máximo</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>{formatCurrency(calc.cpaMaximo)}</div>
          </div>
        </div>
      </Card>
    </div>
  );
}

