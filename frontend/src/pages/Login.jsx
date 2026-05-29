import React, { useState } from 'react';
import { authService } from '../services/api';
import { ShieldCheck, Loader2 } from 'lucide-react';

const Login = ({ onLoginSuccess }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const data = await authService.login(username, password);
            if (data.status === 'success') onLoginSuccess(data.user);
        } catch (err) {
            setError('Authentication failed. Check credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 p-6 font-sans">
            <div className="w-full max-w-[340px]">
                {/* Dark Minimalist Branding */}
                <div className="flex items-center gap-3 mb-10">
                    <div className="p-2.5 bg-white rounded-lg text-slate-950">
                        <ShieldCheck size={20} />
                    </div>
                    <div>
                        <h1 className="text-lg font-black tracking-tight text-white uppercase">E-PERMIT</h1>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Secure Terminal</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-[11px] font-black text-slate-500 uppercase mb-2 ml-1 tracking-widest">Personnel ID</label>
                        <input
                            required
                            type="text"
                            className="w-full bg-slate-900/50 border border-white/5 p-4 rounded-xl text-sm text-white focus:bg-slate-900 focus:border-blue-500/50 outline-none transition-all placeholder:text-slate-700"
                            placeholder="Enter username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-[11px] font-black text-slate-500 uppercase mb-2 ml-1 tracking-widest">Access Key</label>
                        <input
                            required
                            type="password"
                            className="w-full bg-slate-900/50 border border-white/5 p-4 rounded-xl text-sm text-white focus:bg-slate-900 focus:border-blue-500/50 outline-none transition-all placeholder:text-slate-700"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {error && (
                        <p className="text-[11px] font-bold text-red-400 bg-red-400/10 border border-red-400/20 p-4 rounded-xl text-center">
                            {error}
                        </p>
                    )}

                    <button
                        disabled={loading}
                        type="submit"
                        className="w-full bg-white text-slate-950 p-4 rounded-xl text-[11px] font-black uppercase tracking-widest hover:bg-slate-200 transition-all flex items-center justify-center gap-2 active:scale-[0.98] shadow-lg shadow-white/5"
                    >
                        {loading ? <Loader2 className="animate-spin" size={16} /> : 'INITIALIZE ACCESS'}
                    </button>
                </form>



            </div>
        </div>
    );
};

export default Login;
