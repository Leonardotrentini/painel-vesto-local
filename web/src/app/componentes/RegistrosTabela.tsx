import React from 'react';
import type { Venda } from '../tipos/venda';
import { Card } from './ui/Card';
import { formatCurrency } from '../lib/format';

export function RegistrosTabela({ vendas, onRemove }: { vendas: Venda[]; onRemove?: (id: string) => void }) {
  return (
    <Card title={`Registros (${vendas.length})`}>
      <div style={{ overflowX: 'auto' }}>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Data</th>
              <th>Valor</th>
              <th>Empresa</th>
              <th>Cliente</th>
              <th>Canal</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {vendas.map((v) => (
              <tr key={v.id}>
                <td>{v.id}</td>
                <td>{v.data}</td>
                <td>{formatCurrency(v.valor)}</td>
                <td>{v.empresaId}</td>
                <td>{v.clienteId ?? '-'}</td>
                <td>{v.canal ?? '-'}</td>
                <td>
                  <button className="btn danger" onClick={() => onRemove?.(v.id)}>Remover</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

