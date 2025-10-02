import React from 'react';
import * as ReactDOMClient from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import Dashboard from './Dashboard';

// Exponer React y ReactDOM globalmente para Angular
if (typeof window !== 'undefined') {
  (window as any).React = React;
  // Exponer ambas versiones de ReactDOM
  (window as any).ReactDOM = {
    ...ReactDOM,
    ...ReactDOMClient,
  };
  
  console.log('✅ React y ReactDOM expuestos en window desde client-modernjs');
}

export default Dashboard;
