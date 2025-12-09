// src/components/layout/Layout.tsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';
import { UserRole } from '../../types';

interface LayoutProps {
  role: UserRole;
}

const Layout: React.FC<LayoutProps> = ({ role }) => {
  const showSidebar = role === 'admin' || role === 'mechanic';

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar role={role} />
      
      <div className="flex flex-1">
        {showSidebar && <Sidebar role={role} />}
        
        <main className={`flex-1 ${showSidebar ? 'ml-64' : ''} transition-all duration-300`}>
          <div className="container mx-auto px-4 py-8">
            <Outlet />
          </div>
        </main>
      </div>
      
      <Footer />
    </div>
  );
};

export default Layout;