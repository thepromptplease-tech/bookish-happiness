import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

console.log('App Entry Point Loaded');

const rootElement = document.getElementById('root');
if (!rootElement) {
  console.error("Could not find root element to mount to");
  throw new Error("Could not find root element to mount to");
}

try {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  console.log('App Mounted Successfully');
} catch (error) {
  console.error("Error mounting app:", error);
}
