import React from 'react';
import { Footer } from './Footer';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-black text-white font-sans selection:bg-white/30 flex flex-col overflow-x-clip">
      <div className="flex-grow w-full min-w-0">
        {children}
      </div>
      <Footer />
    </div>
  );
};
