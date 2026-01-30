import { Terminal } from 'lucide-react';

const PrivacyPolicy = () => {
    return (
        <div className="bg-white min-h-screen">
            <div className="container mx-auto px-6 py-20 lg:py-40 animate-in fade-in duration-700">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-20">
                        <h1 className="text-4xl lg:text-5xl font-black italic tracking-tighter uppercase mb-4 text-slate-900 leading-none">Privacy <span className="text-blue-600">Protocols</span></h1>
                        <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.5em]">Data Encryption and Security Standards</p>
                    </div>

                    <div className="space-y-10">
                        <section className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm relative group hover:border-blue-500/20 transition-all">
                            <div className="absolute -left-4 top-12 w-1.5 h-20 bg-blue-600 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <h2 className="text-2xl font-black italic uppercase mb-6 text-slate-900">1. Data Neural Encryption</h2>
                            <p className="text-slate-500 font-medium leading-relaxed italic">
                                "All user data traversing our bridge is encrypted using AES-256 standards at the node level. We do not store plain-text credentials or sensitive API keys on our core servers."
                            </p>
                        </section>

                        <section className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm relative group hover:border-blue-500/20 transition-all">
                            <div className="absolute -left-4 top-12 w-1.5 h-20 bg-blue-400 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <h2 className="text-2xl font-black italic uppercase mb-6 text-slate-900">2. Information Collection</h2>
                            <p className="text-slate-500 font-medium leading-relaxed italic mb-10">
                                We collect telemetry data solely to improve network performance and prevent malicious DDoS attacks on user-hosted nodes.
                            </p>
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="p-8 bg-blue-50 rounded-3xl border border-blue-100 shadow-inner">
                                    <h3 className="text-blue-600 font-black text-xs uppercase tracking-widest mb-4">Collected</h3>
                                    <ul className="text-[10px] text-slate-500 font-bold uppercase space-y-3">
                                        <li>• Epoch Timestamps</li>
                                        <li>• Node Geo-Location</li>
                                        <li>• Bandwidth Metrics</li>
                                    </ul>
                                </div>
                                <div className="p-8 bg-red-50 rounded-3xl border border-red-100 shadow-inner">
                                    <h3 className="text-red-600 font-black text-xs uppercase tracking-widest mb-4">NEVER Collected</h3>
                                    <ul className="text-[10px] text-slate-500 font-bold uppercase space-y-3">
                                        <li>• Private Keys</li>
                                        <li>• Personal ID</li>
                                        <li>• Message Content</li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                        <section className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm">
                            <h2 className="text-2xl font-black italic uppercase mb-6 text-slate-900">3. Third Party Exchange</h2>
                            <p className="text-slate-500 font-medium leading-relaxed italic">
                                "DevBridge does not sell, trade, or otherwise transfer your personally identifiable information to outside parties. Your data remains within the encrypted collective."
                            </p>
                        </section>
                    </div>

                    <div className="mt-24 pt-10 border-t border-slate-100 text-center">
                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em]">Revised: Jan 29, 2026 | Document ID: DB-PP-004</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
