import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Star, Globe, ShieldCheck, X, Terminal } from 'lucide-react';
import axios from 'axios';

const MOCK_APIS = [
    { id: 1, title: 'CryptoTrack Pro', category: 'Finance', rating: 4.8, reviews: 124, method: 'GET', status: 'Approved', description: 'Real-time cryptocurrency tracking and analytics with WebSocket support' },
    { id: 2, title: 'VisionAI OCR', category: 'AI/ML', rating: 4.5, reviews: 89, method: 'POST', status: 'Approved', description: 'Advanced character recognition for 50+ languages with handwriting support' },
    { id: 3, title: 'DevBridge Sync', category: 'Social', rating: 4.9, reviews: 201, method: 'SOCKET', status: 'Approved', description: 'Real-time data synchronization and edge messaging' },
    { id: 4, title: 'WeatherSphere', category: 'General', rating: 4.2, reviews: 45, method: 'GET', status: 'Approved', description: 'Global weather data and historical archives for mapping apps' },
    { id: 5, title: 'SecurePay Node', category: 'Finance', rating: 4.7, reviews: 156, method: 'POST', status: 'Approved', description: 'Enterprise-grade payment encryption and transaction routing' },
    { id: 6, title: 'GeoStream Maps', category: 'General', rating: 4.6, reviews: 78, method: 'GET', status: 'Approved', description: 'High-performance vector tile streaming for interactive maps' },
    { id: 7, title: 'SentimentAI', category: 'AI/ML', rating: 4.4, reviews: 112, method: 'POST', status: 'Approved', description: 'Real-time sentiment analysis for social media and customer reviews' },
    { id: 8, title: 'StockPulse', category: 'Finance', rating: 4.9, reviews: 88, method: 'GET', status: 'Approved', description: 'Live stock market feeds and indices from global exchanges' },
];

const Marketplace = () => {
    const navigate = useNavigate();
    const [apis, setApis] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [showFilter, setShowFilter] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Finance', 'AI/ML', 'Social', 'General'];

    useEffect(() => {
        const fetchApis = async () => {
            try {
                const response = await axios.get('/api/apis');
                if (response.data && Array.isArray(response.data) && response.data.length > 0) {
                    setApis(response.data);
                } else {
                    setApis(MOCK_APIS);
                }
                setLoading(false);
            } catch (err) {
                setApis(MOCK_APIS);
                setLoading(false);
            }
        };
        fetchApis();
    }, []);

    const filteredAPIs = apis.filter(api => {
        const matchesSearch = api.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (api.category && api.category.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesCategory = selectedCategory === 'All' || api.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    if (loading) {
        return (
            <div className="container mx-auto px-6 py-32 text-center">
                <div className="animate-spin w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-6"></div>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Initializing Registry...</p>
            </div>
        );
    }

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="container mx-auto px-6 py-16">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 uppercase italic tracking-tighter mb-4">Protocol <span className="text-blue-600">Marketplace</span></h1>
                        <p className="text-slate-500 font-medium italic">"Verified API endpoints and software nodes for independent developers."</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                            <input
                                type="text"
                                placeholder="Search Protocols..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-12 w-80 focus:border-blue-500 outline-none transition-all shadow-sm font-medium"
                            />
                            {searchQuery && (
                                <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500 transition-colors">
                                    <X size={20} />
                                </button>
                            )}
                        </div>
                        <button
                            onClick={() => setShowFilter(!showFilter)}
                            className={`p-4 bg-white border rounded-2xl transition-all shadow-sm ${showFilter ? 'border-blue-600 text-blue-600' : 'border-slate-200 text-slate-600 hover:border-blue-300'}`}
                        >
                            <Filter size={24} />
                        </button>
                    </div>
                </div>

                {showFilter && (
                    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm mb-12 animate-in slide-in-from-top-4 duration-300">
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Discovery Categories</h3>
                        <div className="flex flex-wrap gap-3">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${selectedCategory === category
                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                                        : 'bg-slate-50 text-slate-500 hover:bg-blue-50 hover:text-blue-600'
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredAPIs.map(api => (
                        <div
                            key={api.id || api._id}
                            className="bg-white p-8 rounded-[2.5rem] group hover:border-blue-500/30 transition-all cursor-pointer flex flex-col h-full border border-slate-100 shadow-sm hover:shadow-xl"
                            onClick={() => navigate(`/api-details/${api.id || api._id}`)}
                        >
                            <div className="flex items-start justify-between mb-8">
                                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                                    <Globe size={28} />
                                </div>
                                <span className="text-[10px] font-black px-3 py-1.5 rounded-lg bg-slate-50 text-slate-500 border border-slate-100 uppercase tracking-widest">
                                    {api.method || 'GET'}
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors uppercase italic tracking-tighter leading-tight">{api.title || api.name}</h3>
                            <p className="text-[10px] font-black text-blue-500 uppercase tracking-[0.2em] mb-4">{api.category}</p>
                            <p className="text-sm text-slate-500 font-medium leading-relaxed mb-8 line-clamp-3">{api.description}</p>

                            <div className="flex items-center gap-6 mt-auto pt-6 border-t border-slate-50">
                                <div className="flex items-center gap-1.5 text-amber-500">
                                    <Star size={16} fill="currentColor" />
                                    <span className="text-sm font-bold text-slate-900">{api.rating || '4.0'}</span>
                                </div>
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{api.reviews || 0} REVIEWS</div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredAPIs.length === 0 && (
                    <div className="text-center py-32 bg-white rounded-[3rem] border border-slate-100 shadow-sm">
                        <Globe size={64} className="mx-auto text-slate-200 mb-8" />
                        <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter mb-4">No Protocols Found</h3>
                        <p className="text-slate-500 mb-10 font-medium">Try adjusting your spectral filters.</p>
                        <button
                            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                            className="btn-primary"
                        >
                            Reset Registry
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Marketplace;
