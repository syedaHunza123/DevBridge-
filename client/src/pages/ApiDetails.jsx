import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Play, BookOpen, MessageSquare, Terminal } from 'lucide-react';

const ApiDetails = () => {
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState('playground');
    const [testOutput, setTestOutput] = useState(null);
    const [params, setParams] = useState({
        symbol: 'BTC',
        currency: 'USD'
    });
    const [isLoading, setIsLoading] = useState(false);

    const runTest = () => {
        setIsLoading(true);
        setTestOutput(null);

        setTimeout(() => {
            const mockData = {
                BTC: { price: 45230.50, change: '+2.5%', volume: '24.5B', marketCap: '850B' },
                ETH: { price: 2850.75, change: '+1.8%', volume: '12.3B', marketCap: '340B' },
                ADA: { price: 0.45, change: '-0.5%', volume: '1.2B', marketCap: '15B' },
                SOL: { price: 98.20, change: '+5.2%', volume: '2.8B', marketCap: '42B' },
            };

            const symbol = params.symbol.toUpperCase();
            const currency = params.currency.toUpperCase();
            const data = mockData[symbol] || mockData.BTC;

            setTestOutput({
                status: 200,
                timestamp: new Date().toISOString(),
                data: {
                    symbol: symbol,
                    currency: currency,
                    price: data.price,
                    change_24h: data.change,
                    volume_24h: data.volume,
                    market_cap: data.marketCap,
                    last_updated: new Date().toLocaleString()
                }
            });
            setIsLoading(false);
        }, 800);
    };

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="container mx-auto px-6 py-12 lg:py-20">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Left Side: Info */}
                    <div className="lg:w-1/3">
                        <div className="sticky top-28 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm">
                            <h1 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter mb-4">CryptoTrack <span className="text-blue-600 font-black">API</span></h1>
                            <div className="flex items-center gap-3 mb-8">
                                <span className="bg-blue-50 text-blue-600 px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border border-blue-100">Finance</span>
                                <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Version 1.0.4</span>
                            </div>
                            <p className="text-slate-500 font-medium leading-relaxed mb-10 italic">
                                "Real-time cryptocurrency tracking and historical data analysis for over 5000+ assets across multiple global exchanges."
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-center gap-4 p-5 bg-slate-50 border border-slate-100 rounded-2xl group cursor-pointer hover:border-blue-500/20 transition-all shadow-inner">
                                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
                                        <BookOpen size={20} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-slate-900">Documentation</div>
                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Read User Manual</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 p-5 bg-slate-50 border border-slate-100 rounded-2xl group cursor-pointer hover:border-blue-500/20 transition-all shadow-inner">
                                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-500 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
                                        <MessageSquare size={20} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-slate-900">Community Support</div>
                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Join Registry Chat</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Playground / Content */}
                    <div className="lg:w-2/3">
                        <div className="bg-white rounded-[3.5rem] border border-slate-100 shadow-sm overflow-hidden min-h-[600px] flex flex-col">
                            <div className="flex border-b border-slate-50 bg-slate-50/30">
                                <button
                                    onClick={() => setActiveTab('playground')}
                                    className={`px-10 py-6 text-xs font-black uppercase tracking-widest underline-offset-8 transition-all ${activeTab === 'playground' ? 'text-blue-600 underline decoration-4' : 'text-slate-400 hover:text-slate-600'}`}
                                >
                                    Spectral Playground
                                </button>
                                <button
                                    onClick={() => setActiveTab('docs')}
                                    className={`px-10 py-6 text-xs font-black uppercase tracking-widest underline-offset-8 transition-all ${activeTab === 'docs' ? 'text-blue-600 underline decoration-4' : 'text-slate-400 hover:text-slate-600'}`}
                                >
                                    Infrastucture Docs
                                </button>
                            </div>

                            <div className="p-10 flex-1 flex flex-col">
                                {activeTab === 'playground' ? (
                                    <div className="space-y-8 flex-1 flex flex-col">
                                        <div className="flex items-center gap-4 bg-slate-900 p-5 rounded-2xl shadow-xl shadow-blue-900/10">
                                            <span className="text-green-500 font-bold px-4 text-xs font-mono">GET</span>
                                            <span className="text-slate-400 flex-1 font-mono text-xs truncate">https://api.devbridge.com/v1/crypto/price</span>
                                            <button
                                                onClick={runTest}
                                                disabled={isLoading}
                                                className="bg-blue-600 hover:bg-blue-500 text-white py-3 px-6 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 disabled:opacity-50 transition-all shadow-lg active:scale-95"
                                            >
                                                <Play size={14} fill="currentColor" /> {isLoading ? 'Decrypting...' : 'Test Protocol'}
                                            </button>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-8 flex-1">
                                            <div className="space-y-6">
                                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                                                    <Terminal size={14} /> Entry Parameters
                                                </h4>
                                                <div className="space-y-4">
                                                    <div className="space-y-2">
                                                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Asset Symbol</label>
                                                        <input
                                                            type="text"
                                                            value={params.symbol}
                                                            onChange={(e) => setParams({ ...params, symbol: e.target.value })}
                                                            placeholder="BTC, ETH, ADA, SOL"
                                                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 text-sm font-bold text-slate-700 outline-none focus:border-blue-500 transition-all"
                                                        />
                                                        <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest block ml-1">Try: BTC, ETH | Default: BTC</span>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Target Currency</label>
                                                        <input
                                                            type="text"
                                                            value={params.currency}
                                                            onChange={(e) => setParams({ ...params, currency: e.target.value })}
                                                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 text-sm font-bold text-slate-700 outline-none focus:border-blue-500 transition-all"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex flex-col">
                                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                                                    <Terminal size={14} /> Protocol Output
                                                </h4>
                                                <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-inner text-blue-400 font-mono text-xs flex-1 min-h-[300px] border border-blue-900/20 overflow-auto">
                                                    <pre className="whitespace-pre-wrap">
                                                        {isLoading ? '// Initializing decryptor...' : testOutput ? JSON.stringify(testOutput, null, 2) : '// No data intercepted...'}
                                                    </pre>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-10">
                                        <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter">Authorized Endpoints</h3>
                                        <div className="space-y-4">
                                            {[
                                                { method: 'GET', path: '/v1/crypto/price', desc: 'Secure retrieval of terminal asset valuation.' },
                                                { method: 'GET', path: '/v1/crypto/history', desc: 'Intercept archived temporal data for mapped assets.' },
                                                { method: 'GET', path: '/v1/crypto/markets', desc: 'Global bandwidth scan of all active sectors.' },
                                            ].map((end, i) => (
                                                <div key={i} className="bg-slate-50 border border-slate-100 p-6 rounded-3xl hover:border-blue-500/20 transition-all group shadow-inner">
                                                    <div className="flex items-center gap-4 mb-3">
                                                        <span className="bg-blue-600 text-white font-black text-[10px] px-3 py-1 rounded-lg uppercase tracking-widest">{end.method}</span>
                                                        <code className="text-blue-600 font-black text-sm tracking-widest uppercase">{end.path}</code>
                                                    </div>
                                                    <p className="text-[11px] text-slate-500 font-black uppercase tracking-widest italic">"{end.desc}"</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApiDetails;
