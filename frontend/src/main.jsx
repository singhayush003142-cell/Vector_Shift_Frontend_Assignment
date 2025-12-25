// src/main.jsx - Vite entry point

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

console.log('🚀 Main.jsx is loading...');

const rootElement = document.getElementById('root');
console.log('📦 Root element found:', rootElement);

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
  console.log('✅ App rendered successfully!');
} else {
  console.error('❌ Root element not found!');
}