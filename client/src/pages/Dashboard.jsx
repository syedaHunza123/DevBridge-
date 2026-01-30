import { useState } from 'react';
import { LayoutDashboard, Globe, Users, Star, Settings, Bell, ChevronRight, LogOut, Plus, TrendingUp, X, Activity, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// --- Sub Components ---

const NavItem = ({ icon, label, active = false, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl font-bold transition-all text-xs uppercase tracking-widest ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-500 hover:text-blue-600 hover:bg-blue-50'}`}
    >
        {icon} {label}
    </button>
);

const StatCard = ({ title, value, sub, color }) => (
    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all overflow-hidden relative group cursor-pointer">
        <div className={`absolute top-0 right-0 w-24 h-24 ${color} blur-3xl opacity-5 -mr-12 -mt-12 rounded-full group-hover:opacity-10 transition-opacity`}></div>
        <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{title}</div>
        <div className="text-3xl font-black mb-2 text-slate-900 tracking-tight">{value}</div>
        <div className="text-[10px] text-blue-600 font-bold uppercase tracking-wide flex items-center gap-1">
            {sub}
        </div>
    </div>
);

const ActivityItem = ({ title, desc, time, icon, onClick }) => (
    <div
        onClick={onClick}
        className="flex items-center gap-5 p-5 rounded-2xl hover:bg-slate-50 transition-all group cursor-pointer border border-transparent hover:border-slate-100"
    >
        <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
            {icon}
        </div>
        <div className="flex-1 min-w-0">
            <div className="text-sm font-bold text-slate-800 truncate">{title}</div>
            <div className="text-xs text-slate-500 font-medium truncate mt-0.5">{desc}</div>
        </div>
        <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest whitespace-nowrap">{time}</div>
        <ChevronRight size={14} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
    </div>
);

// --- Content Sections ---

const OverviewContent = ({ onViewAll, onActivityClick }) => (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="grid md:grid-cols-3 gap-6">
            <StatCard title="Total Traffic" value="84.2K" sub="+12.5% increase" color="bg-blue-600" />
            <StatCard title="Active Nodes" value="2.1K" sub="99.9% uptime" color="bg-blue-500" />
            <StatCard title="Balance" value="$1,840" sub="Available: $1.2K" color="bg-indigo-600" />
        </div>

        <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm relative overflow-hidden">
            <div className="flex items-center justify-between mb-10 relative z-10">
                <div>
                    <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tight underline decoration-blue-500 decoration-4 underline-offset-8">Recent Events</h3>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em] mt-3">Live system monitoring</p>
                </div>
                <button
                    onClick={onViewAll}
                    className="text-[10px] font-black text-blue-600 hover:text-white px-5 py-2.5 bg-blue-50 rounded-xl hover:bg-blue-600 transition-all uppercase tracking-widest border border-blue-100"
                >
                    System Logs
                </button>
            </div>

            <div className="space-y-3 relative z-10">
                <ActivityItem
                    title="API Node Sync"
                    desc="Version 1.4.2 of 'FinanceTracker' is now live"
                    time="5m ago"
                    icon={<Globe size={20} />}
                    onClick={() => onActivityClick({
                        title: 'FinanceTracker Update',
                        desc: 'Deployment successful globally.',
                        time: '5 minutes ago',
                        details: 'All nodes have been updated to v1.4.2. Performance is stable and error rates are near zero across all regions.',
                        icon: <Globe size={24} />
                    })}
                />
                <ActivityItem
                    title="Collaboration"
                    desc="New invitation from team 'AI-Lab'"
                    time="1h ago"
                    icon={<Users size={20} />}
                    onClick={() => onActivityClick({
                        title: 'Team Invitation',
                        desc: 'You have been invited to join AI-Lab.',
                        time: '1 hour ago',
                        details: 'The AI-Lab team is working on a next-gen LLM orchestrator. They want you as a core backend dev.',
                        icon: <Users size={24} />
                    })}
                />
                <ActivityItem
                    title="Usage Alert"
                    desc="API usage reached 85% of tier limit"
                    time="3h ago"
                    icon={<Bell size={20} />}
                    onClick={() => onActivityClick({
                        title: 'Usage Alert',
                        desc: 'High traffic detected on all endpoints.',
                        time: '3 hours ago',
                        details: 'You have reached 85k requests. Please consider upgrading to avoid throttling.',
                        icon: <Bell size={24} />
                    })}
                />
            </div>
        </div>
    </div>
);

const MyAPIsContent = () => {
    const [myApis, setMyApis] = useState([1, 2, 3, 4]);

    const handleDeploy = () => {
        const nextId = myApis.length + 1;
        setMyApis([...myApis, nextId]);
        alert('New Node Deployed Successfully!');
    };

    return (
        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex items-center justify-between mb-10">
                <h2 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter">My API Network</h2>
                <button
                    onClick={handleDeploy}
                    className="btn-primary py-3 px-8 text-xs font-bold shadow-blue-500/20"
                >
                    <Plus size={18} /> Deploy New Node
                </button>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
                {myApis.map(i => (
                    <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-5 hover:border-blue-500/30 transition-all group">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors uppercase italic tracking-tighter">Node_ID_00{i}</h3>
                                <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-1">Operational | CDN Enabled</p>
                            </div>
                            <div className="w-3 h-3 rounded-full bg-green-500 shadow-lg shadow-green-500/20"></div>
                        </div>
                        <div className="flex gap-6 border-t border-slate-50 pt-5">
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Latency: {20 + Math.floor(Math.random() * 10)}ms</div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Reliability: 99.9%</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const SettingsContent = () => {
    const [showKey, setShowKey] = useState(false);
    const [webhook, setWebhook] = useState('https://events.example.com/webhook');
    const [twoFactor, setTwoFactor] = useState(true);

    const handleSave = () => {
        const btn = document.getElementById('save-config-btn');
        if (btn) {
            btn.innerText = 'SAVING...';
            setTimeout(() => {
                btn.innerText = 'SAVED!';
                setTimeout(() => btn.innerText = 'Save Configuration', 2000);
            }, 800);
        }
    };

    return (
        <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <h2 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter mb-10">Platform Control Panel</h2>
            <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm max-w-2xl">
                <div className="space-y-8">
                    <div>
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4 block">System API Key</label>
                        <div className="relative group">
                            <input
                                type={showKey ? "text" : "password"}
                                value="sk_live_51M0d8sF92kLmPzQx7vR4jN2"
                                readOnly
                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-5 outline-none text-blue-600 font-bold tracking-wider text-sm focus:border-blue-500 transition-all font-mono"
                            />
                            <button
                                onClick={() => setShowKey(!showKey)}
                                className="absolute right-6 top-1/2 -translate-y-1/2 text-[10px] font-black text-blue-600 uppercase tracking-widest hover:text-blue-800 transition-colors"
                            >
                                {showKey ? 'Hide' : 'Reveal'}
                            </button>
                        </div>
                    </div>
                    <div>
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4 block">Event Webhook</label>
                        <input
                            type="text"
                            value={webhook}
                            onChange={(e) => setWebhook(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-5 outline-none text-slate-700 font-bold text-sm focus:border-blue-500 transition-all"
                        />
                    </div>
                    <div
                        className="flex items-center justify-between p-6 bg-blue-50 rounded-2xl border border-blue-100 cursor-pointer hover:bg-blue-100 transition-all"
                        onClick={() => setTwoFactor(!twoFactor)}
                    >
                        <div className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">Secure Access Auth</div>
                        <div className={`w-12 h-6 rounded-full relative transition-all duration-300 ${twoFactor ? 'bg-blue-600' : 'bg-slate-300'}`}>
                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${twoFactor ? 'right-1' : 'left-1'}`}></div>
                        </div>
                    </div>
                    <button
                        id="save-config-btn"
                        onClick={handleSave}
                        className="btn-primary w-full py-5 text-[10px] font-black shadow-blue-500/10"
                    >
                        Save Configuration
                    </button>
                </div>
            </div>
        </div>
    );
};

const Dashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Overview');
    const [selectedActivity, setSelectedActivity] = useState(null);
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'Overview':
                return <OverviewContent onViewAll={() => setActiveTab('Notifications')} onActivityClick={setSelectedActivity} />;
            case 'My APIs':
                return <MyAPIsContent />;
            case 'Settings':
                return <SettingsContent />;
            default:
                return <OverviewContent onViewAll={() => setActiveTab('Notifications')} onActivityClick={setSelectedActivity} />;
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="container mx-auto px-6 py-12 lg:grid lg:grid-cols-4 gap-12">
                {/* Sidebar */}
                <div className="lg:col-span-1 space-y-10 mb-12 lg:mb-0">
                    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-3">
                        <NavItem icon={<LayoutDashboard size={18} />} label="Overview" active={activeTab === 'Overview'} onClick={() => setActiveTab('Overview')} />
                        <NavItem icon={<Globe size={18} />} label="My APIs" active={activeTab === 'My APIs'} onClick={() => setActiveTab('My APIs')} />
                        <NavItem icon={<Users size={18} />} label="Teams" active={activeTab === 'Collaborations'} onClick={() => setActiveTab('Collaborations')} />
                        <NavItem icon={<Bell size={18} />} label="Logs" active={activeTab === 'Notifications'} onClick={() => setActiveTab('Notifications')} />

                        <div className="pt-8 mt-8 border-t border-slate-100 space-y-3">
                            <NavItem icon={<Settings size={18} />} label="Settings" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} />
                            <button
                                onClick={() => setShowLogoutModal(true)}
                                className="w-full flex items-center gap-4 px-5 py-4 rounded-xl font-bold text-red-500 hover:bg-red-50 hover:text-red-600 transition-all text-xs uppercase tracking-widest"
                            >
                                <LogOut size={18} /> Logout
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="lg:col-span-3 min-h-[600px]">
                    {renderContent()}
                </div>
            </div>

            {/* Logout Modal */}
            {showLogoutModal && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white p-10 rounded-[2.5rem] max-w-sm w-full relative border border-slate-100 shadow-2xl text-center transform animate-in zoom-in-95 duration-300">
                        <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-red-500">
                            <LogOut size={40} />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-2 uppercase italic tracking-tighter">Exit System?</h2>
                        <p className="text-slate-500 text-sm mb-10 font-medium">Continue to terminate your active session?</p>
                        <div className="flex gap-4">
                            <button onClick={() => setShowLogoutModal(false)} className="flex-1 py-4 rounded-xl border border-slate-200 text-slate-600 text-[10px] font-bold uppercase tracking-widest">Back</button>
                            <button onClick={handleLogout} className="flex-1 py-4 rounded-xl bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest">Logout</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Details Modal */}
            {selectedActivity && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xl flex items-center justify-center z-[200] p-6 animate-in fade-in duration-300">
                    <div className="bg-white p-12 rounded-[3.5rem] max-w-2xl w-full relative border border-slate-100 shadow-2xl transform animate-in zoom-in-95 duration-300">
                        <button onClick={() => setSelectedActivity(null)} className="absolute top-10 right-10 text-slate-400 hover:text-blue-600 transition-all"><X size={24} /></button>
                        <div className="mb-10 text-center">
                            <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-blue-600 border border-blue-100">{selectedActivity.icon}</div>
                            <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter mb-2">{selectedActivity.title}</h2>
                            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">{selectedActivity.time}</p>
                        </div>
                        <div className="space-y-8">
                            <p className="text-slate-600 text-lg font-medium italic leading-relaxed text-center px-4">"{selectedActivity.details}"</p>
                            <div className="flex gap-6 mt-14">
                                <button onClick={() => { alert('Acknowledged'); setSelectedActivity(null); }} className="flex-1 btn-primary py-5 text-[10px] font-black">Acknowledge Event</button>
                                <button onClick={() => setSelectedActivity(null)} className="px-10 btn-outline py-5 text-[10px] font-black">Close</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
