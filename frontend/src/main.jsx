import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import './index.css'
import App from './App.jsx'
import { Toaster } from "@/components/ui/sonner";

import { SocketProvider } from './context/SocketContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SocketProvider>
      <Router>
        <App />
      </Router>
      <Toaster />
    </SocketProvider>
  </StrictMode>,
)
