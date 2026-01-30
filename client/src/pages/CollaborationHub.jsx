import { useState, useEffect } from 'react';
import { Users, Plus, MessageSquare, X, Send, Info, CheckCircle, Terminal } from 'lucide-react';
import axios from 'axios';

const MOCK_COLLABS = [
    { id: 1, title: 'AI-Powered Resume Builder', owner: 'Alex Dev', members: 3, needed: 2, tags: ['React', 'OpenAI'], description: 'Building a next-gen resume builder using GPT-4 for content generation. We need help with the frontend UI and making the AI prompts more efficient.' },
    { id: 2, title: 'Crypto Wallet Extension', owner: 'Sarah K.', members: 1, needed: 3, tags: ['Web3', 'Node.js'], description: 'Need blockchain developers to help build a Chrome extension for Solana. Focusing on security and smooth user experience.' },
    { id: 3, title: 'DevBridge Mobile App', owner: 'DevBridge Team', members: 5, needed: 1, tags: ['React Native'], description: 'The official mobile client for our platform. We are looking for React Native experts to polish the animations and performance.' },
];

const CollaborationHub = () => {
    const [collabs, setCollabs] = useState([]);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);
    const [activeChat, setActiveChat] = useState(null);
    const [chatMessages, setChatMessages] = useState([]);
    const [messageInput, setMessageInput] = useState('');
    const [showApplyModal, setShowApplyModal] = useState(false);
    const [newPost, setNewPost] = useState({
        title: '',
        description: '',
        tags: '',
        needed: 1
    });

    useEffect(() => {
        const fetchCollabs = async () => {
            try {
                const response = await axios.get('/api/collaborations');
                if (response.data && Array.isArray(response.data) && response.data.length > 0) {
                    setCollabs(response.data);
                } else {
                    setCollabs(MOCK_COLLABS);
                }
            } catch (err) {
                setCollabs(MOCK_COLLABS);
            }
        };
        fetchCollabs();
    }, []);

    const handleCreatePost = (e) => {
        e.preventDefault();
        const post = {
            id: Date.now(),
            ...newPost,
            owner: 'You',
            members: 1,
            tags: newPost.tags.split(',').map(t => t.trim())
        };
        setCollabs([post, ...collabs]);
        setShowCreateModal(false);
        setNewPost({ title: '', description: '', tags: '', needed: 1 });
        axios.post('/api/collaborations', post).catch(err => console.error(err));
    };

    const handleApply = () => {
        setShowApplyModal(true);
        setSelectedProject(null);
    };

    const openChat = (project) => {
        setActiveChat(project);
        setChatMessages([
            { sender: project.owner, text: `Hi! Thanks for reaching out. Are you interested in the project?`, isMe: false }
        ]);
    };

    const sendMessage = () => {
        if (!messageInput.trim()) return;
        setChatMessages([...chatMessages, { sender: 'You', text: messageInput, isMe: true }]);
        setMessageInput('');
        setTimeout(() => {
            setChatMessages(prev => [...prev, { sender: activeChat.owner, text: "Thanks! I'll check your profile and get back to you.", isMe: false }]);
        }, 1500);
    };

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="container mx-auto px-6 py-16">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 uppercase italic tracking-tighter mb-4">Collaboration <span className="text-blue-600">Hub</span></h1>
                        <p className="text-slate-500 font-medium italic">"Find expert teammates and build the future of software infrastructure together."</p>
                    </div>
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="btn-primary py-4 px-10 shadow-blue-500/20"
                    >
                        <Plus size={20} /> New Campaign
                    </button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {collabs.map(project => (
                        <div key={project.id} className="bg-white p-10 rounded-[2.5rem] group relative overflow-hidden flex flex-col h-full border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-500/20 transition-all animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="flex items-start justify-between mb-8">
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors uppercase italic tracking-tighter">{project.title}</h3>
                                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Lead: <span className="text-slate-900">{project.owner}</span></p>
                                </div>
                                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-xs font-black text-blue-600 border border-blue-100 shadow-sm">
                                    +{project.needed}
                                </div>
                            </div>

                            <p className="text-slate-500 mb-10 line-clamp-3 text-sm font-medium leading-relaxed flex-1 italic">
                                "{project.description}"
                            </p>

                            <div className="flex flex-wrap gap-2 mb-10">
                                {Array.isArray(project.tags) ? project.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-xl text-[9px] font-black uppercase tracking-[0.1em] text-slate-500">
                                        {tag}
                                    </span>
                                )) : <span className="text-xs text-slate-500 font-bold uppercase">Generic</span>}
                            </div>

                            <div className="flex items-center justify-between pt-8 border-t border-slate-50 mt-auto">
                                <button
                                    onClick={() => setSelectedProject(project)}
                                    className="flex items-center gap-2 text-blue-600 text-xs font-black uppercase tracking-widest hover:gap-3 transition-all"
                                >
                                    <Info size={16} /> Details
                                </button>
                                <button
                                    onClick={() => openChat(project)}
                                    className="flex items-center gap-2 text-slate-400 text-xs font-black uppercase tracking-widest hover:text-blue-600 transition-colors"
                                >
                                    <MessageSquare size={16} /> Team Chat
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Modals Shared UI Style */}
                {/* Application Success Modal */}
                {showApplyModal && (
                    <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-300">
                        <div className="bg-white p-12 rounded-[3.5rem] max-w-sm w-full relative border border-slate-100 shadow-2xl text-center transform animate-in zoom-in-95 duration-300">
                            <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center mx-auto mb-8 text-green-500 shadow-inner border border-green-100">
                                <CheckCircle size={44} />
                            </div>
                            <h2 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter mb-3">Mission Transmitted</h2>
                            <p className="text-slate-500 text-sm mb-12 font-medium leading-relaxed">Your application has been routed to the lead developer for tactical review.</p>
                            <button onClick={() => setShowApplyModal(false)} className="w-full btn-primary py-5 rounded-2xl shadow-blue-500/10 uppercase tracking-widest text-[10px] font-black">Roger That</button>
                        </div>
                    </div>
                )}

                {/* Create Campaign Modal */}
                {showCreateModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-300">
                        <div className="bg-white p-12 rounded-[4rem] max-w-xl w-full relative border border-slate-100 shadow-2xl overflow-hidden">
                            <button onClick={() => setShowCreateModal(false)} className="absolute top-10 right-10 text-slate-400 hover:text-red-500 transition-colors p-2 hover:bg-slate-50 rounded-full"><X size={24} /></button>
                            <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter mb-10 underline decoration-blue-500 decoration-8 underline-offset-8">New <span className="text-blue-600">Campaign</span></h2>
                            <form onSubmit={handleCreatePost} className="space-y-8 relative z-10">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] ml-2">Project Designation</label>
                                    <input type="text" required value={newPost.title} onChange={(e) => setNewPost({ ...newPost, title: e.target.value })} placeholder="e.g., Matrix Dashboard 2.0" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-8 py-5 outline-none focus:border-blue-500 transition-all font-bold text-sm text-slate-700" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] ml-2">Mission Briefing</label>
                                    <textarea required value={newPost.description} onChange={(e) => setNewPost({ ...newPost, description: e.target.value })} placeholder="Mission details..." rows={3} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-8 py-5 outline-none focus:border-blue-500 transition-all font-bold text-sm text-slate-700 resize-none" />
                                </div>
                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] ml-2">Specialization</label>
                                        <input type="text" required value={newPost.tags} onChange={(e) => setNewPost({ ...newPost, tags: e.target.value })} placeholder="React, Rust..." className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-8 py-5 outline-none focus:border-blue-500 transition-all font-bold text-sm text-slate-700" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] ml-2">Slots</label>
                                        <input type="number" required min="1" value={newPost.needed} onChange={(e) => setNewPost({ ...newPost, needed: parseInt(e.target.value) })} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-8 py-5 outline-none focus:border-blue-500 transition-all font-bold text-sm text-slate-700" />
                                    </div>
                                </div>
                                <button type="submit" className="w-full btn-primary py-6 rounded-2xl shadow-blue-500/20 text-[10px] font-black uppercase tracking-widest mt-4">Initialize Broadcast</button>
                            </form>
                        </div>
                    </div>
                )}

                {/* Details Modal */}
                {selectedProject && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-xl animate-in fade-in duration-300">
                        <div className="bg-white p-16 rounded-[5rem] max-w-2xl w-full relative border border-slate-100 shadow-2xl overflow-y-auto max-h-[90vh]">
                            <button onClick={() => setSelectedProject(null)} className="absolute top-12 right-12 text-slate-400 hover:text-blue-600 transition-all p-3 hover:bg-slate-50 rounded-full"><X size={24} /></button>
                            <div className="mb-12">
                                <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.5em] mb-4 block">Operational Intel</span>
                                <h2 className="text-4xl font-black text-slate-900 uppercase italic tracking-tighter leading-[0.9] mb-4">{selectedProject.title}</h2>
                                <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Initialized by Lead Developer <span className="text-slate-900">{selectedProject.owner}</span></p>
                            </div>
                            <div className="space-y-12">
                                <div>
                                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em] mb-4">The Mission</h3>
                                    <p className="text-slate-700 leading-relaxed font-bold text-xl italic underline decoration-blue-100 decoration-8 underline-offset-[-2px]">"{selectedProject.description}"</p>
                                </div>
                                <div className="bg-blue-50 rounded-[3rem] p-12 border border-blue-100 grid grid-cols-2 gap-10">
                                    <div className="text-center">
                                        <div className="text-4xl font-black text-slate-900 italic tracking-tighter mb-2">{selectedProject.members}</div>
                                        <div className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Current Team</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-4xl font-black text-blue-600 italic tracking-tighter mb-2">{selectedProject.needed}</div>
                                        <div className="text-[10px] text-blue-400 font-black uppercase tracking-widest">Active Slots</div>
                                    </div>
                                </div>
                                <div className="flex gap-8">
                                    <button onClick={handleApply} className="flex-1 btn-primary py-6 rounded-3xl shadow-blue-500/20 text-[10px] font-black tracking-widest">Apply to Mission</button>
                                    <button onClick={() => { setSelectedProject(null); openChat(selectedProject); }} className="flex-1 btn-outline py-6 rounded-3xl border-slate-200 text-slate-600 text-[10px] font-black tracking-widest">Comm Link</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Chat Engine */}
                {activeChat && (
                    <div className="fixed bottom-10 right-10 z-[120] w-[450px] animate-in slide-in-from-bottom-10 duration-500">
                        <div className="bg-white rounded-[3.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(37,99,235,0.2)] border border-slate-100 flex flex-col h-[650px]">
                            <div className="bg-blue-600 p-8 flex items-center justify-between shadow-2xl">
                                <div className="flex items-center gap-5">
                                    <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-white font-black text-lg">{activeChat.owner.charAt(0)}</div>
                                    <div>
                                        <div className="text-sm font-black text-white uppercase tracking-widest leading-none">{activeChat.owner}</div>
                                        <div className="text-[10px] text-blue-100 uppercase font-bold tracking-widest mt-1.5 opacity-80">Link Operational</div>
                                    </div>
                                </div>
                                <button onClick={() => setActiveChat(null)} className="text-white/70 hover:text-white transition-colors p-3 hover:bg-white/10 rounded-full"><X size={20} /></button>
                            </div>
                            <div className="flex-1 p-8 overflow-y-auto space-y-8 bg-slate-50/50">
                                {chatMessages.map((msg, idx) => (
                                    <div key={idx} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`p-5 rounded-3xl max-w-[85%] text-sm font-bold leading-relaxed ${msg.isMe ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20 rounded-tr-none' : 'bg-white text-slate-700 rounded-tl-none border border-slate-100 shadow-sm'}`}>
                                            {msg.text}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="p-8 bg-white border-t border-slate-100 flex gap-4 items-center">
                                <input type="text" placeholder="Encrypted msg..." value={messageInput} onChange={(e) => setMessageInput(e.target.value)} className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-sm font-bold outline-none focus:border-blue-500 transition-all text-slate-700" onKeyDown={(e) => { if (e.key === 'Enter') sendMessage(); }} />
                                <button onClick={sendMessage} className="w-14 h-14 bg-blue-600 rounded-2xl text-white flex items-center justify-center hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/30 active:scale-90"><Send size={24} /></button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CollaborationHub;
