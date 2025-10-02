import { Helmet } from '@modern-js/runtime/head';
import Dashboard from '../../components/Dashboard';

const Index = () => (
  <div style={{ 
    minHeight: '100vh', 
    background: '#f7fafc',
    padding: '20px'
  }}>
    <Helmet>
      <title>Dashboard - Remote Module</title>
    </Helmet>
    <Dashboard />
  </div>
);

export default Index;