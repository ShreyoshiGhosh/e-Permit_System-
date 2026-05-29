import React, { useState, useEffect } from 'react';
import { User, LogOut, Moon, Sun } from 'lucide-react';

const Header = ({ user, onLogout }) => {
    // --- DARK MODE LOGIC ---
    const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);
    // -----------------------



    return (
        <header className="h-20 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 fixed top-0 right-0 left-72 z-40 px-10 flex items-center justify-between">
            <div>
                <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest">Current Session</h2>
                <p className="text-sm font-bold text-slate-800">Operational Command</p>
            </div>

            <div className="flex items-center gap-6">
                <div className="flex items-center gap-3 pr-6 border-r border-slate-100">
                    <div className="text-right">
                        <p className="text-xs font-black text-slate-900 leading-none mb-1">{user.username}</p>
                        <p className="text-[10px] font-bold text-blue-600 uppercase tracking-tighter">{user.role}</p>
                    </div>
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 border border-slate-200">
                        <User size={20} />
                    </div>
                </div>
                {/* --- NEW THEME TOGGLE BUTTON --- */}
                <button
                    onClick={() => setIsDark(!isDark)}
                    className="p-2.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
                    title="Toggle Dark Mode"
                >
                    {isDark ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                <button
                    onClick={onLogout}
                    className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                    title="Terminate Session"
                >
                    <LogOut size={20} />
                </button>
            </div>
        </header>
    );
};

export default Header;
