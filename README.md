# 🚀 Module Federation - Arquitectura en Cascada

Arquitectura de microfrontends usando **Module Federation** con Modern.js (React) y Angular.

## 📐 Arquitectura

```
┌─────────────────────────────────────────────────────┐
│  angular-host (Angular 19 + Webpack)               │
│  Puerto: 4200                                       │
│  http://localhost:4200/dashboard                   │
└─────────────────────┬───────────────────────────────┘
                      │ consume
                      ↓
┌─────────────────────────────────────────────────────┐
│  client-modernjs (Modern.js + Rspack)              │
│  Puerto: 8080                                       │
│  Expone: ./Dashboard                                │
└─────────────────────┬───────────────────────────────┘
                      │ consume
                      ↓
┌─────────────────────────────────────────────────────┐
│  config-root (Modern.js + Rspack)                  │
│  Puerto: 3051                                       │
│  Expone: ./Sidebar                                  │
└─────────────────────────────────────────────────────┘
```

## 🎯 Flujo de Datos

1. **Angular Host** carga el Dashboard desde **client-modernjs**
2. **client-modernjs** Dashboard incluye el Sidebar de **config-root**
3. El resultado final muestra:
   - Sidebar (de config-root)
   - Dashboard con tabla de estudiantes (de client-modernjs)
   - Todo renderizado en Angular (angular-host)

## 📦 Proyectos

### 1. **config-root** (Producer Level 1)
- Framework: **Modern.js + React**
- Bundler: **Rspack**
- Puerto: **3051**
- Expone:
  - `./Sidebar` → Sidebar de navegación

**Rutas:**
- `http://localhost:3051/menu` → Sidebar
- `http://localhost:3051/dashboard` → Dashboard (solo vista)

### 2. **client-modernjs** (Producer + Consumer)
- Framework: **Modern.js + React**
- Bundler: **Rspack**
- Puerto: **8080**
- Expone:
  - `./Dashboard` → Dashboard con Sidebar integrado
- Consume:
  - `remote/Sidebar` desde config-root

**Rutas:**
- `http://localhost:8080/registro` → Dashboard completo con Sidebar

### 3. **angular-host** (Consumer Final)
- Framework: **Angular 19**
- Bundler: **Webpack** (sin Module Federation)
- Puerto: **4200**
- Consume:
  - `modernjs/Dashboard` desde client-modernjs (carga manual de script)
  - React/ReactDOM desde `window` global

**Método de consumo:** Carga directa del `remoteEntry.js` sin usar Webpack Module Federation (por incompatibilidad Webpack ↔ Rspack MF).

**Rutas:**
- `http://localhost:4200/` → Redirige a /dashboard
- `http://localhost:4200/dashboard` → Dashboard completo (React dentro de Angular)

## 🚀 Cómo Ejecutar

### Prerequisitos
- Node.js v18 o superior
- npm o pnpm

### Paso 1: Iniciar config-root (Producer)

```bash
cd config-root
npm run dev
```

✅ Verifica que esté corriendo en: `http://localhost:3051`

### Paso 2: Iniciar client-modernjs (Producer + Consumer)

```bash
cd client-modernjs
npm run dev
```

✅ Verifica que esté corriendo en: `http://localhost:8080`
✅ Verifica que puedas ver el Dashboard en: `http://localhost:8080/registro`

### Paso 3: Iniciar angular-host (Consumer)

```bash
cd angular-host
npm start
```

✅ Verifica que esté corriendo en: `http://localhost:4200`
✅ Accede a: `http://localhost:4200/dashboard`

## 🎨 Componentes Expuestos

### Sidebar (config-root)
**Ubicación:** `config-root/src/components/Sidebar.tsx`

Componente de navegación lateral con:
- Menú colapsable
- 6 items de navegación
- Header con branding
- Footer con información de usuario
- Diseño oscuro moderno

**Expuesto como:** `remote/Sidebar`

### Dashboard (client-modernjs)
**Ubicación:** `client-modernjs/src/components/Dashboard.tsx`

Componente principal que integra:
- Sidebar consumido de config-root
- Tabla de estudiantes (columnas: Nombre, Grado, Grupo, Sexo)
- Estado vacío por defecto
- Diseño responsive

**Expuesto como:** `modernjs/Dashboard`

## 🔧 Configuraciones Clave

### config-root/module-federation.config.ts
```typescript
export default createModuleFederationConfig({
  name: 'remote',
  exposes: {
    './Sidebar': './src/components/Sidebar.tsx',
  },
  // ...
});
```

### client-modernjs/module-federation.config.ts
```typescript
export default createModuleFederationConfig({
  name: 'modernjs',
  exposes: {
    './Dashboard': './src/components/Dashboard.tsx',
  },
  remotes: {
    remote: 'remote@http://localhost:3051/static/mf-manifest.json',
  },
  // ...
});
```

### angular-host/src/app/dashboard/dashboard.component.ts
```typescript
// Angular carga el remote manualmente (sin Webpack MF)
async ngOnInit() {
  await this.loadRemoteEntry(); // Carga http://localhost:8080/static/remoteEntry.js
  const modernjs = (window as any).modernjs;
  const Dashboard = await modernjs.get('./Dashboard');
  // Renderiza con React/ReactDOM desde window
}
```

## 📝 Notas Importantes

### Compatibilidad Rspack ↔ Webpack
- **Modern.js** usa **Rspack Module Federation** (más rápido)
- **Angular** usa **Webpack** pero **NO usa Webpack Module Federation**
- **Razón:** Incompatibilidad entre Webpack MF y Rspack MF
- **Solución:** Angular carga el `remoteEntry.js` manualmente como script externo

### Cómo funciona la integración Angular ↔ Modern.js
1. Angular crea un `<script>` tag que carga `http://localhost:8080/static/remoteEntry.js`
2. Esto expone `window.modernjs` (el container de Rspack MF)
3. Angular llama a `modernjs.get('./Dashboard')` para obtener el componente
4. React/ReactDOM están en `window` (expuestos por Modern.js)
5. Angular renderiza React manualmente con `ReactDOM.createRoot()`

### Shared Dependencies
- `react` y `react-dom` son compartidos entre config-root y client-modernjs
- Angular **NO** usa React directamente, obtiene React desde `window`
- Singleton: `true` garantiza una sola instancia de React entre los remotes React

### Orden de Inicio
⚠️ **IMPORTANTE:** Debes iniciar en este orden:

1. `config-root` (puerto 3051)
2. `client-modernjs` (puerto 8080)
3. `angular-host` (puerto 4200)

Si no sigues este orden, angular-host no podrá cargar los remotes.

## 🐛 Troubleshooting

### Error: "Failed to fetch remote"
**Solución:** Verifica que config-root y client-modernjs estén corriendo.

```bash
# Terminal 1
cd config-root && npm run dev

# Terminal 2  
cd client-modernjs && npm run dev

# Terminal 3
cd angular-host && npm start
```

### Error: "React is not defined"
**Solución:** Asegúrate de que client-modernjs esté compartiendo React en su configuración.

### Error: "Cannot find module 'modernjs/Dashboard'"
**Solución:** 
1. Verifica que `client-modernjs` esté corriendo en puerto 8080
2. Verifica que `webpack.config.js` tenga el remote configurado correctamente
3. Reinicia angular-host

### Puertos ya en uso
Cambia los puertos en:
- `config-root/modern.config.ts` → `server.port: 3051`
- `client-modernjs/modern.config.ts` → `server.port: 8080`
- `angular-host/angular.json` → busca port y cámbialo

## 📊 URLs de Prueba

| Aplicación | URL | Descripción |
|------------|-----|-------------|
| config-root | `http://localhost:3051/menu` | Solo Sidebar |
| config-root | `http://localhost:3051/dashboard` | Solo Dashboard (vista) |
| client-modernjs | `http://localhost:8080/registro` | Sidebar + Dashboard |
| angular-host | `http://localhost:4200/dashboard` | Todo en Angular |

## 📡 Datos y API

### Estado Actual
El Dashboard **ya está cargando datos dummy** (8 estudiantes de ejemplo) para que puedas ver cómo funciona.

### Arquitectura de Datos
Los datos se cargan desde **client-modernjs** usando el patrón:
- `src/config/api.ts` → Configuración de endpoints
- `src/hooks/useStudents.ts` → Custom hook para fetch
- `src/components/Dashboard.tsx` → Consume los datos

### Cómo cambiar a tu API Real

Ver documentación completa: [`client-modernjs/API_SETUP.md`](./client-modernjs/API_SETUP.md)

**Resumen rápido:**

1. Edita `client-modernjs/src/config/api.ts`:
   ```typescript
   export const API_CONFIG = {
     baseUrl: 'http://localhost:3000/api', // 👈 Cambia de 'DUMMY' a tu URL
     endpoints: {
       students: '/students',
     }
   };
   ```

2. Tu API debe retornar:
   ```json
   [
     { "id": 1, "nombre": "Ana", "grado": "1°", "grupo": "A", "sexo": "F" }
   ]
   ```

3. Configura CORS en tu backend

**Estados del Dashboard:**
- ⏳ Loading - Muestra "Cargando estudiantes..."
- ✅ Success - Muestra la tabla con datos
- ❌ Error - Muestra mensaje de error con botón "Reintentar"
- 📚 Empty - "No hay estudiantes registrados"

## 🎯 Próximos Pasos

1. ✅ **Datos del Dashboard** → Ya implementado con datos dummy
2. **Conectar API real** → Ver `client-modernjs/API_SETUP.md`
3. **Autenticación** → Implementar login y protección de rutas
4. **State Management** → Agregar Redux/Zustand si es necesario
5. **Styling** → Personalizar colores y diseño

## 📚 Recursos

- [Module Federation](https://module-federation.io/)
- [Modern.js Documentation](https://modernjs.dev/)
- [Angular Module Federation](https://www.angulararchitects.io/en/blog/module-federation/)
- [Rspack](https://rspack.dev/)

---

**Hecho con ❤️ usando Module Federation**
