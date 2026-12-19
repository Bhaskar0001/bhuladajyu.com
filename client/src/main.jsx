import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App.jsx';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { EnquiryProvider } from './context/EnquiryContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { SiteConfigProvider } from './context/SiteConfigContext.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <LanguageProvider>
          <SiteConfigProvider>
            <AuthProvider>
              <EnquiryProvider>
                <App />
              </EnquiryProvider>
            </AuthProvider>
          </SiteConfigProvider>
        </LanguageProvider>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);
