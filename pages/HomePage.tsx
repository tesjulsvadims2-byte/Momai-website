
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { BlogPost } from '../types';
import { getPosts } from '../services/posts';
import { 
    ArrowRightIcon, DollarIcon, TimeIcon, LightbulbIcon, ChartIcon, ChatIcon, DesignIcon, CheckIcon
} from '../components/icons';
import BlogPostCard from '../components/BlogPostCard';


const HeroSection: React.FC = () => (
    <section className="relative bg-gradient-to-br from-peach-200 to-peach-100 py-16 md:py-24">
        <div className="absolute top-0 left-0 right-0 h-16 bg-repeat-x opacity-20" style={{ backgroundImage: `url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAiIGhlaWdodD0iMTUiIHZpZXdCb3g9IjAgMCAxMDAgMTUiPjxwYXRoIGQ9Ik0wLDEwIFEyMCwxNSA0MCwxMCBRNjAsNSA4MCwxMCBRMTAwLDUiIHN0cm9rZT0iI2ZmN2YwZSIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz48L3N2Zz4=')` }}></div>
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
                <h1 className="text-4xl md:text-5xl font-bold text-peach-800 mb-4">
                    <span className="hand-drawn">Mom-Friendly AI</span><br />
                    Earn While Your Kids Nap
                </h1>
                <p className="text-xl text-peach-700 mb-8">Simple tools & strategies you can implement in 15-minute chunks between diaper changes and playtime.</p>
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                    <Link to="/free-kit" className="btn-mom px-8 py-4 rounded-full text-white font-bold text-lg shadow-lg flex items-center justify-center">
                        Get My Free Starter Kit
                        <ArrowRightIcon className="w-5 h-5 ml-2" />
                    </Link>
                </div>
                <div className="mt-6 flex items-center">
                    <div className="flex -space-x-2">
                        <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100" alt="Mom 1" />
                        <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100" alt="Mom 2" />
                        <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100" alt="Mom 3" />
                    </div>
                    <p className="ml-4 text-sm text-peach-700">Join 5,432 moms already earning</p>
                </div>
            </div>
            <div className="md:w-1/2 relative mom-life-img-container">
                <img src="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=1170" alt="Mom working on laptop at a clean desk" className="mom-life-img w-full h-auto object-cover aspect-[4/3]" />
                <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-lg shadow-lg transform rotate-3">
                    <div className="flex items-center">
                        <div className="w-12 h-12 bg-peach-100 rounded-full flex items-center justify-center mr-3">
                            <DollarIcon className="w-6 h-6 text-peach-700" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-peach-700">+$500/month</p>
                            <p className="text-xs text-slate-500">with our AI system</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const PainPointsSection: React.FC = () => (
    <section id="mom-life" className="py-16 bg-white">
        <div className="container mx-auto px-4">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-peach-700 mb-4">
                    <span className="hand-drawn">We Get It, Mama</span>
                </h2>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto">The challenges of finding time and energy to earn from home</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-latte p-8 rounded-2xl shadow-md relative overflow-hidden">
                    <div className="absolute top-4 right-4 text-peach-500"><TimeIcon className="w-8 h-8" /></div>
                    <h3 className="text-2xl font-bold text-peach-700 mb-4">No Time</h3>
                    <p className="text-slate-600 mb-6">Between feedings, laundry, and playdates, your day disappears before you can focus on yourself.</p>
                    <div className="bg-peach-100 px-4 py-2 rounded-full inline-block"><p className="text-peach-700 text-sm font-medium">Our Solution: 15-minute AI routines</p></div>
                </div>
                <div className="bg-latte p-8 rounded-2xl shadow-md relative overflow-hidden">
                    <div className="absolute top-4 right-4 text-peach-500"><LightbulbIcon className="w-8 h-8" /></div>
                    <h3 className="text-2xl font-bold text-peach-700 mb-4">Tech Overwhelm</h3>
                    <p className="text-slate-600 mb-6">AI tools feel complicated when you're already juggling mom life and just need simple solutions.</p>
                    <div className="bg-peach-100 px-4 py-2 rounded-full inline-block"><p className="text-peach-700 text-sm font-medium">Our Solution: Mom-tested templates</p></div>
                </div>
                <div className="bg-latte p-8 rounded-2xl shadow-md relative overflow-hidden">
                    <div className="absolute top-4 right-4 text-peach-500"><ChartIcon className="w-8 h-8" /></div>
                    <h3 className="text-2xl font-bold text-peach-700 mb-4">Slow Results</h3>
                    <p className="text-slate-600 mb-6">Most side hustles take months to show income, but you need something that works now.</p>
                    <div className="bg-peach-100 px-4 py-2 rounded-full inline-block"><p className="text-peach-700 text-sm font-medium">Our Solution: Quick-win strategies</p></div>
                </div>
            </div>
        </div>
    </section>
);

const FeaturesSection: React.FC = () => (
    <section id="tools" className="py-16 bg-latte">
        <div className="container mx-auto px-4">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-peach-700 mb-4"><span className="hand-drawn">Mom-Approved AI Tools</span></h2>
                <p className="text-xl text-slate-600 max-w-2xl mx-auto">Everything we recommend has been tested by real moms with limited time and tech skills.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
                <div className="feature-card bg-white p-8 rounded-2xl shadow-md relative overflow-hidden">
                    <div className="absolute top-4 right-4 text-peach-500"><ChatIcon className="w-8 h-8" /></div>
                    <h3 className="text-2xl font-bold text-peach-700 mb-4">ChatGPT for Content</h3>
                    <p className="text-slate-600 mb-6">Generate blog posts, social media captions, and product descriptions in minutes instead of hours.</p>
                    <div className="flex items-center"><img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100" alt="Testimonial from Sarah" className="w-10 h-10 rounded-full mr-3 object-cover" /><p className="text-sm text-slate-500">"I wrote 30 Pinterest pins during naptime!" - Sarah, Mom of 2</p></div>
                </div>
                <div className="feature-card bg-white p-8 rounded-2xl shadow-md relative overflow-hidden">
                    <div className="absolute top-4 right-4 text-peach-500"><DesignIcon className="w-8 h-8" /></div>
                    <h3 className="text-2xl font-bold text-peach-700 mb-4">Canva Magic Design</h3>
                    <p className="text-slate-600 mb-6">Create professional-looking Pinterest pins, Instagram posts, and eBook covers with AI assistance.</p>
                    <div className="flex items-center"><img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=100" alt="Testimonial from Jessica" className="w-10 h-10 rounded-full mr-3 object-cover" /><p className="text-sm text-slate-500">"Made my first product cover during preschool pickup!" - Jessica</p></div>
                </div>
                <div className="feature-card bg-white p-8 rounded-2xl shadow-md relative overflow-hidden">
                    <div className="absolute top-4 right-4 text-peach-500"><DollarIcon className="w-8 h-8" /></div>
                    <h3 className="text-2xl font-bold text-peach-700 mb-4">Affiliate Marketing</h3>
                    <p className="text-slate-600 mb-6">Let AI research and recommend products while you earn commissions from your recommendations.</p>
                    <div className="flex items-center"><img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100" alt="Testimonial from Maria" className="w-10 h-10 rounded-full mr-3 object-cover" /><p className="text-sm text-slate-500">"Earned $127 last month during naps!" - Maria, Work-at-Home Mom</p></div>
                </div>
            </div>
            <div className="text-center mt-12">
                <Link to="/free-kit" className="btn-mom inline-flex items-center justify-center px-8 py-4 rounded-full text-white font-bold shadow-lg text-lg">
                    Get All 5 AI Tools in Our Free Kit <ArrowRightIcon className="w-5 h-5 ml-2" />
                </Link>
            </div>
        </div>
    </section>
);

const HowItWorksSection: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log({ name, email });
        alert('Thank you for signing up!');
        setName('');
        setEmail('');
    };
    
    return (
        <section id="hustles" className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-peach-700 mb-4"><span className="hand-drawn">Your 15-Minute AI Routine</span></h2>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">How real moms are making money with AI in small time chunks</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    <div className="bg-latte p-6 rounded-xl shadow-sm relative"><div className="w-16 h-16 bg-peach-100 rounded-full flex items-center justify-center text-peach-700 font-bold text-2xl mb-4">1</div><h3 className="text-xl font-bold text-peach-700 mb-3">Pick Your Niche</h3><p className="text-slate-600 mb-6">Choose something you already know about (parenting, cooking, budgeting) - no need to be an expert!</p><img src="https://images.unsplash.com/photo-1533100984131-013a24599909?q=80&w=800" alt="Mom brainstorming in a journal" className="rounded-lg w-full object-cover aspect-square" /></div>
                    <div className="bg-latte p-6 rounded-xl shadow-sm relative"><div className="w-16 h-16 bg-peach-100 rounded-full flex items-center justify-center text-peach-700 font-bold text-2xl mb-4">2</div><h3 className="text-xl font-bold text-peach-700 mb-3">Let AI Do the Heavy Lifting</h3><p className="text-slate-600 mb-6">Use our templates to generate content, product ideas, and marketing materials in minutes.</p><img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=800" alt="Mom's hands typing on a laptop" className="rounded-lg w-full object-cover aspect-square" /></div>
                    <div className="bg-latte p-6 rounded-xl shadow-sm relative"><div className="w-16 h-16 bg-peach-100 rounded-full flex items-center justify-center text-peach-700 font-bold text-2xl mb-4">3</div><h3 className="text-xl font-bold text-peach-700 mb-3">Add Your Mom Touch</h3><p className="text-slate-600 mb-6">Personalize with your experiences - this is what makes your content valuable and unique.</p><img src="https://images.unsplash.com/photo-1621905334312-f362327431e5?q=80&w=800" alt="Smiling mom adding a personal touch to her work" className="rounded-lg w-full object-cover aspect-square" /></div>
                </div>
                <div className="bg-peach-50 p-8 rounded-2xl shadow-inner">
                    <div className="flex flex-col md:flex-row items-center">
                        <div className="md:w-1/2 mb-6 md:mb-0">
                            <h3 className="text-2xl font-bold text-peach-700 mb-4">Get Our Free Starter Kit</h3>
                            <p className="text-slate-600 mb-6">Includes our 5 most profitable AI templates, step-by-step guides, and a 15-minute routine checklist.</p>
                            <ul className="space-y-3 mb-6">
                                <li className="flex items-center"><CheckIcon className="w-5 h-5 text-peach-500 mr-2" /><span className="text-slate-700">ChatGPT prompts for busy moms</span></li>
                                <li className="flex items-center"><CheckIcon className="w-5 h-5 text-peach-500 mr-2" /><span className="text-slate-700">Canva templates for non-designers</span></li>
                                <li className="flex items-center"><CheckIcon className="w-5 h-5 text-peach-500 mr-2" /><span className="text-slate-700">Affiliate product research guide</span></li>
                            </ul>
                        </div>
                        <div className="md:w-1/2">
                            <div className="bg-white p-6 rounded-xl shadow-md">
                                <h4 className="text-lg font-bold text-peach-700 mb-4">Download Your Free Kit</h4>
                                <form className="space-y-4" onSubmit={handleSubmit}>
                                    <input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 rounded-lg border border-peach-200 focus:outline-none focus:ring-2 focus:ring-peach-300" required />
                                    <input type="email" placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-lg border border-peach-200 focus:outline-none focus:ring-2 focus:ring-peach-300" required />
                                    <button type="submit" className="btn-mom w-full px-6 py-3 rounded-lg text-white font-bold shadow-md">Get Instant Access</button>
                                </form>
                                <p className="text-xs text-slate-500 mt-3">We respect your privacy. Unsubscribe at any time.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const BlogPreviewSection: React.FC = () => {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const fetchedPosts = await getPosts();
                setPosts(fetchedPosts.slice(0, 3)); // Get first 3 posts for preview
            } catch (err) {
                setError('Failed to load blog posts. Please try again later.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    return (
        <section className="py-16 bg-latte">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-peach-700 mb-4"><span className="hand-drawn">Latest From the Blog</span></h2>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">Mom-friendly AI tips you can implement today</p>
                </div>
                {loading && <p className="text-center">Loading posts...</p>}
                {error && <p className="text-center text-red-500">{error}</p>}
                {!loading && !error && (
                    <div className="grid md:grid-cols-3 gap-8">
                        {posts.map(post => <BlogPostCard key={post.id} post={post} />)}
                    </div>
                )}
                <div className="text-center mt-12">
                    <Link to="/blog" className="inline-flex items-center text-peach-600 font-bold text-lg">
                        View All Blog Posts <ArrowRightIcon className="w-5 h-5 ml-2" />
                    </Link>
                </div>
            </div>
        </section>
    );
};

const FinalCTASection: React.FC = () => {
    const [email, setEmail] = useState('');
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log({ email });
        alert('Thank you for signing up!');
        setEmail('');
    };

    return (
        <section className="py-16 bg-gradient-to-br from-peach-500 to-blush-500 text-white">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your AI Money-Making Journey?</h2>
                <p className="text-xl mb-8 max-w-2xl mx-auto">Get our free starter kit with 5 done-for-you AI templates and step-by-step guides.</p>
                <div className="max-w-md mx-auto">
                    <form className="flex flex-col sm:flex-row gap-4" onSubmit={handleSubmit}>
                        <input type="email" placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} className="flex-grow px-4 py-3 rounded-full text-slate-800 focus:outline-none focus:ring-2 focus:ring-peach-300" required />
                        <button type="submit" className="btn-mom px-6 py-3 rounded-full text-white font-bold shadow-md whitespace-nowrap">Get My Free Kit</button>
                    </form>
                    <p className="text-sm mt-3 opacity-80">We respect your privacy. Unsubscribe at any time.</p>
                </div>
            </div>
        </section>
    );
};


const HomePage: React.FC = () => {
    return (
        <>
            <HeroSection />
            <PainPointsSection />
            <FeaturesSection />
            <HowItWorksSection />
            <BlogPreviewSection />
            <FinalCTASection />
        </>
    );
};

export default HomePage;