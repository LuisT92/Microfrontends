/**
 * API Configuration
 * 
 * Cambia esta URL cuando tengas el backend real disponible.
 * Por ahora usa datos dummy en memoria.
 */

export const API_CONFIG = {
  // TODO: Cambiar esta URL cuando tengas el endpoint real
  // Ejemplo: baseUrl: 'http://localhost:3000/api',
  baseUrl: 'DUMMY', // Indica que estamos usando datos dummy
  
  endpoints: {
    students: '/students',
    dashboard: '/dashboard',
    // Agrega más endpoints aquí según necesites
  }
};

/**
 * Helper para construir URLs de API
 */
export const getApiUrl = (endpoint: string): string => {
  if (API_CONFIG.baseUrl === 'DUMMY') {
    return 'DUMMY';
  }
  return `${API_CONFIG.baseUrl}${endpoint}`;
};
