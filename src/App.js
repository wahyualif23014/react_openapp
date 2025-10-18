// src/App.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout.js';
import PagePenduduk from './pages/PagePenduduk.js';
import PageEkonomi from './pages/PageEkonomi.js';
import PageInfrastruktur from './pages/PageInfrastruktur.js';

// Import CSS (ini hanya untuk .content-area)
import './App.css'; 

function App() {
  
  // JSX-nya:
  // <MainLayout>
  //   <Routes>
  //     <Route path="/" element={<PagePenduduk />} />
  //     <Route path="/ekonomi" element={<PageEkonomi />} />
  //     <Route path="/infrastruktur" element={<PageInfrastruktur />} />
  //   </Routes>
  // </MainLayout>

  // Kita "terjemahkan" ke React.createElement
  return React.createElement(
    MainLayout, // 1. Bungkus semua dengan MainLayout
    null,
    React.createElement(
      Routes, // 2. Siapkan router
      null,
      // 3. Definisikan rute-rute kita
      React.createElement(Route, {
        path: '/',
        element: React.createElement(PagePenduduk)
      }),
      React.createElement(Route, {
        path: '/ekonomi',
        element: React.createElement(PageEkonomi)
      }),
      React.createElement(Route, {
        path: '/infrastruktur',
        element: React.createElement(PageInfrastruktur)
      })
    )
  );
}

export default App;