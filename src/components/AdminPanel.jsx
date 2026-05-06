import React, { useState } from 'react';
import { ethers } from 'ethers';

const GRANTS = [
  { key: 'manufacturer', label: 'Manufacturer', icon: '🏭', color: '#3b82f6', fn: 'grantManufacturer',
    desc: 'Can register new products on blockchain' },
  { key: 'distributor',  label: 'Distributor',  icon: '🚚', color: '#f59e0b', fn: 'grantDistributor',
    desc: 'Can update shipment & transit stages' },
  { key: 'retailer',    label: 'Retailer',     icon: '🏪', color: '#10b981', fn: 'grantRetailer',
    desc: 'Can confirm receipt and manage store stages' },
];

export default function AdminPanel({ contract }) {
  const [addresses, setAddresses] = useState({ manufacturer: '', distributor: '', retailer: '' });
  const [loading, setLoading]     = useState({});
  const [results, setResults]     = useState({});
  const [errors, setErrors]       = useState({});

  const handleGrant = async (grant) => {
    const addr = addresses[grant.key].trim();
    if (!ethers.isAddress(addr)) {
      setErrors(e => ({ ...e, [grant.key]: 'Invalid Ethereum address' })); return;
    }
    setLoading(l => ({ ...l, [grant.key]: true }));
    setErrors(e => ({ ...e, [grant.key]: null }));
    setResults(r => ({ ...r, [grant.key]: null }));
    try {
      const tx = await contract[grant.fn](addr);
      await tx.wait();
      setResults(r => ({ ...r, [grant.key]: `${grant.label} role granted to ${addr.slice(0,10)}…` }));
      setAddresses(a => ({ ...a, [grant.key]: '' }));
    } catch (err) {
      setErrors(e => ({ ...e, [grant.key]: err.reason || err.message || 'Transaction failed' }));
    } finally {
      setLoading(l => ({ ...l, [grant.key]: false }));
    }
  };

  return (
    <div className="card animate-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <div style={{ width: 36, height: 36, background: '#ef444420', border: '1px solid #ef444440', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⚙</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16 }}>Admin Panel</div>
          <div style={{ fontSize: 12, color: 'var(--text3)' }}>Grant roles to participant wallet addresses</div>
        </div>
      </div>

      <div style={{ background: '#ffaa0010', border: '1px solid #ffaa0030', borderRadius: 8, padding: '10px 14px', marginBottom: 20, fontSize: 12, color: '#ffcc44' }}>
        ⚠ Only the contract deployer (DEFAULT_ADMIN_ROLE) can grant roles. Roles are permanent on-chain.
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {GRANTS.map(grant => (
          <div key={grant.key} style={{
            background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 10, padding: 16,
            borderLeft: `3px solid ${grant.color}`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{ fontSize: 18 }}>{grant.icon}</span>
              <span style={{ fontWeight: 700, color: grant.color }}>{grant.label}</span>
              <span style={{ fontSize: 12, color: 'var(--text3)' }}>— {grant.desc}</span>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <input className="input" style={{ flex: 1 }}
                value={addresses[grant.key]}
                onChange={e => setAddresses(a => ({ ...a, [grant.key]: e.target.value }))}
                placeholder="0x... wallet address" />
              <button className="btn" disabled={loading[grant.key]}
                style={{ background: grant.color, color: '#fff', flexShrink: 0 }}
                onClick={() => handleGrant(grant)}>
                {loading[grant.key] ? <span className="spinner" /> : 'Grant Role'}
              </button>
            </div>
            {errors[grant.key] && (
              <div style={{ marginTop: 8, fontSize: 12, color: '#ff7777' }}>⚠ {errors[grant.key]}</div>
            )}
            {results[grant.key] && (
              <div style={{ marginTop: 8, fontSize: 12, color: 'var(--success)' }}>✅ {results[grant.key]}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
