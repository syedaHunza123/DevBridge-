import { Link } from 'react-router-dom';
import { Terminal, Github, Twitter, Linkedin, MessageCircle, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-50 border-t border-slate-200 py-20">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1 space-y-6">
                        <Link to="/" className="flex items-center gap-2.5 group">
                            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/10">
                                <Terminal className="text-white" size={20} />
                            </div>
                            <span className="text-xl font-black tracking-tight text-slate-900 leading-none">Dev<span className="text-blue-600">Bridge</span></span>
                        </Link>
                        <p className="text-slate-500 text-sm font-medium leading-relaxed">
                            Empowering developers to build, collaborate, and scale world-class software infrastructure.
                        </p>
                        <div className="flex gap-4">
                            {[
                                { icon: <Github size={18} />, href: '#' },
                                { icon: <Twitter size={18} />, href: '#' },
                                { icon: <Linkedin size={18} />, href: '#' },
                                { icon: <MessageCircle size={18} />, href: '#' },
                            ].map((social, i) => (
                                <a key={i} href={social.href} className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm">
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-6 border-b border-slate-200 pb-2">Platform</h4>
                        <ul className="space-y-4">
                            {[
                                { label: 'Marketplace', path: '/marketplace' },
                                { label: 'Collaborations', path: '/collaborations' },
                                { label: 'Dashboard', path: '/dashboard' },
                                { label: 'Test Connection', path: '/test' },
                            ].map(link => (
                                <li key={link.label}>
                                    <Link to={link.path} className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-6 border-b border-slate-200 pb-2">Resources</h4>
                        <ul className="space-y-4">
                            {[
                                { label: 'About Us', path: '/about' },
                                { label: 'Careers', path: '/careers' },
                                { label: 'Blog', path: '/blog' },
                                { label: 'Join Community', path: '/register' },
                            ].map(link => (
                                <li key={link.label}>
                                    <Link to={link.path} className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-widest mb-6 border-b border-slate-200 pb-2">Trust Center</h4>
                        <ul className="space-y-4">
                            {[
                                { label: 'Privacy Policy', path: '/privacy' },
                                { label: 'Terms of Service', path: '/terms' },
                                { label: 'Cookie Policy', path: '/cookies' },
                            ].map(link => (
                                <li key={link.label}>
                                    <Link to={link.path} className="text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">
                        &copy; {new Date().getFullYear()} DEVBRIDGE CLOUD SYSTEMS.
                    </p>
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wide">
                        BUILT WITH <Heart size={14} className="text-blue-500 fill-blue-500" /> FOR DEVELOPERS
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
