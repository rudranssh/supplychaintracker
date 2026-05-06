import React, { useState } from 'react';
import { STAGE_COLORS } from '../utils/contract';

function TimelineStep({ step, index, total }) {
  const color = STAGE_COLORS[step.stage] || '#888';
  const isLast = index === total - 1;
  const date = new Date(Number(step.timestamp) * 1000);

  return (
    <div style={{ display: 'flex', gap: 16 }}>
      {/* Line + dot */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 24, flexShrink: 0 }}>
        <div style={{
          width: 24, height: 24, borderRadius: '50%',
          background: color + '25',
          border: `2px solid ${color}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 10, color, fontWeight: 700, flexShrink: 0,
        }}>{index + 1}</div>
        {!isLast && <div style={{ flex: 1, width: 2, background: 'var(--border)', minHeight: 24, marginTop: 4 }} />}
      </div>

      {/* Content */}
      <div style={{ paddingBottom: isLast ? 0 : 20, flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
          <div className="badge" style={{ background: color + '20', color, border: `1px solid ${color}40` }}>
            {step.stage}
          </div>
          <span style={{ fontSize: 11, color: 'var(--text3)', fontFamily: 'JetBrains Mono, monospace' }}>
            {date.toLocaleDateString()} {date.toLocaleTimeString()}
          </span>
        </div>
        <div style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 3 }}>
          📍 {step.location}
        </div>
        {step.notes && (
          <div style={{ fontSize: 12, color: 'var(--text3)', fontStyle: 'italic' }}>{step.notes}</div>
        )}
        <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 4 }}>
          By: <span className="mono" style={{ color: 'var(--text2)' }}>
            {step.updatedBy.slice(0,8)}…{step.updatedBy.slice(-6)}
          </span>
          {step.role && <span style={{ marginLeft: 6, color: 'var(--text3)' }}>({step.role})</span>}
        </div>
      </div>
    </div>
  );
}

export default function VerifyProduct({ contract }) {
  const [searchId, setSearchId]     = useState('');
  const [searchCode, setSearchCode] = useState('');
  const [product, setProduct]       = useState(null);
  const [history, setHistory]       = useState([]);
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState(null);

  const search = async (byCode = false) => {
    const val = byCode ? searchCode.trim() : searchId.trim();
    if (!val) { setError(byCode ? 'Enter a product code' : 'Enter a product ID'); return; }
    setLoading(true); setError(null); setProduct(null); setHistory([]);
    try {
      let p, id;
      if (byCode) {
        p = await contract.getProductByCode(val);
        id = p.id;
      } else {
        id = parseInt(val);
        p = await contract.getProduct(id);
      }
      const h = await contract.getHistory(id);
      setProduct(p);
      setHistory([...h]);
    } catch (err) {
      setError('Product not found. Check the ID or code.');
    } finally {
      setLoading(false);
    }
  };

  const currentColor = product ? (STAGE_COLORS[product.currentStage] || '#888') : 'var(--accent)';

  return (
    <div className="card animate-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <div style={{ width: 36, height: 36, background: '#8b5cf620', border: '1px solid #8b5cf640', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🔍</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16 }}>Verify Product Authenticity</div>
          <div style={{ fontSize: 12, color: 'var(--text3)' }}>Search by Product ID or Product Code</div>
        </div>
      </div>

      {/* Search row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr auto', gap: 8, alignItems: 'flex-end', marginBottom: 20 }}>
        <div>
          <label className="label">Product ID</label>
          <input className="input" type="number" min="1" value={searchId} onChange={e => setSearchId(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && search(false)} placeholder="e.g. 1" />
        </div>
        <button className="btn btn-primary" onClick={() => search(false)} disabled={loading} style={{ marginTop: 18 }}>
          {loading ? <span className="spinner" /> : 'Search'}
        </button>
        <div>
          <label className="label">Product Code</label>
          <input className="input" value={searchCode} onChange={e => setSearchCode(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && search(true)} placeholder="e.g. PRD-2024-001" />
        </div>
        <button className="btn btn-secondary" onClick={() => search(true)} disabled={loading} style={{ marginTop: 18 }}>
          {loading ? <span className="spinner" /> : 'Search'}
        </button>
      </div>

      {error && (
        <div style={{ background: '#ff444414', border: '1px solid #ff444430', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 13, color: '#ff7777' }}>
          ⚠ {error}
        </div>
      )}

      {product && (
        <div className="animate-in">
          {/* Product info */}
          <div style={{
            background: `linear-gradient(135deg, ${currentColor}12, transparent)`,
            border: `1px solid ${currentColor}30`,
            borderRadius: 12, padding: 20, marginBottom: 20,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                  <span style={{ fontWeight: 800, fontSize: 20 }}>{product.name}</span>
                  <div className="badge" style={{ background: currentColor + '20', color: currentColor, border: `1px solid ${currentColor}40` }}>
                    {product.currentStage}
                  </div>
                </div>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: 'var(--text3)' }}>
                  ID: #{product.id.toString()} · Code: {product.productCode}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', background: '#00cc8814', border: '1px solid #00cc8830', borderRadius: 8 }}>
                <span style={{ color: 'var(--success)', fontSize: 16 }}>✅</span>
                <span style={{ color: 'var(--success)', fontSize: 13, fontWeight: 700 }}>Authentic</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 10 }}>
              {[
                ['Category',     product.category],
                ['Batch No.',    product.batchNumber],
                ['Manufacturer', product.manufacturerName],
                ['Origin',       product.originLocation],
                ['Registered',   new Date(Number(product.createdAt) * 1000).toLocaleDateString()],
                ['Mfg. Address', product.manufacturer.slice(0,10) + '…'],
              ].map(([k, v]) => (
                <div key={k} style={{ background: 'var(--bg2)', borderRadius: 8, padding: '10px 12px', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 10, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 3 }}>{k}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{v}</div>
                </div>
              ))}
            </div>

            {product.description && (
              <div style={{ marginTop: 12, padding: '10px 14px', background: 'var(--bg2)', borderRadius: 8, border: '1px solid var(--border)', fontSize: 13, color: 'var(--text2)', lineHeight: 1.5 }}>
                {product.description}
              </div>
            )}
          </div>

          {/* Timeline */}
          <div>
            <div style={{ fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
              Supply Chain History
              <div className="badge" style={{ background: 'var(--bg3)', color: 'var(--text2)', border: '1px solid var(--border)' }}>
                {history.length} events
              </div>
            </div>
            <div style={{ padding: '0 4px' }}>
              {history.map((step, i) => (
                <TimelineStep key={i} step={step} index={i} total={history.length} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
