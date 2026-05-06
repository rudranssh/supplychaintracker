import React from 'react';
import { ROLES, ROLE_ALLOWED_STAGES } from '../utils/contract';

const ROLE_INFO = {
  [ROLES.ADMIN]: {
    color: '#ef4444',
    icon: '⚙',
    title: 'Admin',
    description: 'Full system access. Grant roles to addresses, manage all participants.',
    abilities: ['Grant Manufacturer role', 'Grant Distributor role', 'Grant Retailer role', 'View all products & history'],
  },
  [ROLES.MANUFACTURER]: {
    color: '#3b82f6',
    icon: '🏭',
    title: 'Manufacturer',
    description: 'Register new products on the blockchain and update quality stages.',
    abilities: ['Register new products on blockchain', 'Update stage → Quality Check', 'Update stage → Ready for Shipment', 'View product lifecycle'],
  },
  [ROLES.DISTRIBUTOR]: {
    color: '#f59e0b',
    icon: '🚚',
    title: 'Distributor',
    description: 'Manage shipment and transit logistics for products.',
    abilities: ['Update stage → In Transit', 'Update stage → Shipment Received', 'Update stage → Warehouse', 'Update stage → Out for Delivery'],
  },
  [ROLES.RETAILER]: {
    color: '#10b981',
    icon: '🏪',
    title: 'Retailer',
    description: 'Confirm product receipt and manage store-side lifecycle.',
    abilities: ['Update stage → Received at Store', 'Update stage → Available for Sale', 'Update stage → Sold', 'Confirm product receipt'],
  },
  [ROLES.CUSTOMER]: {
    color: '#8b5cf6',
    icon: '👤',
    title: 'Customer',
    description: 'Verify product authenticity and view complete supply chain history.',
    abilities: ['Verify product by ID or Code', 'View complete product history', 'Check current product stage', 'Confirm product authenticity'],
  },
};

export default function RoleDashboard({ userRole }) {
  const info = ROLE_INFO[userRole];
  if (!info) return null;

  const allRoles = [ROLES.MANUFACTURER, ROLES.DISTRIBUTOR, ROLES.RETAILER, ROLES.CUSTOMER];

  return (
    <div className="animate-in" style={{ marginBottom: 32 }}>
      {/* Current role card */}
      <div style={{
        background: `linear-gradient(135deg, ${info.color}14, ${info.color}06)`,
        border: `1px solid ${info.color}30`,
        borderRadius: 16,
        padding: '24px 28px',
        marginBottom: 24,
        display: 'flex', alignItems: 'flex-start', gap: 20,
      }}>
        <div style={{
          width: 56, height: 56,
          background: info.color + '20',
          borderRadius: 14,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 26,
          border: `1px solid ${info.color}40`,
          flexShrink: 0,
        }}>{info.icon}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <span style={{ fontWeight: 800, fontSize: 20 }}>Your Role: {info.title}</span>
            <div className="badge" style={{ background: info.color + '20', color: info.color, border: `1px solid ${info.color}40` }}>
              Active
            </div>
          </div>
          <p style={{ color: 'var(--text2)', fontSize: 14, marginBottom: 14, lineHeight: 1.5 }}>{info.description}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {info.abilities.map((a, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '4px 12px',
                background: 'var(--bg2)',
                border: '1px solid var(--border)',
                borderRadius: 6,
                fontSize: 12,
                color: 'var(--text2)',
              }}>
                <span style={{ color: info.color }}>✓</span> {a}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Role comparison */}
      <div style={{ marginBottom: 8 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text3)', marginBottom: 12 }}>
          Supply Chain Roles
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
          {allRoles.map(role => {
            const r = ROLE_INFO[role];
            const isMe = role === userRole;
            return (
              <div key={role} style={{
                background: isMe ? r.color + '10' : 'var(--bg2)',
                border: `1px solid ${isMe ? r.color + '40' : 'var(--border)'}`,
                borderRadius: 10,
                padding: '14px 16px',
                opacity: isMe ? 1 : 0.6,
                transition: 'all 0.2s',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: 18 }}>{r.icon}</span>
                  <span style={{ fontWeight: 700, fontSize: 13, color: isMe ? r.color : 'var(--text)' }}>{r.title}</span>
                  {isMe && <div className="badge" style={{ background: r.color + '20', color: r.color, border: `1px solid ${r.color}40`, marginLeft: 'auto', fontSize: 9 }}>You</div>}
                </div>
                <p style={{ fontSize: 11, color: 'var(--text3)', lineHeight: 1.4 }}>{r.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
