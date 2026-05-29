import React, { useState, useEffect } from 'react';
import { userService } from '../services/api';
import { UserPlus, Trash2, User, Loader2, RefreshCw, Mail, Phone } from 'lucide-react';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Updated Form State to match your full SQL schema
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        name: '',
        phone_no: '',
        email_id: '',
        role: 'Worker',
        department: ''
    });

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const data = await userService.list();
            setUsers(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Failed to fetch users", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchUsers(); }, []);

    const handleAddUser = async (e) => {
        e.preventDefault();
        try {
            await userService.add(formData);
            setIsModalOpen(false);
            setFormData({ username: '', password: '', name: '', phone_no: '', email_id: '', role: 'Worker', department: '' });
            fetchUsers();
        } catch (err) {
            // Show the exact error message from the server
            const msg = err.response?.data?.detail || "Make sure the username is unique and under 20 characters.";
            alert(`Failed to add user: ${msg}`);
        }
    };

    const handleDeleteUser = async (username) => {
        if (!window.confirm(`Permanently delete account: ${username}?`)) return;
        try {
            await userService.remove(username);
            fetchUsers();
        } catch (err) {
            alert("Deletion failed.");
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500 font-sans">
            {/* Header Area */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Personnel Registry</h1>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Authorized Database oversight</p>
                </div>
                <div className="flex gap-4">
                    <button onClick={fetchUsers} className="p-3 text-slate-400 hover:text-slate-900 transition-all">
                        <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
                    </button>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-slate-900 text-white px-6 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg flex items-center gap-2"
                    >
                        <UserPlus size={16} /> Provision Account
                    </button>
                </div>
            </div>

            {/* List */}
            <div className="bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden shadow-sm">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50/50 border-b border-slate-100">
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Personnel</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Contact</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Security Role</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Dept</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {loading ? (
                            <tr><td colSpan="5" className="px-8 py-24 text-center"><Loader2 className="animate-spin inline-block text-slate-200" size={40} /></td></tr>
                        ) : users.map((u) => (
                            <tr key={u.username} className="hover:bg-slate-50/30 transition-colors">
                                <td className="px-8 py-6">
                                    <p className="font-bold text-slate-800">{u.name || 'No Name Set'}</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">ID: {u.username}</p>
                                </td>
                                <td className="px-8 py-6">
                                    <div className="space-y-1">
                                        <p className="text-[11px] font-bold text-slate-600 flex items-center gap-2"><Mail size={12} /> {u.email_id || 'N/A'}</p>
                                        <p className="text-[11px] font-bold text-slate-600 flex items-center gap-2"><Phone size={12} /> {u.phone_no || 'N/A'}</p>
                                    </div>
                                </td>
                                <td className="px-8 py-6 text-center">
                                    <span className={`text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-tighter ${u.role === 'Admin' ? 'bg-slate-900 text-white' :
                                            u.role === 'Supervisor' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-600'
                                        }`}>
                                        {u.role}
                                    </span>
                                </td>
                                <td className="px-8 py-6 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                                    {u.department}
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <button onClick={() => handleDeleteUser(u.username)} className="p-2 text-slate-200 hover:text-red-500 transition-all">
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
                    <div className="relative bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl p-10">
                        <h2 className="text-xl font-black text-slate-900 mb-8 uppercase tracking-tight text-center">Provision Account</h2>
                        <form onSubmit={handleAddUser} className="grid grid-cols-2 gap-6">
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                                <input required className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl text-sm outline-none"
                                    value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Personnel ID (User ID)</label>
                                <input required className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl text-sm outline-none"
                                    value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Access Key (Password)</label>
                                <input required type="password" className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl text-sm outline-none"
                                    value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Department</label>
                                <input required className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl text-sm outline-none"
                                    value={formData.department} onChange={(e) => setFormData({ ...formData, department: e.target.value })} />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email ID</label>
                                <input className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl text-sm outline-none"
                                    value={formData.email_id} onChange={(e) => setFormData({ ...formData, email_id: e.target.value })} />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone No</label>
                                <input className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl text-sm outline-none"
                                    value={formData.phone_no} onChange={(e) => setFormData({ ...formData, phone_no: e.target.value })} />
                            </div>
                            <div className="col-span-2 space-y-1.5">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Security Role</label>
                                <select className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl text-[11px] font-bold uppercase"
                                    value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })}>
                                    <option>Worker</option>
                                    <option>Supervisor</option>
                                    <option>Admin</option>
                                </select>
                            </div>
                            <button type="submit" className="col-span-2 bg-slate-900 text-white p-4 rounded-2xl text-[10px] font-black uppercase tracking-widest mt-4 shadow-xl">
                                Initialize Account
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserManagement;
