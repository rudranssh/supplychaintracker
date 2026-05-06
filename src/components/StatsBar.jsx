import React, { useState, useEffect } from 'react';

export default function StatsBar({ contract, userRole }) {
  const [total, setTotal] = useState(null);

  useEffect(() => {
    if (!contract) return;
    contract.getTotalProducts().then(t => setTotal(t.toString())).catch(() => {});
  }, [contract]);

  const stats = [
    { label: 'Products on Chain', value: total ?? '—', icon: '📦', color: 'var(--accent)' },
    { label: 'Your Role',         value: userRole,     icon: '🎭', color: 'var(--accent2)' },
    { label: 'Network',           value: 'Connected',  icon: '🔗', color: 'var(--success)' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 28 }}>
      {stats.map(s => (
        <div key={s.label} className="card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ fontSize: 24, flexShrink: 0 }}>{s.icon}</div>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 11, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 2 }}>{s.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
