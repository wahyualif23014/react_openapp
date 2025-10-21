// src/App.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout.jsx';
import PageHome from './pages/PageHome.jsx';
import PagePenduduk from './pages/PagePenduduk.jsx';
import PageEkonomi from './pages/PageEkonomi.jsx';
import PageInfrastruktur from './pages/PageInfrastruktur.jsx';
import './App.css';

function App() {
  return React.createElement(
    MainLayout,
    null,
    React.createElement(
      Routes,
      null,
      React.createElement(Route, {
        path: '/',
        element: React.createElement(PageHome)
      }),
      React.createElement(Route, {
        path: '/penduduk',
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
