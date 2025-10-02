import { createModuleFederationConfig } from '@module-federation/modern-js';

export default createModuleFederationConfig({
  name: 'modernjs',
  manifest: {
    filePath: 'static',
  },
  filename: 'static/remoteEntry.js',
  exposes: {
    './Dashboard': './src/components/DashboardExport.tsx',
  },
  remotes: {
    remote: 'remote@http://localhost:3051/static/mf-manifest.json',
  },
  shared: {
    react: { 
      singleton: true,
      eager: true,
      requiredVersion: '^18.0.0'
    },
    'react-dom': { 
      singleton: true,
      eager: true,
      requiredVersion: '^18.0.0'
    },
  },
});
