import React from 'react';
import './Dashboard.css';

interface Student {
  id: number;
  nombre: string;
  grado: string;
  grupo: string;
  sexo: string;
}

const Dashboard = () => {
  // Array vacío por ahora, el usuario agregará datos después
  const students: Student[] = [];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">📊 Dashboard de Estudiantes</h1>
        <p className="dashboard-subtitle">Sistema de gestión escolar</p>
      </div>

      <div className="dashboard-content">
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
              {students.length === 0 ? (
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
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
