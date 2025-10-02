# 📡 Configuración de API

Este documento explica cómo cambiar de datos dummy a tu API real.

## 🎯 Estado Actual

El Dashboard está usando **datos dummy** (8 estudiantes de ejemplo).

## 🔄 Cómo cambiar a tu API Real

### Paso 1: Actualiza la configuración de API

Edita el archivo: `src/config/api.ts`

```typescript
export const API_CONFIG = {
  // Cambia 'DUMMY' por la URL de tu backend
  baseUrl: 'http://localhost:3000/api',  // 👈 Cambia esto
  
  endpoints: {
    students: '/students',  // GET http://localhost:3000/api/students
    dashboard: '/dashboard',
  }
};
```

### Paso 2: Tu API debe retornar este formato

```json
[
  {
    "id": 1,
    "nombre": "Ana García",
    "grado": "1°",
    "grupo": "A",
    "sexo": "F"
  },
  {
    "id": 2,
    "nombre": "Carlos López",
    "grado": "1°",
    "grupo": "A",
    "sexo": "M"
  }
]
```

### Paso 3: Configura CORS en tu backend

Si tu backend está en `config-root`, agrega:

```typescript
import cors from 'cors';

app.use(cors({
  origin: ['http://localhost:4200', 'http://localhost:8080']
}));
```

## 🧪 Verificar que funciona

1. Cambia `baseUrl` en `src/config/api.ts`
2. Recarga el Dashboard en Angular: `http://localhost:4200/dashboard`
3. Abre la consola (F12) y deberías ver:
   ```
   ✅ Datos cargados desde API: X estudiantes
   ```

## 🐛 Solución de Problemas

### Error de CORS

```
Access to fetch at 'http://localhost:3000/api/students' from origin 'http://localhost:8080' 
has been blocked by CORS policy
```

**Solución:** Configura CORS en tu backend (ver Paso 3).

### Error 404

```
❌ Error: Error 404: Not Found
```

**Solución:** Verifica que el endpoint existe y está correcto en `API_CONFIG.endpoints`.

### Error de red

```
❌ Error: Failed to fetch
```

**Solución:** Verifica que tu backend esté corriendo.

## 📂 Archivos relevantes

- `src/config/api.ts` - Configuración de endpoints
- `src/hooks/useStudents.ts` - Lógica de fetch
- `src/components/Dashboard.tsx` - Componente que usa los datos

## 💡 Tip

Puedes mantener los datos dummy para desarrollo y cambiar solo en producción usando variables de entorno:

```typescript
export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_URL || 'DUMMY',
  // ...
};
```

Y luego:

```bash
# Desarrollo con dummy
npm run dev

# Desarrollo con API real
VITE_API_URL=http://localhost:3000/api npm run dev
```
