import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, ShieldCheck, ArrowRight, Terminal } from 'lucide-react';
import { authService } from '../services/api';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'Consumer Developer'
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await authService.register(formData);
            const { token, ...user } = response.data;
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. System timeout or invalid data.');
            console.error('Registration error:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-80px)] bg-slate-50 flex items-center justify-center p-6 bg-[linear-gradient(to_right,#e2e8f080_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f080_1px,transparent_1px)] bg-[size:40px_40px]">
            <div className="w-full max-w-2xl bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-500">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-3xl -mr-16 -mt-16 rounded-full"></div>

                <div className="text-center mb-10">
                    <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter">Initialize <span className="text-blue-600">Architect</span></h2>
                    <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.3em] mt-3">Join the Global Development Grid</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Legal Name</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    type="text"
                                    required
                                    placeholder="John Doe"
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:border-blue-500 outline-none transition-all font-bold text-sm text-slate-700"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Spectral Email</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    type="email"
                                    required
                                    placeholder="dev@devbridge.com"
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:border-blue-500 outline-none transition-all font-bold text-sm text-slate-700"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Choose Infrastructure Role</label>
                        <div className="grid grid-cols-2 gap-6">
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'Developer' })}
                                className={`p-6 rounded-[2rem] border-2 transition-all text-left relative overflow-hidden group ${formData.role === 'Developer' ? 'border-blue-500 bg-blue-50' : 'border-slate-100 bg-slate-50 hover:border-blue-200'}`}
                            >
                                <div className={`font-black uppercase italic tracking-tighter text-lg ${formData.role === 'Developer' ? 'text-blue-600' : 'text-slate-400'}`}>Provider</div>
                                <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">I will publish nodes</div>
                            </button>
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, role: 'Consumer Developer' })}
                                className={`p-6 rounded-[2rem] border-2 transition-all text-left relative overflow-hidden group ${formData.role === 'Consumer Developer' ? 'border-blue-500 bg-blue-50' : 'border-slate-100 bg-slate-50 hover:border-blue-200'}`}
                            >
                                <div className={`font-black uppercase italic tracking-tighter text-lg ${formData.role === 'Consumer Developer' ? 'text-blue-600' : 'text-slate-400'}`}>Consumer</div>
                                <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">I will utilize nodes</div>
                            </button>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Security key (8+ chars)</label>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="password"
                                required
                                placeholder="••••••••"
                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 focus:border-blue-500 outline-none transition-all font-bold text-sm text-slate-700"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wide">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary py-5 shadow-blue-500/10"
                    >
                        {loading ? 'Initializing...' : 'Construct Account'} <ArrowRight size={18} />
                    </button>
                </form>

                <p className="text-center mt-10 text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Already an architect? <Link to="/login" className="text-blue-600 hover:text-blue-800 transition-colors">Establish Link</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
