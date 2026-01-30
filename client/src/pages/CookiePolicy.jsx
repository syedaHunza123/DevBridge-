import { Terminal } from 'lucide-react';

const CookiePolicy = () => {
    return (
        <div className="bg-white min-h-screen">
            <div className="container mx-auto px-6 py-20 lg:py-40 animate-in fade-in duration-700">
                <div className="max-w-4xl">
                    <h1 className="text-4xl lg:text-5xl font-black italic tracking-tighter uppercase mb-4 text-slate-900 leading-none">Cookie <span className="text-blue-600">Policy</span></h1>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] mb-16">Spectral Storage and Local Protocols</p>

                    <div className="space-y-10">
                        <section className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm transition-all hover:border-blue-500/20">
                            <h2 className="text-xl font-black uppercase italic mb-6 text-slate-900 leading-none">1. What are cookies?</h2>
                            <p className="text-slate-500 leading-relaxed font-medium italic">
                                "Cookies are small text files stored on your device that allow our bridge to recognize your session and maintain infrastructure stability across independent nodes."
                            </p>
                        </section>

                        <section className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm transition-all hover:border-blue-500/20">
                            <h2 className="text-xl font-black uppercase italic mb-8 text-slate-900 leading-none">2. Infrastructure Usage</h2>
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="p-8 bg-blue-50 rounded-3xl border border-blue-100">
                                    <h3 className="font-black text-blue-600 mb-4 uppercase text-xs tracking-widest">Crucial Nodes</h3>
                                    <p className="text-[11px] text-slate-500 font-bold uppercase leading-relaxed font-sans">Required for authentication, security matrix integrity, and core session routing.</p>
                                </div>
                                <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
                                    <h3 className="font-black text-slate-900 mb-4 uppercase text-xs tracking-widest">Telemetry</h3>
                                    <p className="text-[11px] text-slate-500 font-bold uppercase leading-relaxed font-sans">Used to monitor network health and optimize global endpoint latency.</p>
                                </div>
                            </div>
                        </section>

                        <section className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm transition-all hover:border-blue-500/20">
                            <h2 className="text-xl font-black uppercase italic mb-6 text-slate-900 leading-none">3. Control Protocols</h2>
                            <p className="text-slate-500 leading-relaxed font-medium italic mb-10">
                                "You maintain full jurisdiction over your device's spectral storage. You can delete or block protocols via your browser terminal at any time."
                            </p>
                            <button className="btn-primary py-4 px-12 text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-blue-500/10">Configure Settings</button>
                        </section>

                        <div className="text-center pt-10 border-t border-slate-100">
                            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em]">Revised: Jan 29, 2026 | Matrix Code: CP-DB-01</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CookiePolicy;
