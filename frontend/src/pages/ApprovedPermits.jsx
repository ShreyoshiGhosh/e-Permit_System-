import React, { useState, useEffect } from 'react';
import { permitService } from '../services/api';
import { Search, MapPin, Loader2, RefreshCw, FileText } from 'lucide-react';

const ApprovedPermits = ({ user }) => {
    const [permits, setPermits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchApprovedPermits = async () => {
        setLoading(true);
        try {
            // Using 'Public' role and 'All' department to trigger the Global Archive logic in backend
            const data = await permitService.viewAll(user.username, 'Public', 'All');

            // Just to be extra safe, double-filter for only Approved permits
            const approvedOnly = Array.isArray(data) ? data.filter(p => p.status === 'Approved') : [];
            setPermits(approvedOnly);
        } catch (err) {
            console.error("Failed to fetch archive", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApprovedPermits();
    }, []);

    const filteredPermits = permits.filter(p =>
        p.permit_issue_no?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.requestedby?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.issuedbydeparment?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 animate-in fade-in duration-500 font-sans">
            {/* Header & Search */}
            <div className="flex items-center justify-between bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <div>
                    <h1 className="text-xl font-black text-slate-900 tracking-tight uppercase">Global Archive</h1>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Company-wide Approved Permits (Read-Only)</p>
                </div>
                <div className="flex gap-4 items-center">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-slate-900 transition-colors" size={16} />
                        <input
                            type="text"
                            placeholder="Search ID, Requester or Dept..."
                            className="bg-slate-50 border border-slate-100 p-3 pl-12 rounded-xl text-xs font-bold outline-none focus:bg-white focus:ring-1 focus:ring-slate-900 w-80 transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button onClick={fetchApprovedPermits} className="p-3 text-slate-400 hover:text-slate-900 transition-all bg-slate-50 rounded-xl border border-slate-100">
                        <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
                    </button>
                </div>
            </div>

            {/* Read-Only Table */}
            <div className="bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden shadow-sm">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50/50 border-b border-slate-100">
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Permit ID</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Type</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Department & Requester</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Location</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {loading ? (
                            <tr>
                                <td colSpan="5" className="px-8 py-24 text-center">
                                    <Loader2 className="animate-spin inline-block text-slate-200" size={40} />
                                </td>
                            </tr>
                        ) : filteredPermits.length > 0 ? (
                            filteredPermits.map((permit) => (
                                <tr key={permit.permit_issue_id} className="hover:bg-slate-50/30 transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 border border-slate-200">
                                                <FileText size={18} />
                                            </div>
                                            <span className="font-black text-slate-900">{permit.permit_issue_no || 'DRAFT'}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <span className={`text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-tighter ${permit.permit_type === 'HOT' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'
                                            }`}>
                                            {permit.permit_type || (permit.issuehotpermit ? 'HOT' : 'COLD')}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="text-[11px] font-bold text-slate-900 uppercase">{permit.issuedbydeparment || 'Global'}</p>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">By: {permit.requestedby}</p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                                            <MapPin size={12} className="text-slate-300" />
                                            {permit.locationofwork || 'N/A'}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <span className="text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-tighter bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/50">
                                            Approved
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="px-8 py-24 text-center">
                                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">No approved permits found.</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ApprovedPermits;
