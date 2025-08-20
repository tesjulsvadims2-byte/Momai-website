
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, CheckIcon } from '../components/icons';

const AboutPage: React.FC = () => {
    return (
        <>
            {/* Hero Section */}
            <section className="bg-latte py-16 md:py-24">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-peach-700 mb-4">
                        <span className="hand-drawn">Hey, I'm Sarah!</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        A mom of two, a coffee enthusiast, and a firm believer that you don't have to choose between being a great parent and having your own financial goals.
                    </p>
                </div>
            </section>

            {/* Main Content Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1">
                        <h2 className="text-3xl font-bold text-peach-800 mb-6">My "Aha!" Moment</h2>
                        <div className="prose max-w-none text-slate-700">
                            <p>
                                A few years ago, I was deep in the trenches of early motherhood. I loved being a mom, but I also felt a piece of myself slipping away. I missed the challenge, the creativity, and yes, the income from my previous career.
                            </p>
                            <p>
                                I tried everything—MLMs, freelance writing, surveys—but nothing fit into the chaotic, unpredictable 15-minute pockets of time I had between naps and feedings. I was exhausted and close to giving up.
                            </p>
                            <p>
                                Then I stumbled upon AI. At first, it seemed intimidating. But as I started to play with tools like ChatGPT and Canva's Magic Design, I had my "aha!" moment. This was it. This was the leverage I needed. AI could do the heavy lifting, the research, the first drafts, and I could use my precious time to add the final, human touch.
                            </p>
                        </div>
                    </div>
                     <div className="order-1 md:order-2">
                        <img 
                            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800"
                            alt="Sarah, the founder of MomAI"
                            className="rounded-2xl shadow-lg w-full h-auto object-cover aspect-[4/5]"
                        />
                    </div>
                </div>
            </section>
            
            {/* Mission Section */}
            <section className="py-16 bg-peach-50">
                <div className="container mx-auto px-4 text-center">
                     <h2 className="text-3xl font-bold text-peach-800 mb-6">Why MomAI Exists</h2>
                     <p className="text-lg text-slate-600 max-w-3xl mx-auto mb-8">
                        I created MomAI to be the resource I wish I'd had. My mission is to demystify artificial intelligence and show you, step-by-step, how to use simple AI tools to build real income streams from home, even if you only have 15 minutes at a time.
                     </p>
                     <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <div className="bg-white p-6 rounded-xl shadow-sm">
                            <h3 className="font-bold text-peach-700 text-xl mb-2">Simplicity First</h3>
                            <p className="text-slate-600">No tech jargon. Just easy-to-follow guides and templates for busy moms.</p>
                        </div>
                         <div className="bg-white p-6 rounded-xl shadow-sm">
                            <h3 className="font-bold text-peach-700 text-xl mb-2">Action-Oriented</h3>
                            <p className="text-slate-600">Every piece of content is designed to be implemented in 15-minute chunks.</p>
                        </div>
                         <div className="bg-white p-6 rounded-xl shadow-sm">
                            <h3 className="font-bold text-peach-700 text-xl mb-2">Real Results</h3>
                            <p className="text-slate-600">We focus on strategies that can generate income quickly, not in 6 months.</p>
                        </div>
                     </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-latte">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-peach-800 mb-4">Ready to Join Me?</h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                        Your journey starts here. Get my free starter kit and discover the 5 easiest AI tools you can start using today.
                    </p>
                    <Link to="/free-kit" className="btn-mom inline-flex items-center justify-center px-8 py-4 rounded-full text-white font-bold shadow-lg text-lg">
                        Get My Free Starter Kit
                        <ArrowRightIcon className="w-5 h-5 ml-2" />
                    </Link>
                </div>
            </section>
        </>
    );
};

export default AboutPage;
