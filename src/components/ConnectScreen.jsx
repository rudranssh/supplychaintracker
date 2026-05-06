import React from 'react';

const ROLES_INFO = [
  { icon: '🏭', title: 'Manufacturer', color: '#3b82f6', action: 'Register product on blockchain' },
  { icon: '🚚', title: 'Distributor',  color: '#f59e0b', action: 'Update shipment details' },
  { icon: '🏪', title: 'Retailer',     color: '#10b981', action: 'Confirm product receipt' },
  { icon: '👤', title: 'Customer',     color: '#8b5cf6', action: 'Verify product authenticity' },
];

const OBJECTIVES = [
  { icon: '⛓', text: 'Blockchain-based product tracking system' },
  { icon: '📋', text: 'Record complete lifecycle from manufacturer to customer' },
  { icon: '🔐', text: 'Role-based access for supply chain participants' },
  { icon: '🔍', text: 'Verify product authenticity using Product ID or Code' },
  { icon: '🛡', text: 'Reduce counterfeit products and data manipulation' },
];

export default function ConnectScreen({ onConnect, isLoading, error }) {
  return (
    <div style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
      {/* Hero */}
      <div style={{ textAlign: 'center', maxWidth: 560, marginBottom: 56 }} className="animate-in">
        <div style={{
          width: 72, height: 72,
          background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
          borderRadius: 20, margin: '0 auto 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 36, boxShadow: '0 0 40px rgba(0,212,170,0.25)',
        }}>⛓</div>
        <h1 style={{ fontSize: 42, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 12, lineHeight: 1.1 }}>
          ChainTrack
        </h1>
        <p style={{ color: 'var(--text2)', fontSize: 16, lineHeight: 1.6, marginBottom: 28 }}>
          A blockchain-based supply chain tracker. Every product's journey — from factory floor to customer hands — recorded immutably on-chain.
        </p>

        <button className="btn btn-primary" onClick={onConnect} disabled={isLoading}
          style={{ fontSize: 16, padding: '14px 32px', borderRadius: 12, boxShadow: '0 0 24px rgba(0,212,170,0.2)' }}>
          {isLoading ? <><span className="spinner" /> Connecting…</> : '🦊 Connect MetaMask Wallet'}
        </button>

        {error && (
          <div style={{ marginTop: 16, padding: '10px 16px', background: '#ff444414', border: '1px solid #ff444430', borderRadius: 8, fontSize: 13, color: '#ff7777' }}>
            {error}
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, maxWidth: 900, width: '100%' }}>
        {/* Objectives */}
        <div className="card animate-in" style={{ animationDelay: '0.1s' }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, color: 'var(--accent)' }}>🎯 Project Objectives</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {OBJECTIVES.map((o, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 16, flexShrink: 0 }}>{o.icon}</span>
                <span style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.4 }}>{o.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Roles */}
        <div className="card animate-in" style={{ animationDelay: '0.2s' }}>
          <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, color: 'var(--accent2)' }}>👥 Role-Based Access</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {ROLES_INFO.map(r => (
              <div key={r.title} style={{
                display: 'flex', gap: 12, alignItems: 'center',
                padding: '10px 14px', background: 'var(--bg3)',
                border: `1px solid ${r.color}25`, borderRadius: 8,
                borderLeft: `3px solid ${r.color}`,
              }}>
                <span style={{ fontSize: 20 }}>{r.icon}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13, color: r.color }}>{r.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--text3)' }}>{r.action}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
