import { useState, useEffect } from 'react';
import { API_CONFIG, getApiUrl } from '../config/api';

export interface Student {
  id: number;
  nombre: string;
  grado: string;
  grupo: string;
  sexo: string;
}

interface UseStudentsReturn {
  students: Student[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

/**
 * Custom hook para cargar estudiantes
 * 
 * Por ahora usa datos dummy. Cuando tengas el endpoint real:
 * 1. Cambia API_CONFIG.baseUrl en src/config/api.ts
 * 2. Este hook automáticamente hará fetch al endpoint real
 */
export const useStudents = (): UseStudentsReturn => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError(null);

      const url = getApiUrl(API_CONFIG.endpoints.students);

      // Si estamos usando datos dummy
      if (url === 'DUMMY') {
        // Simular delay de red
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Datos dummy
        const dummyData: Student[] = [
          { id: 1, nombre: 'Ana García', grado: '1°', grupo: 'A', sexo: 'F' },
          { id: 2, nombre: 'Carlos López', grado: '1°', grupo: 'A', sexo: 'M' },
          { id: 3, nombre: 'María Rodríguez', grado: '2°', grupo: 'B', sexo: 'F' },
          { id: 4, nombre: 'Juan Martínez', grado: '2°', grupo: 'B', sexo: 'M' },
          { id: 5, nombre: 'Laura Sánchez', grado: '3°', grupo: 'A', sexo: 'F' },
          { id: 6, nombre: 'Pedro Ramírez', grado: '3°', grupo: 'C', sexo: 'M' },
          { id: 7, nombre: 'Sofia Torres', grado: '1°', grupo: 'B', sexo: 'F' },
          { id: 8, nombre: 'Diego Flores', grado: '2°', grupo: 'A', sexo: 'M' },
        ];
        
        setStudents(dummyData);
        console.log('✅ Datos dummy cargados:', dummyData.length, 'estudiantes');
      } else {
        // Fetch real del backend
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        setStudents(data);
        console.log('✅ Datos cargados desde API:', data.length, 'estudiantes');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
      setError(errorMessage);
      console.error('❌ Error al cargar estudiantes:', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return {
    students,
    loading,
    error,
    refetch: fetchStudents,
  };
};
