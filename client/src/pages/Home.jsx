import { ArrowRight, Globe, Users, Shield, Zap, Search, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section */}
            <section className="container mx-auto px-6 py-20 lg:py-32 flex flex-col items-center text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold mb-8 animate-in fade-in slide-in-from-top-4">
                    <Zap size={14} /> The most trusted platform for API developers
                </div>

                <h1 className="text-4xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6 max-w-4xl">
                    Bridge the gap between <span className="text-blue-600">innovation</span> and <span className="text-blue-600">collaboration</span>.
                </h1>

                <p className="text-slate-500 max-w-2xl mx-auto text-lg lg:text-xl font-medium mb-10 leading-relaxed">
                    Build, scale, and share your APIs with a global community of engineers. Simplified infrastructure for modern software development.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <Link to="/marketplace" className="btn-primary px-10 py-4 text-sm font-bold flex items-center gap-2">
                        Get Started for Free <ArrowRight size={18} />
                    </Link>
                    <Link to="/collaborations" className="px-10 py-4 btn-outline text-sm font-bold">
                        Browse Collaborations
                    </Link>
                </div>
            </section>

            {/* Features Section */}
            <section className="bg-slate-50 py-24 border-y border-slate-100">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Everything you need to build better</h2>
                        <p className="text-slate-500 max-w-xl mx-auto">Focus on your code while we handle the discovery and networking.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'API Marketplace',
                                desc: 'Discover thousands of endpoints across multiple categories ready for integration.',
                                icon: <Globe className="text-blue-600" size={28} />
                            },
                            {
                                title: 'Global Collaborative Hub',
                                desc: 'Find teammates and join specialized projects to solve complex problems together.',
                                icon: <Users className="text-blue-600" size={28} />
                            },
                            {
                                title: 'Enterprise Security',
                                desc: 'Industry-standard authentication and encrypted node management for every request.',
                                icon: <Shield className="text-blue-600" size={28} />
                            },
                        ].map((feature, idx) => (
                            <div key={idx} className="bg-white p-10 rounded-3xl border border-slate-200 hover:shadow-xl transition-all group flex flex-col items-start text-left">
                                <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                                <p className="text-slate-500 font-medium leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-6 py-24 text-center">
                <div className="bg-blue-600 rounded-[3rem] p-12 lg:p-20 text-white relative overflow-hidden shadow-2xl shadow-blue-500/20">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[100px] rounded-full -mr-32 -mt-32"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl lg:text-4xl font-bold mb-6">Ready to scale your next API?</h2>
                        <p className="text-blue-100 mb-10 max-w-xl mx-auto font-medium">Join over 10,000+ developers building the future of decentralized software today.</p>
                        <Link to="/register" className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all inline-block">
                            Join DevBridge Now
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
