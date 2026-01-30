import { Terminal } from 'lucide-react';

const About = () => {
    return (
        <div className="bg-white">
            <div className="container mx-auto px-6 py-20 lg:py-32 animate-in fade-in duration-700 relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full -z-10"></div>

                <div className="text-center mb-24">
                    <h1 className="text-4xl lg:text-6xl font-black italic tracking-tighter uppercase mb-4 text-slate-900">About <span className="text-blue-600">Our Mission</span></h1>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.5em]">The Infrastructure for modern software</p>
                </div>

                <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
                    <div className="space-y-10">
                        <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm relative overflow-hidden group hover:border-blue-500/20 transition-all">
                            <div className="absolute top-0 left-0 w-2 h-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <h2 className="text-2xl font-black uppercase italic mb-6 text-slate-900">The Mission</h2>
                            <p className="text-slate-500 font-medium leading-relaxed italic">
                                "To decentralize software intelligence and build the world's most robust bridge between independent engineers and global infrastructure. We believe code is the new global currency."
                            </p>
                        </div>

                        <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm relative overflow-hidden group hover:border-blue-500/20 transition-all">
                            <div className="absolute top-0 left-0 w-2 h-full bg-blue-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <h2 className="text-2xl font-black uppercase italic mb-6 text-slate-900">The Vision</h2>
                            <p className="text-slate-500 font-medium leading-relaxed italic">
                                "A future where any developer can deploy a protocol, find a global team, and scale to millions of users instantly without traditional cloud bottlenecks."
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        {[
                            { val: '14.2K', label: 'Nodes Active', color: 'text-blue-600' },
                            { val: '2.1M', label: 'Commits', color: 'text-blue-500' },
                            { val: '850+', label: 'Teams Formed', color: 'text-slate-900' },
                            { val: '24/7', label: 'Uptime Core', color: 'text-blue-400' },
                        ].map((stat, i) => (
                            <div key={i} className="bg-white p-10 rounded-[3rem] border border-slate-100 text-center hover:shadow-xl transition-all shadow-sm">
                                <div className={`text-4xl font-black italic tracking-tighter mb-2 ${stat.color}`}>{stat.val}</div>
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-40 text-center max-w-2xl mx-auto bg-blue-600 p-16 rounded-[4rem] text-white shadow-2xl shadow-blue-500/20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent -z-10"></div>
                    <h3 className="text-3xl font-black uppercase italic mb-6">Join the Collective</h3>
                    <p className="text-blue-50 mb-12 font-medium">We are always expanding our core team of architects and visionaries building the future.</p>
                    <button className="bg-white text-blue-600 py-5 px-14 text-[10px] font-black uppercase tracking-widest rounded-3xl shadow-xl hover:bg-slate-50 transition-all">Explore Careers</button>
                </div>
            </div>
        </div>
    );
};

export default About;
