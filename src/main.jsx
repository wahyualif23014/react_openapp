// src/main.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.js';
import { BrowserRouter } from 'react-router-dom'; // 1. Import BrowserRouter

import './index.css';

const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);


root.render(
  React.createElement(
    BrowserRouter,
    null,
    React.createElement(
      React.StrictMode,
      null,
      React.createElement(App)
    )
  )
);