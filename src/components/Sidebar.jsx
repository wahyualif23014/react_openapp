// src/components/Sidebar.js
import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiHome, FiUsers, FiBarChart2, FiTruck, FiInfo, FiMenu, FiX } from 'react-icons/fi';
import '../styles/Sidebar.css';

function Sidebar(props) {
  const { isCollapsed, toggleSidebar } = props;

  const createNavLink = (path, icon, text) => {
    return React.createElement(
      'li',
      { key: path },
      React.createElement(
        NavLink,
        { 
          to: path, 
          className: ({ isActive }) => isActive ? 'sidebar-link active' : 'sidebar-link',
          end: path === '/' 
        },
        // Ikon
        React.createElement(icon, { className: 'icon' }),
        React.createElement('span', { className: 'text' }, text)
      )
    );
  };

  const sidebarClassName = isCollapsed
    ? 'sidebar-container collapsed'
    : 'sidebar-container';

  const toggleIcon = isCollapsed ? FiMenu : FiX;

  return React.createElement(
    'aside',
    { className: sidebarClassName },
    
    // Header Sidebar
    React.createElement(
      'div',
      { className: 'sidebar-header' },
      React.createElement(
        'div',
        { className: 'sidebar-logo' },
        React.createElement(
          'div',
          { className: 'logo-icon' },
          '📊'
        ),
        !isCollapsed && React.createElement(
          'span',
          { className: 'logo-text' },
          'Satu Data Gresik'
        )
      ),
      React.createElement(
        'button',
        { 
          className: 'sidebar-toggle', 
          onClick: toggleSidebar,
          'aria-label': isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'
        },
        React.createElement(toggleIcon, { size: 20 })
      )
    ),
    
    // Divider
    React.createElement('div', { className: 'sidebar-divider' }),
    
    // Menu Navigation
    React.createElement(
      'nav',
      { className: 'sidebar-nav' },
      React.createElement(
        'ul',
        { className: 'sidebar-menu' },
        createNavLink('/', FiHome, 'Beranda'),
        createNavLink('/penduduk', FiUsers, 'Kependudukan'),
        createNavLink('/ekonomi', FiBarChart2, 'Ekonomi'),
        createNavLink('/infrastruktur', FiTruck, 'Infrastruktur'),
        createNavLink('/tentang', FiInfo, 'Tentang')
      )
    ),
    
    // Footer
    !isCollapsed && React.createElement(
      'div',
      { className: 'sidebar-footer' },
      React.createElement(
        'p',
        { className: 'footer-text' },
        '© 2024 Kabupaten Gresik'
      ),
      React.createElement(
        'p',
        { className: 'footer-version' },
        'v1.0.0'
      )
    )
  );
}

export default Sidebar;