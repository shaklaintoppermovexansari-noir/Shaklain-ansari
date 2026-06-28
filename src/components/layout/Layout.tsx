import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Home, BookOpen, MessageSquare, ClipboardList, Settings, Search, Menu, User, LogOut, ChevronDown } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '@/src/context/AuthContext';

const Sidebar = () => {
  const { user, signOutUser, triggerAuthAction } = useAuth();
  const navItems = [
    { icon: Home, path: '/', label: 'Dashboard' },
    { icon: BookOpen, path: '/notes', label: 'Notes' },
    { icon: ClipboardList, path: '/quizzes', label: 'Quizzes' },
    { icon: MessageSquare, path: '/forum', label: 'Forum' },
  ];

  return (
    <aside className="w-20 bg-brand-sidebar border-r border-slate-800 flex flex-col items-center py-8 gap-10 shrink-0">
      <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.35)]">
        <span className="text-white font-black text-xl tracking-tighter">TS</span>
      </div>
      <nav className="flex flex-col gap-8">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "nav-icon",
                isActive && "text-brand-accent bg-brand-accent/10"
              )
            }
          >
            <item.icon className="w-6 h-6" />
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto mb-8 flex flex-col gap-4">
        {user ? (
          <button 
            onClick={signOutUser}
            title="Sign Out"
            className="w-10 h-10 rounded-xl hover:bg-rose-500/10 text-slate-400 hover:text-rose-400 transition-all flex items-center justify-center cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
          </button>
        ) : (
          <button 
            onClick={() => triggerAuthAction(() => {}, "Access your premium dashboard cabin.")}
            title="Sign In"
            className="w-10 h-10 rounded-xl hover:bg-cyan-500/10 text-slate-400 hover:text-cyan-400 transition-all flex items-center justify-center cursor-pointer"
          >
            <User className="w-5 h-5" />
          </button>
        )}
      </div>
    </aside>
  );
};

const Header = () => {
  const { user, userProfile, triggerAuthAction, signOutUser } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="h-20 border-b border-slate-800 px-8 flex items-center justify-between bg-brand-bg/50 backdrop-blur-sm sticky top-0 z-50">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
          Study with <span className="text-brand-accent">Toppermoves Shaklain</span>
        </h1>
        <p className="text-[10px] text-slate-500 uppercase tracking-widest">Premium Learning Ecosystem</p>
      </div>
      <div className="flex items-center gap-6">
        <div className="relative hidden md:block">
          <input
            type="text"
            placeholder="Search curriculum..."
            className="bg-slate-900 border border-slate-700 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent rounded-full py-2 px-10 text-sm focus:outline-none w-64 transition-all text-white placeholder:text-slate-600"
          />
          <Search className="w-4 h-4 absolute left-4 top-3 text-slate-500" />
        </div>

        {user ? (
          <div className="relative">
            <button 
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all text-left cursor-pointer"
            >
              <div className="w-7 h-7 bg-gradient-to-br from-cyan-500 to-indigo-600 rounded-xl flex items-center justify-center text-xs font-black text-white uppercase shadow-sm">
                {(user.displayName || user.email || "S")[0]}
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-bold text-white leading-tight line-clamp-1 max-w-[100px]">{user.displayName || "Scholar"}</p>
                <p className="text-[9px] text-slate-500 font-mono leading-none">{userProfile?.pfClass || "Class 11"}</p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {dropdownOpen && (
              <>
                <div onClick={() => setDropdownOpen(false)} className="fixed inset-0 z-40" />
                <div className="absolute right-0 mt-2 w-48 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 shadow-2xl z-50 animate-none">
                  <div className="px-3 py-2 border-b border-slate-900 mb-2">
                    <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Account Email</p>
                    <p className="text-xs text-slate-300 truncate font-mono mt-0.5">{user.email}</p>
                  </div>
                  <button 
                    onClick={() => {
                      setDropdownOpen(false);
                      signOutUser();
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-left text-xs font-bold text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out Academic Suite
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          <button 
            onClick={() => triggerAuthAction(() => {}, "Sign in to enter the study vault.")}
            className="btn-primary flex items-center gap-1.5"
          >
            <User className="w-4 h-4" /> Sign In
          </button>
        )}
      </div>
    </header>
  );
};

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-brand-bg text-slate-200">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
         <main className="flex-1 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="p-4 md:p-8"
          >
            <Outlet />
          </motion.div>
        </main>
        <footer className="shrink-0 h-16 sm:h-12 border-t border-slate-800 px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-500 font-mono py-2.5 gap-2">
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 uppercase">
            <span>Status: <span className="text-emerald-400 font-bold">System Optimal</span></span>
            <span>Academy: <span className="text-white font-bold">Toppermoves Shaklain</span></span>
            <span>Active Students: <span className="text-white">14,204</span></span>
          </div>
          <div className="flex gap-4">
            <span className="hover:text-brand-accent transition-colors cursor-pointer">Privacy</span>
            <span className="hover:text-brand-accent transition-colors cursor-pointer">Terms</span>
            <span className="text-slate-700">|</span>
            <span className="text-white">&copy; {new Date().getFullYear()} Toppermoves Shaklain Academic Excellence</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
