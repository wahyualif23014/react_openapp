// src/layout/MainLayout.js
import React, { useState } from 'react'; 
import Sidebar from '../components/Sidebar.jsx';

function MainLayout(props) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const layoutClassName = isCollapsed
    ? 'layout-container collapsed'
    : 'layout-container';



  return React.createElement(
    'div',
    { className: layoutClassName }, 
    
    React.createElement(Sidebar, {
      isCollapsed: isCollapsed,
      toggleSidebar: toggleSidebar
    }),
    
    React.createElement(
      'main',
      { className: 'content-area' },
      props.children
    )
  );
}

export default MainLayout;