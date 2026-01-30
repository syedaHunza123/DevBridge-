import { Calendar, User, ArrowRight, Rss, Terminal as TerminalIcon } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Blog = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const posts = [
        {
            id: 1,
            title: 'The Future of API Monetization',
            excerpt: 'How decentralized networks are changing the way developers get paid for their code.',
            date: 'Oct 24, 2025',
            author: 'Alex Rivera',
            image: 'https://images.unsplash.com/photo-1551288049-bbda48658a7d?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 2,
            title: 'Optimizing Latency in Global CDNs',
            excerpt: 'Technical deep dive into minimizing packet loss across edge nodes in Asia-Pacific.',
            date: 'Oct 20, 2025',
            author: 'Sarah Chen',
            image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=800&auto=format&fit=crop'
        },
        {
            id: 3,
            title: 'AI Orchestration with DevBridge',
            excerpt: 'Using our new GPT-4o bridge to chain complex LLM requests with zero downtime.',
            date: 'Oct 15, 2025',
            author: 'Michael Scott',
            image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800&auto=format&fit=crop'
        },
    ];

    const handleSubscribe = (e) => {
        if (e) e.preventDefault();
        if (!email || !email.includes('@')) {
            alert('Please enter a valid email address.');
            return;
        }
        setSubscribed(true);
        setEmail('');
        setTimeout(() => setSubscribed(false), 5000);
    };

    return (
        <div className="bg-white min-h-screen">
            <div className="container mx-auto px-6 py-20 lg:py-32 animate-in fade-in duration-700">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20 border-b border-slate-100 pb-12">
                    <div>
                        <h1 className="text-4xl lg:text-5xl font-black italic tracking-tighter uppercase text-slate-900 leading-none mb-4">Engineering <span className="text-blue-600 font-black">Archive</span></h1>
                        <p className="text-slate-500 text-lg font-medium italic">"Deciphering the protocols that power the global infrastructure."</p>
                    </div>
                    <div className="hidden md:block">
                        <div className="flex flex-col items-end gap-3">
                            <div className="flex gap-2">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-blue-500 transition-all text-sm w-64"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <button
                                    onClick={handleSubscribe}
                                    className="btn-primary py-3 px-8 shadow-blue-500/10 flex items-center gap-2"
                                >
                                    <Rss size={18} /> {subscribed ? 'Subscribed!' : 'Subscribe'}
                                </button>
                            </div>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Join 5,000+ developers</p>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-12">
                    {posts.map((post, i) => (
                        <div key={i} className="flex flex-col group cursor-pointer animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="aspect-video rounded-[2.5rem] mb-8 overflow-hidden border border-slate-100 relative shadow-sm group-hover:shadow-xl transition-all duration-500">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="absolute inset-0 flex items-center justify-center translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-2xl text-blue-600">
                                        <ArrowRight size={24} />
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-4 px-2">
                                <div className="flex items-center gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    <span className="flex items-center gap-2 text-slate-500"><Calendar size={14} className="text-blue-500" /> {post.date}</span>
                                    <span className="flex items-center gap-2 text-slate-500"><User size={14} className="text-blue-500" /> BY {post.author.toUpperCase()}</span>
                                </div>
                                <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter group-hover:text-blue-600 transition-colors leading-tight">{post.title}</h3>
                                <p className="text-slate-500 text-sm leading-relaxed font-medium line-clamp-2 italic">"{post.excerpt}"</p>
                                <button
                                    onClick={() => alert(`Reading: ${post.title}`)}
                                    className="pt-4 flex items-center gap-2 text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] group-hover:gap-4 transition-all outline-none"
                                >
                                    Read Full Article <ArrowRight size={14} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Blog;
