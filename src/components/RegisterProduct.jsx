import React, { useState } from 'react';

const INITIAL = {
  productCode: '', name: '', category: '', batchNumber: '',
  manufacturerName: '', originLocation: '', description: ''
};

const CATEGORIES = ['Electronics', 'Pharmaceuticals', 'Food & Beverage', 'Automotive', 'Textiles', 'Chemicals', 'Machinery', 'Other'];

export default function RegisterProduct({ contract }) {
  const [form, setForm]       = useState(INITIAL);
  const [loading, setLoading] = useState(false);
  const [result, setResult]   = useState(null);
  const [error, setError]     = useState(null);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    const required = ['productCode','name','category','batchNumber','manufacturerName','originLocation'];
    const missing = required.filter(k => !form[k].trim());
    if (missing.length) { setError(`Please fill: ${missing.join(', ')}`); return; }

    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const tx = await contract.registerProduct(
        form.productCode.trim(), form.name.trim(), form.category,
        form.batchNumber.trim(), form.manufacturerName.trim(),
        form.originLocation.trim(), form.description.trim()
      );
      const receipt = await tx.wait();
      const event = receipt.logs.find(l => l.fragment?.name === 'ProductRegistered');
      const id = event ? event.args[0].toString() : '—';
      setResult({ txHash: receipt.hash, productId: id });
      setForm(INITIAL);
    } catch (err) {
      setError(err.reason || err.message || 'Transaction failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card animate-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
        <div style={{ width: 36, height: 36, background: '#3b82f620', border: '1px solid #3b82f640', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🏭</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16 }}>Register Product</div>
          <div style={{ fontSize: 12, color: 'var(--text3)' }}>Manufacturer only — records product on blockchain</div>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 14 }}>
        <div>
          <label className="label">Product Code *</label>
          <input className="input" name="productCode" value={form.productCode} onChange={handleChange} placeholder="e.g. PRD-2024-001" />
        </div>
        <div>
          <label className="label">Product Name *</label>
          <input className="input" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Industrial Sensor X200" />
        </div>
        <div>
          <label className="label">Category *</label>
          <select className="input" name="category" value={form.category} onChange={handleChange}>
            <option value="">Select category…</option>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Batch Number *</label>
          <input className="input" name="batchNumber" value={form.batchNumber} onChange={handleChange} placeholder="e.g. BATCH-2024-Q1-001" />
        </div>
        <div>
          <label className="label">Manufacturer Name *</label>
          <input className="input" name="manufacturerName" value={form.manufacturerName} onChange={handleChange} placeholder="Your company name" />
        </div>
        <div>
          <label className="label">Origin Location *</label>
          <input className="input" name="originLocation" value={form.originLocation} onChange={handleChange} placeholder="e.g. Mumbai, India" />
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <label className="label">Description</label>
        <textarea className="input" name="description" value={form.description} onChange={handleChange}
          placeholder="Product description, specifications, etc." rows={3}
          style={{ resize: 'vertical' }} />
      </div>

      {error && (
        <div style={{ background: '#ff444414', border: '1px solid #ff444430', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 13, color: '#ff7777' }}>
          ⚠ {error}
        </div>
      )}

      {result && (
        <div style={{ background: '#00cc8814', border: '1px solid #00cc8830', borderRadius: 8, padding: '14px', marginBottom: 16, fontSize: 13 }}>
          <div style={{ fontWeight: 700, color: 'var(--success)', marginBottom: 8 }}>✅ Product Registered!</div>
          <div style={{ color: 'var(--text2)' }}>Product ID: <span className="mono" style={{ color: 'var(--accent)' }}>#{result.productId}</span></div>
          <div style={{ color: 'var(--text2)', marginTop: 4 }}>Tx: <span className="mono" style={{ color: 'var(--text3)', fontSize: 11 }}>{result.txHash.slice(0,20)}…</span></div>
        </div>
      )}

      <button className="btn btn-primary" onClick={handleSubmit} disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
        {loading ? <><span className="spinner" /> Registering on Blockchain…</> : '⛓ Register Product'}
      </button>
    </div>
  );
}
