import { useState } from 'react';
import axios from 'axios';
import { Activity, ShieldAlert, Terminal } from 'lucide-react';

const TestConnection = () => {
    const [result, setResult] = useState('');
    const [loading, setLoading] = useState(false);

    const testBackend = async () => {
        setLoading(true);
        try {
            const response = await axios.get('/');
            setResult('✅ System Online node identified: ' + response.data);
        } catch (error) {
            setResult('❌ Critical failure: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const testAPI = async () => {
        setLoading(true);
        try {
            const response = await axios.post('/api/auth/login', {
                email: 'test@test.com',
                password: 'test123'
            });
            setResult('✅ Spectral pulse received: ' + JSON.stringify(response.data));
        } catch (error) {
            setResult('❌ Intercept failed: ' + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="container mx-auto px-6 py-20 lg:py-32">
                <div className="bg-white p-12 lg:p-16 rounded-[4rem] border border-slate-100 shadow-sm max-w-3xl mx-auto relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-3xl -mr-16 -mt-16 rounded-full"></div>

                    <div className="flex items-center gap-6 mb-12">
                        <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-500/20">
                            <Activity size={32} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter">Connection <span className="text-blue-600">Diagnostics</span></h1>
                            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] mt-1">Status: Spectral Scan Active</p>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <button
                            onClick={testBackend}
                            disabled={loading}
                            className="w-full btn-primary py-5 rounded-3xl shadow-blue-500/10 flex items-center justify-center gap-3 disabled:opacity-50 transition-all font-black text-[11px] uppercase tracking-widest"
                        >
                            {loading ? 'Scanning...' : 'Test Primary Node Bridge'}
                        </button>

                        <button
                            onClick={testAPI}
                            disabled={loading}
                            className="w-full btn-outline border-slate-100 text-slate-600 hover:border-blue-500 hover:text-blue-600 py-5 rounded-3xl flex items-center justify-center gap-3 disabled:opacity-50 transition-all font-black text-[11px] uppercase tracking-widest"
                        >
                            {loading ? 'Decrypting...' : 'Simulate Auth Handshake'}
                        </button>

                        {result && (
                            <div className="mt-12 p-10 bg-slate-900 rounded-[3rem] border border-blue-900/20 shadow-2xl animate-in zoom-in-95 duration-500">
                                <div className="flex items-center gap-3 mb-6 text-blue-400 font-bold uppercase text-[10px] tracking-widest">
                                    <Terminal size={16} /> Console Output Stream
                                </div>
                                <pre className="text-blue-200 text-xs font-mono whitespace-pre-wrap leading-relaxed">
                                    {`system@devbridge:~$ ${result}`}
                                </pre>
                            </div>
                        )}
                    </div>

                    <div className="mt-16 pt-8 border-t border-slate-50 text-center">
                        <div className="flex items-center justify-center gap-2 text-slate-300">
                            <ShieldAlert size={14} />
                            <span className="text-[9px] font-black uppercase tracking-[0.2em]">Diagnostic Mode Enabled</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TestConnection;
