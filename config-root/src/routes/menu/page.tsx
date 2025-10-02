import { Helmet } from '@modern-js/runtime/head';
import Sidebar from '../../components/Sidebar';

const Index = () => (
  <div style={{ 
    minHeight: '100vh', 
    display: 'flex',
  }}>
    <Helmet>
      <link
        rel="icon"
        type="image/x-icon"
        href="https://lf3-static.bytednsdoc.com/obj/eden-cn/uhbfnupenuhf/favicon.ico"
      />
      <title>Menu - Sidebar</title>
    </Helmet>
    
    <Sidebar />
    
    <div style={{
      flex: 1,
      padding: '2rem',
      marginLeft: '280px',
      background: '#f7fafc',
      transition: 'margin-left 0.3s ease'
    }}>
      <h1 style={{ color: '#2d3748' }}>Bienvenido al Sistema</h1>
      <p style={{ color: '#4a5568' }}>Sidebar navegación activa</p>
    </div>
  </div>
);

export default Index;
