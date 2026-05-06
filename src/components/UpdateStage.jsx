import React, { useState } from 'react';
import { ROLES, ROLE_ALLOWED_STAGES, STAGE_COLORS } from '../utils/contract';

const ROLE_META = {
  [ROLES.MANUFACTURER]: { icon: '🏭', color: '#3b82f6', label: 'Manufacturer' },
  [ROLES.DISTRIBUTOR]:  { icon: '🚚', color: '#f59e0b', label: 'Distributor' },
  [ROLES.RETAILER]:     { icon: '🏪', color: '#10b981', label: 'Retailer' },
};

export default function UpdateStage({ contract, userRole }) {
  const [productId, setProductId] = useState('');
  const [stage, setStage]         = useState('');
  const [location, setLocation]   = useState('');
  const [notes, setNotes]         = useState('');
  const [loading, setLoading]     = useState(false);
  const [result, setResult]       = useState(null);
  const [error, setError]         = useState(null);

  const allowedStages = ROLE_ALLOWED_STAGES[userRole] || [];
  const meta = ROLE_META[userRole];

  const handleSubmit = async () => {
    if (!productId.trim() || !stage || !location.trim()) {
      setError('Please fill in Product ID, Stage, and Location.'); return;
    }
    setLoading(true); setError(null); setResult(null);
    try {
      const tx = await contract.updateStage(
        parseInt(productId), stage, location.trim(), notes.trim(), meta?.label || userRole
      );
      const receipt = await tx.wait();
      setResult({ txHash: receipt.hash, stage, productId });
      setStage(''); setLocation(''); setNotes('');
    } catch (err) {
      setError(err.reason || err.message || 'Transaction failed');
    } finally {
      setLoading(false);
    }
  };

  if (allowedStages.length === 0) {
    return (
      <div className="card animate-in" style={{ opacity: 0.6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div style={{ fontSize: 24 }}>🔒</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>Update Stage</div>
            <div style={{ fontSize: 12, color: 'var(--text3)' }}>Your role does not have permission to update stages</div>
          </div>
        </div>
        <div style={{ padding: '16px', background: 'var(--bg3)', borderRadius: 8, fontSize: 13, color: 'var(--text2)' }}>
          As a <strong style={{ color: 'var(--text)' }}>{userRole}</strong>, you can only view and verify products. Stage updates are restricted to Manufacturers, Distributors, and Retailers.
        </div>
      </div>
    );
  }

  return (
    <div className="card animate-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
        <div style={{ width: 36, height: 36, background: (meta?.color || '#888') + '20', border: `1px solid ${meta?.color || '#888'}40`, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>
          {meta?.icon || '🔄'}
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16 }}>Update Product Stage</div>
          <div style={{ fontSize: 12, color: 'var(--text3)' }}>{meta?.label} — update allowed stages only</div>
        </div>
      </div>

      {/* Allowed stages preview */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
        {allowedStages.map(s => (
          <div key={s} className="badge" style={{
            background: (STAGE_COLORS[s] || '#888') + '20',
            color: STAGE_COLORS[s] || '#888',
            border: `1px solid ${STAGE_COLORS[s] || '#888'}40`,
          }}>
            {s}
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: 14 }}>
        <div>
          <label className="label">Product ID *</label>
          <input className="input" type="number" min="1" value={productId} onChange={e => setProductId(e.target.value)} placeholder="e.g. 1" />
        </div>
        <div>
          <label className="label">New Stage *</label>
          <select className="input" value={stage} onChange={e => setStage(e.target.value)}>
            <option value="">Select stage…</option>
            {allowedStages.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label className="label">Current Location *</label>
          <input className="input" value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. Delhi Warehouse, India" />
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <label className="label">Notes</label>
        <textarea className="input" value={notes} onChange={e => setNotes(e.target.value)}
          placeholder="Additional details about this stage update…" rows={2} style={{ resize: 'vertical' }} />
      </div>

      {error && (
        <div style={{ background: '#ff444414', border: '1px solid #ff444430', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 13, color: '#ff7777' }}>
          ⚠ {error}
        </div>
      )}
      {result && (
        <div style={{ background: '#00cc8814', border: '1px solid #00cc8830', borderRadius: 8, padding: '14px', marginBottom: 16, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: 'var(--success)', marginBottom: 6 }}>✅ Stage Updated!</div>
          <div style={{ color: 'var(--text2)' }}>Product <span className="mono" style={{ color: 'var(--accent)' }}>#{result.productId}</span> → <strong style={{ color: STAGE_COLORS[result.stage] || 'var(--text)' }}>{result.stage}</strong></div>
          <div style={{ color: 'var(--text3)', marginTop: 4, fontSize: 11, fontFamily: 'JetBrains Mono, monospace' }}>{result.txHash.slice(0,20)}…</div>
        </div>
      )}

      <button className="btn btn-primary" onClick={handleSubmit} disabled={loading} style={{ width: '100%', justifyContent: 'center', background: meta?.color || 'var(--accent)', color: '#fff' }}>
        {loading ? <><span className="spinner" /> Updating Stage…</> : '🔄 Update Stage on Blockchain'}
      </button>
    </div>
  );
}
