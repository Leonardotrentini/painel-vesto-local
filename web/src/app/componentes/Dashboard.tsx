import React, { useMemo } from 'react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import type { Venda } from '../tipos/venda';
import { formatCurrency, formatNumber, formatPercent } from '../lib/format';
import { cpa, cpl, conversao, recorrencia, ticketMedio } from '../lib/kpis';

export function Dashboard({ vendas, periodo }: { vendas: Venda[]; periodo: { inicio: string; fim: string; dias: string[] } }) {
  const kpis = useMemo(() => {
    const total = vendas.reduce((s, v) => s + v.valor, 0);
    const tk = ticketMedio(vendas);
    const conv = conversao(100, vendas.length); // exemplo: 100 leads
    const rec = recorrencia(vendas);
    const cplVal = cpl(1000, 100); // exemplo: 1000 de budget / 100 leads
    const cpaVal = cpa(1000, vendas.length);
    return { total, tk, conv, rec, cplVal, cpaVal };
  }, [vendas]);

  return (
    <div className="grid">
      <Card title="Receita no período" footer={<Badge color="info">{periodo.inicio} → {periodo.fim}</Badge>}>
        <div style={{ fontSize: 24, fontWeight: 700 }}>{formatCurrency(kpis.total)}</div>
      </Card>
      <Card title="Ticket médio">
        <div style={{ fontSize: 24, fontWeight: 700 }}>{formatCurrency(kpis.tk)}</div>
      </Card>
      <Card title="Conversão">
        <div style={{ fontSize: 24, fontWeight: 700 }}>{formatPercent(kpis.conv)}</div>
        <div style={{ color: 'var(--muted)' }}>{formatNumber(kpis.conv * 100)}% de leads viram vendas</div>
      </Card>
      <Card title="Recorrência">
        <div style={{ fontSize: 24, fontWeight: 700 }}>{formatPercent(kpis.rec)}</div>
      </Card>
      <Card title="CPL estimado">
        <div style={{ fontSize: 24, fontWeight: 700 }}>{formatCurrency(kpis.cplVal)}</div>
      </Card>
      <Card title="CPA estimado">
        <div style={{ fontSize: 24, fontWeight: 700 }}>{formatCurrency(kpis.cpaVal)}</div>
      </Card>
    </div>
  );
}

