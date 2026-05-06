import React from 'react';
import { ROLES } from '../utils/contract';

const ROLE_META = {
  [ROLES.ADMIN]:        { label: 'Admin',        color: '#ef4444', icon: '⚙' },
  [ROLES.MANUFACTURER]: { label: 'Manufacturer', color: '#3b82f6', icon: '🏭' },
  [ROLES.DISTRIBUTOR]:  { label: 'Distributor',  color: '#f59e0b', icon: '🚚' },
  [ROLES.RETAILER]:     { label: 'Retailer',     color: '#10b981', icon: '🏪' },
  [ROLES.CUSTOMER]:     { label: 'Customer',     color: '#8b5cf6', icon: '👤' },
};

export default function Header({ account, userRole, chainId, onConnect, onDisconnect, isLoading }) {
  const meta = userRole ? ROLE_META[userRole] : null;

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'rgba(10,13,18,0.85)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border)',
      padding: '0 32px',
      height: 64,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{
          width: 36, height: 36,
          background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
          borderRadius: 10,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18,
          boxShadow: '0 0 16px rgba(0,212,170,0.3)',
        }}>⛓</div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 16, letterSpacing: '-0.02em' }}>ChainTrack</div>
          <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: 'JetBrains Mono, monospace' }}>Supply Chain DApp</div>
        </div>
      </div>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {chainId && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', background: 'var(--bg3)', borderRadius: 6, border: '1px solid var(--border)' }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--success)', boxShadow: '0 0 6px var(--success)' }} />
            <span style={{ fontSize: 11, color: 'var(--text2)', fontFamily: 'JetBrains Mono, monospace' }}>Chain {chainId}</span>
          </div>
        )}

        {meta && (
          <div className="badge" style={{ background: meta.color + '18', color: meta.color, border: `1px solid ${meta.color}40` }}>
            <span>{meta.icon}</span> {meta.label}
          </div>
        )}

        {account ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              padding: '6px 12px',
              background: 'var(--bg3)',
              border: '1px solid var(--border2)',
              borderRadius: 8,
              fontSize: 12,
              fontFamily: 'JetBrains Mono, monospace',
              color: 'var(--text2)',
            }}>
              {account.slice(0,6)}…{account.slice(-4)}
            </div>
            <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: 12 }} onClick={onDisconnect}>
              Disconnect
            </button>
          </div>
        ) : (
          <button className="btn btn-primary" onClick={onConnect} disabled={isLoading}>
            {isLoading ? <><span className="spinner" /> Connecting…</> : '🦊 Connect Wallet'}
          </button>
        )}
      </div>
    </header>
  );
}
