import { Briefcase, MapPin, Clock, ArrowUpRight, Terminal } from 'lucide-react';

const Careers = () => {
    const jobs = [
        { title: 'Senior Backend Engineer', location: 'Remote', type: 'Full-time', dept: 'Engineering' },
        { title: 'Product Designer', location: 'New York, NY', type: 'Full-time', dept: 'Design' },
        { title: 'Technical Writer', location: 'Remote', type: 'Contract', dept: 'Content' },
        { title: 'DevOps Architect', location: 'San Francisco, CA', type: 'Full-time', dept: 'Infrastructure' },
    ];

    return (
        <div className="bg-white min-h-screen">
            <div className="container mx-auto px-6 py-20 lg:py-40 animate-in fade-in duration-700">
                <div className="text-center mb-24">
                    <h1 className="text-4xl lg:text-5xl font-black italic tracking-tighter uppercase mb-6 text-slate-900 leading-none">Explore <span className="text-blue-600">Open Slots</span></h1>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium italic">"Join the core team building the world's most developer-friendly bridge."</p>
                </div>

                <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
                    {jobs.map((job, i) => (
                        <div key={i} className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-500/20 transition-all group cursor-pointer flex flex-col justify-between">
                            <div>
                                <div className="flex justify-between items-start mb-8">
                                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                                        <Briefcase size={24} />
                                    </div>
                                    <button className="btn-outline border-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-3 text-[10px] font-black uppercase tracking-widest shadow-sm">Initialize App</button>
                                </div>
                                <span className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] mb-2 block">{job.dept} UNIT</span>
                                <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors uppercase italic tracking-tighter mb-6">{job.title}</h3>
                            </div>
                            <div className="flex gap-6 text-slate-400 text-[10px] font-black uppercase tracking-widest pt-6 border-t border-slate-50">
                                <div className="flex items-center gap-2"><MapPin size={16} className="text-blue-500" /> {job.location}</div>
                                <div className="flex items-center gap-2"><Clock size={16} className="text-blue-500" /> {job.type}</div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-32 bg-slate-900 p-16 rounded-[4.5rem] text-center max-w-5xl mx-auto overflow-hidden relative shadow-2xl">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 blur-[120px] -mr-40 -mt-40 rounded-full"></div>
                    <h2 className="text-4xl font-black uppercase italic mb-6 text-white tracking-tighter">Uncharted Territory?</h2>
                    <p className="text-slate-400 mb-12 font-medium max-w-xl mx-auto text-lg italic">If your specialization isn't listed, transmit your credentials directly to our talent node.</p>
                    <button className="bg-blue-600 text-white py-5 px-14 text-[10px] font-black uppercase tracking-widest rounded-3xl hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/20 flex items-center gap-3 mx-auto">
                        Contact Recruitment <ArrowUpRight size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Careers;
