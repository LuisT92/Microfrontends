import React, { Suspense } from 'react';
// @ts-ignore
import Sidebar from 'remote/Sidebar';
// @ts-ignore
import Dashboard from 'remote/Dashboard';

const Loading = () => (
  <div style={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '200px',
    color: '#667eea',
    fontSize: '1.2rem'
  }}>
    <span>⏳ Cargando...</span>
  </div>
);

const Index = (): JSX.Element => {
  return (
    <div style={{
      minHeight: '100vh',
      background: '#f7fafc',
      display: 'flex'
    }}>
      {/* Sidebar - Microfrontend 1 */}
      <Suspense fallback={<Loading />}>
        <Sidebar />
      </Suspense>

      {/* Dashboard - Microfrontend 2 */}
      <div style={{ marginLeft: '280px', padding: '2rem', flex: 1 }}>
        <Suspense fallback={<Loading />}>
          <Dashboard />
        </Suspense>
      </div>

      {/* Indicador de arquitectura */}
      <div style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        background: 'rgba(102, 126, 234, 0.9)',
        color: 'white',
        padding: '12px 20px',
        borderRadius: '8px',
        fontSize: '0.85rem',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        backdropFilter: 'blur(10px)'
      }}>
        <strong>🔗 Module Federation</strong>
        <div style={{ fontSize: '0.75rem', marginTop: '4px', opacity: 0.9 }}>
          Host: client-modernjs<br />
          Remote: config-root
        </div>
      </div>
    </div>
  );
};

export default Index;
