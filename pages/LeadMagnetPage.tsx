import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LogoIcon, CheckIcon } from '../components/icons';

const LeadMagnetPage: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log({ name, email });
        alert('Your kit is on its way!');
        setName('');
        setEmail('');
    };

    return (
        <div className="min-h-screen bg-buttermilk flex flex-col">
            <header className="py-6 px-4 sm:px-8">
                <Link to="/" className="flex items-center w-fit">
                    <LogoIcon className="w-8 h-8 text-peach-500 mr-2" />
                    <span className="text-2xl font-bold text-peach-700 font-handwriting">MomAI</span>
                </Link>
            </header>
            <main className="flex-grow flex items-center justify-center py-12 px-4">
                <div className="container mx-auto max-w-4xl">
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row">
                        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                            <h1 className="text-3xl md:text-4xl font-bold text-peach-800 mb-4">
                                Your <span className="hand-drawn">Free AI Starter Kit</span> Is Waiting!
                            </h1>
                            <p className="text-lg text-slate-600 mb-6">
                                Stop the overwhelm and start earning. Get the exact tools and templates busy moms are using to build income streams from home.
                            </p>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-start">
                                    <CheckIcon className="w-6 h-6 text-peach-500 mr-3 flex-shrink-0 mt-1" />
                                    <span className="text-slate-700"><strong>5 Profitable AI Templates:</strong> Copy-paste prompts for social media, blogs, and product ideas.</span>
                                </li>
                                <li className="flex items-start">
                                    <CheckIcon className="w-6 h-6 text-peach-500 mr-3 flex-shrink-0 mt-1" />
                                    <span className="text-slate-700"><strong>15-Minute Routine Checklist:</strong> A step-by-step plan to fit your side hustle into naptime.</span>
                                </li>
                                <li className="flex items-start">
                                    <CheckIcon className="w-6 h-6 text-peach-500 mr-3 flex-shrink-0 mt-1" />
                                    <span className="text-slate-700"><strong>Mom-Approved Tools Guide:</strong> Our shortlist of the easiest and most effective AI tools.</span>
                                </li>
                            </ul>
                            <div className="bg-peach-50 p-6 rounded-xl shadow-inner">
                                <h4 className="text-lg font-bold text-peach-700 mb-4 text-center">Get Instant Access Now</h4>
                                <form className="space-y-4" onSubmit={handleSubmit}>
                                    <input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 rounded-lg border border-peach-200 focus:outline-none focus:ring-2 focus:ring-peach-300" required />
                                    <input type="email" placeholder="Your Best Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-lg border border-peach-200 focus:outline-none focus:ring-2 focus:ring-peach-300" required />
                                    <button type="submit" className="btn-mom w-full px-6 py-3 rounded-lg text-white font-bold shadow-md text-lg">
                                        Send My Free Kit!
                                    </button>
                                </form>
                                <p className="text-xs text-slate-500 mt-3 text-center">100% free. Unsubscribe anytime.</p>
                            </div>
                        </div>
                        <div className="w-full md:w-1/2 hidden md:block">
                            <img src="https://images.unsplash.com/photo-1542364451-f35d514a6016?q=80&w=800" alt="Mom smiling while working on a laptop in her home office" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LeadMagnetPage;