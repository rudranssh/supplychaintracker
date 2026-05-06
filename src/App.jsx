import React, { useState } from 'react';
import { useWallet } from './hooks/useWallet';
import { ROLES } from './utils/contract';
import Header from './components/Header';
import ConnectScreen from './components/ConnectScreen';
import RoleDashboard from './components/RoleDashboard';
import StatsBar from './components/StatsBar';
import RegisterProduct from './components/RegisterProduct';
import UpdateStage from './components/UpdateStage';
import VerifyProduct from './components/VerifyProduct';
import AdminPanel from './components/AdminPanel';

// Tabs visible per role
const ROLE_TABS = {
  [ROLES.ADMIN]:        ['verify', 'admin'],
  [ROLES.MANUFACTURER]: ['register', 'update', 'verify'],
  [ROLES.DISTRIBUTOR]:  ['update', 'verify'],
  [ROLES.RETAILER]:     ['update', 'verify'],
  [ROLES.CUSTOMER]:     ['verify'],
};

const TAB_META = {
  register: { label: 'Register Product', icon: '📦' },
  update:   { label: 'Update Stage',     icon: '🔄' },
  verify:   { label: 'Verify Product',   icon: '🔍' },
  admin:    { label: 'Admin Panel',      icon: '⚙' },
};

export default function App() {
  const { account, contract, userRole, isLoading, error, chainId, connect, disconnect } = useWallet();
  const [activeTab, setActiveTab] = useState('verify');

  const availableTabs = userRole ? (ROLE_TABS[userRole] || ['verify']) : [];

  // If current tab not available for new role, switch to first available
  const currentTab = availableTabs.includes(activeTab) ? activeTab : availableTabs[0] || 'verify';

  return (
    <div>
      <Header
        account={account} userRole={userRole} chainId={chainId}
        onConnect={connect} onDisconnect={disconnect} isLoading={isLoading}
      />

      {!account ? (
        <ConnectScreen onConnect={connect} isLoading={isLoading} error={error} />
      ) : (
        <main style={{ maxWidth: 960, margin: '0 auto', padding: '32px 24px' }}>
          <StatsBar contract={contract} userRole={userRole} />

          <RoleDashboard userRole={userRole} />

          {/* Tab nav */}
          <div style={{ display: 'flex', gap: 4, marginBottom: 24, background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, padding: 4 }}>
            {availableTabs.map(tab => {
              const m = TAB_META[tab];
              const isActive = tab === currentTab;
              return (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  style={{
                    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                    padding: '9px 12px', borderRadius: 7, border: 'none', cursor: 'pointer',
                    fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: 13,
                    background: isActive ? 'var(--bg3)' : 'transparent',
                    color: isActive ? 'var(--text)' : 'var(--text3)',
                    borderBottom: isActive ? '2px solid var(--accent)' : '2px solid transparent',
                    transition: 'all 0.15s',
                  }}>
                  <span>{m.icon}</span> {m.label}
                </button>
              );
            })}
          </div>

          {/* Tab content */}
          <div key={currentTab}>
            {currentTab === 'register' && <RegisterProduct contract={contract} />}
            {currentTab === 'update'   && <UpdateStage contract={contract} userRole={userRole} />}
            {currentTab === 'verify'   && <VerifyProduct contract={contract} />}
            {currentTab === 'admin'    && <AdminPanel contract={contract} />}
          </div>
        </main>
      )}
    </div>
  );
}
