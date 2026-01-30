import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Terminal, LayoutDashboard, Globe, Users, LogIn, LogOut, Info, Shield, FileText, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [showResources, setShowResources] = useState(false);
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        setIsLoggedIn(!!token);
    }, [location]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setIsLoggedIn(false);
        setShowLogoutModal(false);
        navigate('/login');
    };

    return (
        <>
            <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all duration-300">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2.5 group">
                        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/20">
                            <Terminal className="text-white" size={22} />
                        </div>
                        <span className="text-2xl font-black tracking-tight text-slate-900 leading-none">Dev<span className="text-blue-600">Bridge</span></span>
                    </Link>

                    <div className="hidden md:flex items-center gap-10">
                        <Link to="/marketplace" className={`text-sm font-bold flex items-center gap-2 transition-colors ${location.pathname === '/marketplace' ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'}`}>
                            <Globe size={18} /> Marketplace
                        </Link>
                        <Link to="/collaborations" className={`text-sm font-bold flex items-center gap-2 transition-colors ${location.pathname === '/collaborations' ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'}`}>
                            <Users size={18} /> Collaborations
                        </Link>

                        {/* Resources Dropdown */}
                        <div className="relative" onMouseEnter={() => setShowResources(true)} onMouseLeave={() => setShowResources(false)}>
                            <button className="text-sm font-bold flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors py-8 outline-none uppercase tracking-wide">
                                Resources <ChevronRight size={14} className={`transition-transform duration-200 ${showResources ? 'rotate-90 text-blue-600' : ''}`} />
                            </button>

                            {showResources && (
                                <div className="absolute top-[80%] left-0 w-64 bg-white border border-slate-100 rounded-3xl p-3 shadow-2xl shadow-blue-900/10 animate-in fade-in zoom-in-95 duration-200">
                                    {[
                                        { label: 'About Us', path: '/about', icon: <Info size={16} /> },
                                        { label: 'Careers', path: '/careers', icon: <Terminal size={16} /> },
                                        { label: 'Blog', path: '/blog', icon: <FileText size={16} /> },
                                        { label: 'Terms', path: '/terms', icon: <FileText size={16} /> },
                                        { label: 'Privacy', path: '/privacy', icon: <Shield size={16} /> },
                                        { label: 'Cookie Policy', path: '/cookies', icon: <Shield size={16} /> },
                                    ].map((item, idx) => (
                                        <Link
                                            key={idx}
                                            to={item.path}
                                            className="flex items-center gap-4 px-5 py-4 text-xs font-bold uppercase tracking-widest text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-2xl transition-all"
                                            onClick={() => setShowResources(false)}
                                        >
                                            <span className="text-blue-500">{item.icon}</span>
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        {isLoggedIn && (
                            <Link to="/dashboard" className="text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 px-5 py-2.5 rounded-xl transition-all shadow-md shadow-blue-500/10 flex items-center gap-2">
                                <LayoutDashboard size={18} /> Dashboard
                            </Link>
                        )}
                    </div>

                    <div className="flex items-center gap-4">
                        {isLoggedIn ? (
                            <button
                                onClick={() => setShowLogoutModal(true)}
                                className="h-11 px-6 rounded-xl border border-red-100 bg-red-50 text-red-600 text-xs font-bold uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all duration-300 flex items-center gap-2"
                            >
                                <LogOut size={16} /> Logout
                            </button>
                        ) : (
                            <>
                                <Link to="/login" className="px-7 py-2.5 h-11 text-slate-700 hover:text-blue-600 text-sm font-bold transition-all">
                                    Login
                                </Link>
                                <Link to="/register" className="btn-primary h-11 px-7 text-sm">
                                    Join Now
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </nav>

            {/* Logout Modal */}
            {showLogoutModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white p-10 rounded-[2.5rem] max-w-sm w-full relative border border-slate-100 shadow-2xl text-center transform animate-in zoom-in-95 duration-300">
                        <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-red-500">
                            <LogOut size={40} />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Exit System?</h2>
                        <p className="text-slate-500 text-sm mb-10 font-medium leading-relaxed">Are you sure you want to terminate your session and logout?</p>
                        <div className="flex gap-4">
                            <button
                                onClick={() => setShowLogoutModal(false)}
                                className="flex-1 py-4 rounded-xl border border-slate-200 text-slate-600 text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleLogout}
                                className="flex-1 py-4 rounded-xl bg-red-600 text-white text-[10px] font-black uppercase tracking-widest shadow-xl shadow-red-500/10 hover:bg-red-700 transition-all"
                            >
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
