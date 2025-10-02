import React, { useState } from 'react';
import './Sidebar.css';

interface MenuItem {
  id: string;
  label: string;
  icon?: string;
  onClick?: () => void;
}

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const menuItems: MenuItem[] = [
    { id: '1', label: 'Dashboard', icon: '📊' },
    { id: '2', label: 'Estudiantes', icon: '👨‍🎓' },
    { id: '3', label: 'Cursos', icon: '📚' },
    { id: '4', label: 'Reportes', icon: '📈' },
    { id: '5', label: 'Configuración', icon: '⚙️' },
    { id: '6', label: 'Ayuda', icon: '❓' },
  ];

  const handleMenuItemClick = (item: MenuItem) => {
    console.log(`Clicked: ${item.label}`);
    if (item.onClick) {
      item.onClick();
    }
  };

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      {/* Sidebar Header */}
      <div className="sidebar-header">
        {!isCollapsed && (
          <div className="sidebar-brand">
            <span className="brand-icon">🎓</span>
            <h2 className="brand-title">EduSystem</h2>
          </div>
        )}
        <button
          className="toggle-button"
          onClick={toggleSidebar}
          aria-label={isCollapsed ? 'Expandir sidebar' : 'Colapsar sidebar'}
        >
          {isCollapsed ? '→' : '←'}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <nav className="sidebar-nav">
        <ul className="sidebar-menu">
          {menuItems.map((item) => (
            <li key={item.id} className="sidebar-item">
              <button
                className="sidebar-link"
                onClick={() => handleMenuItemClick(item)}
                title={isCollapsed ? item.label : ''}
              >
                <span className="sidebar-icon">{item.icon}</span>
                {!isCollapsed && (
                  <span className="sidebar-label">{item.label}</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        <div className="user-info">
          <span className="user-avatar">👤</span>
          {!isCollapsed && (
            <div className="user-details">
              <p className="user-name">Usuario</p>
              <p className="user-role">Administrador</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
