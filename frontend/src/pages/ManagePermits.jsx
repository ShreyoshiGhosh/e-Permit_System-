import React, { useState, useEffect } from 'react';
import { permitService } from '../services/api';
import { Trash2, Search, MapPin, Calendar, Loader2, RefreshCw } from 'lucide-react';

const ManagePermits = ({ user }) => {
    const [permits, setPermits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchPermits = async () => {
        setLoading(true);
        try {
            // Admin calls with 'All' department to see everything
            const data = await permitService.viewAll(user.username, user.role, 'All');
            setPermits(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Archive fetch failed", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPermits();
    }, []);

    const handleDelete = async (permitId) => {
        if (!window.confirm("Permanently delete this permit and all associated checklists?")) return;
        try {
            await permitService.remove(permitId);
            fetchPermits();
        } catch (err) {
            alert("Deletion failed.");
        }
    };

    const filteredPermits = permits.filter(p =>
        p.permit_issue_no?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.requestedby?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 animate-in fade-in duration-500 font-sans">
            {/* Header & Search */}
            <div className="flex items-center justify-between bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <div>
                    <h1 className="text-xl font-black text-slate-900 tracking-tight uppercase">Permit Master List</h1>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Global database oversight and cleanup</p>
                </div>
                <div className="flex gap-4 items-center">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-slate-900 transition-colors" size={16} />
                        <input
                            type="text"
                            placeholder="Search by Permit No or Requester..."
                            className="bg-slate-50 border border-slate-100 p-3 pl-12 rounded-xl text-xs font-bold outline-none focus:bg-white focus:ring-1 focus:ring-slate-900 w-80 transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button onClick={fetchPermits} className="p-3 text-slate-400 hover:text-slate-900 transition-all">
                        <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
                    </button>
                </div>
            </div>

            {/* Table Container */}
            <div className="bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden shadow-sm">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50/50 border-b border-slate-100">
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Permit No</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Type</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Location</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Requested By</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Cleanup</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {loading ? (
                            <tr>
                                <td colSpan="6" className="px-8 py-24 text-center">
                                    <Loader2 className="animate-spin inline-block text-slate-200" size={40} />
                                </td>
                            </tr>
                        ) : filteredPermits.length > 0 ? (
                            filteredPermits.map((permit) => (
                                <tr key={permit.permit_issue_id} className="hover:bg-slate-50/30 transition-colors">
                                    <td className="px-8 py-6">
                                        <span className="font-black text-slate-900">{permit.permit_issue_no}</span>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <span className={`text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-tighter ${permit.permit_type === 'HOT' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'
                                            }`}>
                                            {permit.permit_type || (permit.issuehotpermit ? 'HOT' : 'COLD')}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <span className={`text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-tighter ${permit.status === 'Approved' ? 'bg-emerald-50 text-emerald-600' :
                                            permit.status === 'Rejected' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'
                                            }`}>
                                            {permit.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-[11px] font-bold text-slate-500 uppercase tracking-tight">
                                        <div className="flex items-center gap-2">
                                            <MapPin size={12} className="text-slate-300" />
                                            {permit.locationofwork}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="text-[11px] font-bold text-slate-900">{permit.requestedby}</p>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">{permit.issuedbydeparment}</p>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <button
                                            onClick={() => handleDelete(permit.permit_issue_id)}
                                            className="p-2 text-slate-200 hover:text-red-500 transition-all active:scale-90"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="px-8 py-24 text-center italic text-slate-400 text-sm">
                                    No records found matching your criteria.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManagePermits;
