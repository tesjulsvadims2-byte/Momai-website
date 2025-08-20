
import React, { useState } from 'react';

const ContactPage: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert('Thank you for your message! I\'ll get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="bg-latte py-16">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-peach-700 mb-4">
                        <span className="hand-drawn">Get In Touch</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        Have a question, a suggestion, or just want to say hi? I'd love to hear from you!
                    </p>
                </div>

                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 bg-white p-8 rounded-2xl shadow-lg">
                    {/* Contact Form */}
                    <div>
                        <h2 className="text-2xl font-bold text-peach-800 mb-6">Send a Message</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Your Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-peach-200 focus:outline-none focus:ring-2 focus:ring-peach-300"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Your Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-peach-200 focus:outline-none focus:ring-2 focus:ring-peach-300"
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Your Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-lg border border-peach-200 focus:outline-none focus:ring-2 focus:ring-peach-300"
                                ></textarea>
                            </div>
                            <button type="submit" className="btn-mom w-full px-6 py-3 rounded-lg text-white font-bold shadow-md">
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Contact Info & FAQ */}
                    <div className="bg-peach-50 p-8 rounded-xl">
                        <h3 className="text-xl font-bold text-peach-800 mb-4">Quick Answers</h3>
                        <div className="space-y-4 text-slate-700">
                            <div>
                                <h4 className="font-semibold">Do you offer 1-on-1 coaching?</h4>
                                <p className="text-sm">Not at this time, but all my best knowledge is packed into the blog and the free starter kit!</p>
                            </div>
                             <div>
                                <h4 className="font-semibold">Can I feature my product on your site?</h4>
                                <p className="text-sm">I only recommend products I personally use and love. If you think your product is a great fit, feel free to reach out.</p>
                            </div>
                        </div>

                        <h3 className="text-xl font-bold text-peach-800 mt-8 mb-4">Connect on Social</h3>
                        <p className="text-slate-700 mb-4">For general questions and community, find me on social media!</p>
                        {/* Add social links here */}

                        <h3 className="text-xl font-bold text-peach-800 mt-8 mb-2">Email</h3>
                        <a href="mailto:hello@momai.com" className="text-peach-600 hover:underline">hello@momai.com</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
