// src/components/Sidebar.js
import React from 'react';
import { NavLink } from 'react-router-dom';
// [BARU] Import ikon
import { FiHome, FiBarChart2, FiTruck, FiMenu, FiX } from 'react-icons/fi';
import '../styles/Sidebar.css';

function Sidebar(props) {
  // Ambil props dari MainLayout
  const { isCollapsed, toggleSidebar } = props;

  // [OPTIMASI] Helper function untuk membuat link dengan ikon
  const createNavLink = (path, icon, text) => {
    return React.createElement(
      'li',
      null,
      React.createElement(
        NavLink,
        { to: path, className: 'sidebar-link', end: path === '/' },
        // Ikon
        React.createElement(icon, { className: 'icon' }),
        // Teks (dibungkus span agar bisa di-style)
        React.createElement('span', { className: 'text' }, text)
      )
    );
  };

  // Tentukan kelas CSS berdasarkan state 'isCollapsed'
  const sidebarClassName = isCollapsed
    ? 'sidebar-container collapsed'
    : 'sidebar-container';

  // Pilih ikon untuk tombol toggle
  const toggleIcon = isCollapsed ? FiMenu : FiX;

  return React.createElement(
    'aside',
    { className: sidebarClassName },
    
    // [BARU] Header: Logo + Tombol Toggle
    React.createElement(
      'div',
      { className: 'sidebar-header' },
      React.createElement(
        'div',
        { className: 'sidebar-logo' },
        'Satu Data'
      ),
      React.createElement(
        'button',
        { className: 'sidebar-toggle', onClick: toggleSidebar },
        React.createElement(toggleIcon) // Ikon FiMenu atau FiX
      )
    ),
    
    // Menu (sekarang menggunakan ikon)
    React.createElement(
      'ul',
      { className: 'sidebar-menu' },
      createNavLink('/', FiHome, 'Penduduk'),
      createNavLink('/ekonomi', FiBarChart2, 'Ekonomi'),
      createNavLink('/infrastruktur', FiTruck, 'Infrastruktur')
    )
  );
}

export default Sidebar;