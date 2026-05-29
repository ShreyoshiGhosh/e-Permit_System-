import React from 'react';
import { Users, ClipboardList, ShieldCheck, CheckSquare, PlusCircle, History, Archive } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, role }) => {
    // 1. Admin Navigation
    const adminItems = [
        { id: 'users', label: 'User Management', icon: Users },
        { id: 'manage_permits', label: 'Manage Permits', icon: ClipboardList },
    ];

    // 2. Supervisor Navigation
    const supervisorItems = [
        { id: 'review_permits', label: 'Review Permits', icon: CheckSquare },
        { id: 'approved_permits', label: 'Approved Permits', icon: Archive },
    ];

    // 3. Worker Navigation
    const workerItems = [
        { id: 'issue_permit', label: 'Issue Permit', icon: PlusCircle },
        { id: 'my_permits', label: 'My Permits', icon: History },
        { id: 'approved_permits', label: 'Approved Permits', icon: Archive },
    ];

    // Determine which menu to show based on the logged-in user's role
    let menuItems = workerItems; // Default fallback to worker
    if (role === 'Admin') menuItems = adminItems;
    if (role === 'Supervisor') menuItems = supervisorItems;

    return (
        <aside className="w-72 bg-slate-950 border-r border-white/5 flex flex-col h-screen fixed left-0 top-0 z-50">
            {/* Branding */}
            <div className="p-8 flex items-center gap-3 border-b border-white/5">
                <div className="p-2 bg-white rounded-lg text-slate-950">
                    <ShieldCheck size={20} />
                </div>
                <div>
                    <h1 className="text-sm font-black text-white tracking-widest uppercase">E-Permit</h1>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5 text-emerald-400">{role} Portal</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-6 space-y-2">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 ${activeTab === item.id
                            ? 'bg-white text-slate-950 font-black shadow-lg shadow-white/5'
                            : 'text-slate-500 hover:text-white hover:bg-white/5 font-bold'
                            }`}
                    >
                        <item.icon size={18} />
                        <span className="text-[10px] uppercase tracking-widest">{item.label}</span>
                    </button>
                ))}
            </nav>

            {/* System Status */}
            <div className="p-8 border-t border-white/5">
                <div className="flex items-center gap-2 mb-1">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">System Live</span>
                </div>
                <p className="text-[10px] text-slate-600 font-medium">Alpha Build v1.0</p>
            </div>
        </aside>
    );
};

export default Sidebar;
