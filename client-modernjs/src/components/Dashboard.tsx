import React, { Suspense } from 'react';
import './Dashboard.css';
// @ts-ignore
import Sidebar from 'remote/Sidebar';
import { useStudents } from '../hooks/useStudents';

const Dashboard = () => {
  const { students, loading, error, refetch } = useStudents();

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar consumido de config-root */}
      <Suspense fallback={<div>Cargando sidebar...</div>}>
        <Sidebar />
      </Suspense>

      {/* Dashboard Content */}
      <div style={{ marginLeft: '280px', flex: 1, background: '#f7fafc', padding: '2rem' }}>
        <div className="dashboard-container">
          <div className="dashboard-header">
            <h1 className="dashboard-title">📊 Dashboard de Estudiantes</h1>
            <p className="dashboard-subtitle">Sistema de gestión escolar</p>
          </div>

          <div className="dashboard-content">
            {/* Estado de error */}
            {error && (
              <div style={{
                background: '#fed7d7',
                color: '#c53030',
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span>❌ Error: {error}</span>
                <button 
                  onClick={refetch}
                  style={{
                    background: '#c53030',
                    color: 'white',
                    border: 'none',
                    padding: '0.5rem 1rem',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Reintentar
                </button>
              </div>
            )}

            <div className="table-wrapper">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Grado</th>
                    <th>Grupo</th>
                    <th>Sexo</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={4} className="empty-state">
                        <div className="empty-content">
                          <span className="empty-icon">⏳</span>
                          <p>Cargando estudiantes...</p>
                        </div>
                      </td>
                    </tr>
                  ) : students.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="empty-state">
                        <div className="empty-content">
                          <span className="empty-icon">📚</span>
                          <p>No hay estudiantes registrados</p>
                          <small>Los datos se cargarán próximamente</small>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    students.map((student) => (
                      <tr key={student.id}>
                        <td>{student.nombre}</td>
                        <td>{student.grado}</td>
                        <td>{student.grupo}</td>
                        <td>{student.sexo}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="dashboard-footer">
              <p className="footer-text">
                Total de registros: <strong>{students.length}</strong>
                {loading && <span style={{ marginLeft: '1rem', color: '#718096' }}>⏳ Cargando...</span>}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
