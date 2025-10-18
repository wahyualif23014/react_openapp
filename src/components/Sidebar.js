// src/components/Sidebar.js
import React from 'react';
import { NavLink } from 'react-router-dom';
import { FiHome, FiBarChart2, FiTruck, FiMenu, FiX } from 'react-icons/fi';
import '../styles/Sidebar.css';

function Sidebar(props) {
  const { isCollapsed, toggleSidebar } = props;

  const createNavLink = (path, icon, text) => {
    return React.createElement(
      'li',
      null,
      React.createElement(
        NavLink,
        { to: path, className: 'sidebar-link', end: path === '/' },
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