import React, { useState, useEffect } from 'react';
import { permitService } from '../services/api';
import { MapPin, Loader2, RefreshCw, Eye, X, FileText } from 'lucide-react';

const MyPermits = ({ user }) => {
    const [myPermits, setMyPermits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');

    // State to track which permit is open in the modal
    const [selectedPermit, setSelectedPermit] = useState(null);

    const fetchPermits = async () => {
        setLoading(true);
        try {
            // Passing 'Worker' role ensures backend only fetches their own permits
            const data = await permitService.viewAll(user.username, 'Worker', user.department || 'All');
            setMyPermits(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Failed to fetch permits", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPermits();
    }, []);

    const filteredPermits = myPermits.filter(p => {
        if (filter === 'All') return true;
        return p.status === filter;
    });

    return (
        <div className="space-y-8 animate-in fade-in duration-500 font-sans">
            {/* Header & Filters */}
            <div className="flex items-center justify-between bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
                <div>
                    <h1 className="text-xl font-black text-slate-900 tracking-tight uppercase">My Permits</h1>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Track your request history</p>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex bg-slate-50 p-1.5 rounded-xl border border-slate-200">
                        {['All', 'Pending', 'Approved', 'Rejected'].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-5 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${filter === f
                                        ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                                        : 'text-slate-400 hover:text-slate-600'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>

                    <button onClick={fetchPermits} className="p-3 text-slate-400 hover:text-slate-900 transition-all bg-slate-50 rounded-xl border border-slate-200 hover:bg-slate-100">
                        <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
                    </button>
                </div>
            </div>

            {/* Permits List */}
            <div className="bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden shadow-sm">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50/50 border-b border-slate-100">
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Permit ID</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Type</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Work Details</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {loading ? (
                            <tr>
                                <td colSpan="4" className="px-8 py-24 text-center">
                                    <Loader2 className="animate-spin inline-block text-slate-200" size={40} />
                                </td>
                            </tr>
                        ) : filteredPermits.length > 0 ? (
                            filteredPermits.map((permit) => (
                                <tr key={permit.permit_issue_id} className="hover:bg-slate-50/30 transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={() => setSelectedPermit(permit)}
                                                className="w-10 h-10 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 rounded-xl flex items-center justify-center text-slate-400 border border-slate-200 transition-colors"
                                                title="View Full Details"
                                            >
                                                <Eye size={18} />
                                            </button>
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
                                        <div className="space-y-1">
                                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                                <MapPin size={10} className="text-slate-300" /> {permit.locationofwork}
                                            </p>
                                            <p className="text-[11px] font-medium text-slate-600 line-clamp-1 w-48">
                                                {permit.jobdescription}
                                            </p>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <span className={`text-[9px] font-black px-3 py-1.5 rounded-lg uppercase tracking-tighter border ${permit.status === 'Approved' ? 'bg-emerald-50 text-emerald-600 border-emerald-200' :
                                                permit.status === 'Rejected' ? 'bg-red-50 text-red-600 border-red-200' :
                                                    'bg-amber-50 text-amber-600 border-amber-200'
                                            }`}>
                                            {permit.status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" className="px-8 py-24 text-center">
                                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">No permits match the "{filter}" filter.</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Permit Details Modal */}
            {selectedPermit && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-slate-950/30 backdrop-blur-sm" onClick={() => setSelectedPermit(null)}></div>
                    <div className="relative bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl p-10 animate-in zoom-in-95 duration-200">

                        <button onClick={() => setSelectedPermit(null)} className="absolute top-8 right-8 p-2 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full transition-colors">
                            <X size={20} />
                        </button>

                        <div className="mb-8">
                            <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Permit Details</h2>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">ID: {selectedPermit.permit_issue_no || selectedPermit.permit_issue_id}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mb-8">
                            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                                <p className={`text-sm font-bold uppercase ${selectedPermit.status === 'Approved' ? 'text-emerald-600' :
                                        selectedPermit.status === 'Rejected' ? 'text-red-600' : 'text-amber-600'
                                    }`}>{selectedPermit.status}</p>
                            </div>
                            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Permit Type</p>
                                <p className="text-sm font-bold text-slate-900 uppercase">{selectedPermit.permit_type || 'General'}</p>
                            </div>
                            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Requested By</p>
                                <p className="text-sm font-bold text-slate-900 uppercase">{selectedPermit.requestedby}</p>
                                <p className="text-[10px] font-bold text-slate-500 uppercase">{selectedPermit.issuedbydeparment}</p>
                            </div>
                            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Work Location</p>
                                <p className="text-sm font-bold text-slate-900 uppercase">{selectedPermit.locationofwork || 'N/A'}</p>
                                <p className="text-[10px] font-bold text-slate-500 uppercase">{selectedPermit.issuedbyarea}</p>
                            </div>
                        </div>

                        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 mb-8">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Job Description</p>
                            <p className="text-sm font-medium text-slate-700 leading-relaxed">
                                {selectedPermit.jobdescription || 'No description provided.'}
                            </p>
                        </div>

                        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Safety Flags</p>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-slate-100">
                                    <span className="text-[10px] font-bold text-slate-500 uppercase">Gas Test Req.</span>
                                    <span className="text-xs font-black uppercase text-slate-900">{selectedPermit.isgastestrequired ? 'YES' : 'NO'}</span>
                                </div>
                                <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-slate-100">
                                    <span className="text-[10px] font-bold text-slate-500 uppercase">SAP Notif.</span>
                                    <span className="text-xs font-black uppercase text-slate-900">{selectedPermit.withsapnotification ? 'YES' : 'NO'}</span>
                                </div>
                                <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-slate-100">
                                    <span className="text-[10px] font-bold text-slate-500 uppercase">Work Order No.</span>
                                    <span className="text-xs font-black uppercase text-slate-900">{selectedPermit.withworkordernumber ? 'YES' : 'NO'}</span>
                                </div>
                                <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-slate-100">
                                    <span className="text-[10px] font-bold text-slate-500 uppercase">Indiv. Received</span>
                                    <span className="text-xs font-black uppercase text-slate-900">{selectedPermit.ispermittoberecievedbyindividual ? 'YES' : 'NO'}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyPermits;
