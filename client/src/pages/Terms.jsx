import { Terminal } from 'lucide-react';

const Terms = () => {
    return (
        <div className="bg-white min-h-screen">
            <div className="container mx-auto px-6 py-20 lg:py-40 animate-in fade-in duration-700">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-20">
                        <h1 className="text-4xl lg:text-5xl font-black italic tracking-tighter uppercase mb-4 text-slate-900 leading-none">Terms of <span className="text-blue-600">Service</span></h1>
                        <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.5em]">The Infrastructure Agreement</p>
                    </div>

                    <div className="space-y-6">
                        {[
                            { title: '1. Access Protocols', content: 'By initializing the DevBridge matrix, you agree to abide by our distributed network standards. Any attempt to disrupt node synchronization or bypass security matrix layers will result in immediate termination.' },
                            { title: '2. User Ownership', content: 'You retain full ownership of all code and APIs deployed on our bridge. DevBridge does not claim intellectual property rights over your independent infrastructure nodes.' },
                            { title: '3. Acceptable Conduct', content: 'The collective forbids the deployment of malicious scripts, hardware-draining protocols, or illegal scraping modules. We maintain a zero-tolerance policy for network abuse.' },
                            { title: '4. Service Availability', content: 'While we strive for 99.99% matrix uptime, DevBridge is not liable for data loss during unscheduled maintenance or planetary-scale network outages.' },
                        ].map((section, idx) => (
                            <div key={idx} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:border-blue-500/20 transition-all">
                                <h2 className="text-sm font-black uppercase italic mb-4 text-blue-600 tracking-widest leading-none">{section.title}</h2>
                                <p className="text-slate-500 font-medium leading-relaxed italic text-sm">"{section.content}"</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-20 p-16 bg-blue-600 rounded-[4rem] text-center relative overflow-hidden shadow-2xl shadow-blue-500/20">
                        <div className="absolute top-0 left-0 w-full h-2 bg-white/20"></div>
                        <h3 className="text-2xl font-black mb-6 text-white uppercase italic tracking-tighter">System Acceptance</h3>
                        <p className="text-blue-100 text-sm mb-12 font-medium max-w-md mx-auto">By initializing your environment, you digitally sign and accept the infrastructure protocols described above.</p>
                        <div className="text-white font-black italic tracking-tighter text-5xl opacity-10 select-none">DIGITAL SIGNATURE ACTIVE</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Terms;
