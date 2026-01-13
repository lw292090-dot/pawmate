
import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="fixed bottom-0 w-full max-w-md bg-surface-light dark:bg-surface-dark border-t border-black/5 dark:border-white/5 pb-6 pt-3 px-6 flex justify-between items-end z-30 transition-colors safe-area-pb">
      <NavLink 
        to="/" 
        className={({ isActive }) => `flex flex-col items-center gap-1 group w-16 ${isActive ? 'text-primary' : 'text-gray-400'}`}
      >
        {/* Fix: NavLink children must be a function to access isActive */}
        {({ isActive }) => (
          <>
            <span className={`material-symbols-outlined text-[28px] ${isActive ? 'fill-1' : ''}`}>home</span>
            <span className="text-[10px] font-medium">首页</span>
          </>
        )}
      </NavLink>
      <NavLink 
        to="/favorites" 
        className={({ isActive }) => `flex flex-col items-center gap-1 group w-16 ${isActive ? 'text-primary' : 'text-gray-400'}`}
      >
        {/* Fix: NavLink children must be a function to access isActive */}
        {({ isActive }) => (
          <>
            <span className={`material-symbols-outlined text-[28px] ${isActive ? 'fill-1' : ''}`}>favorite</span>
            <span className="text-[10px] font-medium">收藏</span>
          </>
        )}
      </NavLink>
      <NavLink 
        to="/messages" 
        className={({ isActive }) => `flex flex-col items-center gap-1 group w-16 ${isActive ? 'text-primary' : 'text-gray-400'}`}
      >
        {/* Fix: NavLink children must be a function to access isActive */}
        {({ isActive }) => (
          <>
            <div className="relative">
              <span className={`material-symbols-outlined text-[28px] ${isActive ? 'fill-1' : ''}`}>chat_bubble</span>
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-2 ring-white dark:ring-surface-dark">2</span>
            </div>
            <span className="text-[10px] font-medium">消息</span>
          </>
        )}
      </NavLink>
      <NavLink 
        to="/profile" 
        className={({ isActive }) => `flex flex-col items-center gap-1 group w-16 ${isActive ? 'text-primary' : 'text-gray-400'}`}
      >
        {/* Fix: NavLink children must be a function to access isActive */}
        {({ isActive }) => (
          <>
            <span className={`material-symbols-outlined text-[28px] ${isActive ? 'fill-1' : ''}`}>person</span>
            <span className="text-[10px] font-medium">我的</span>
          </>
        )}
      </NavLink>
    </nav>
  );
};

export default Navigation;
