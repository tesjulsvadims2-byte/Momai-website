
import React from 'react';
import { ChatIcon, DesignIcon, DollarIcon, LightbulbIcon, ArrowRightIcon } from '../components/icons';

interface Resource {
    icon: React.ElementType;
    title: string;
    description: string;
    link: string;
    cta: string;
}

interface ResourceCategory {
    categoryTitle: string;
    resources: Resource[];
}

const resourceData: ResourceCategory[] = [
    {
        categoryTitle: "AI Content & Writing",
        resources: [
            { icon: ChatIcon, title: "ChatGPT", description: "Your go-to for brainstorming ideas, writing blog posts, social media captions, and emails.", link: "#", cta: "Use ChatGPT" },
            { icon: LightbulbIcon, title: "Copy.ai", description: "An excellent tool for writing marketing copy, product descriptions, and ad headlines.", link: "#", cta: "Try Copy.ai" },
        ]
    },
    {
        categoryTitle: "Design & Visuals",
        resources: [
            { icon: DesignIcon, title: "Canva Magic Studio", description: "Create professional graphics, Pinterest pins, and lead magnets with AI-powered design tools.", link: "#", cta: "Design with Canva" },
            { icon: LightbulbIcon, title: "Midjourney", description: "Generate stunning, unique images from simple text prompts for your blog or products.", link: "#", cta: "Explore Midjourney" },
        ]
    },
    {
        categoryTitle: "Business & Marketing",
        resources: [
            { icon: DollarIcon, title: "ConvertKit", description: "Our favorite tool for email marketing, building landing pages, and selling digital products.", link: "#", cta: "Start with ConvertKit" },
            { icon: LightbulbIcon, title: "Tailwind", description: "Schedule your Pinterest and Instagram posts automatically. A huge time-saver!", link: "#", cta: "Get Tailwind" },
        ]
    }
];

const ResourceCard: React.FC<Resource> = ({ icon: Icon, title, description, link, cta }) => (
    <div className="bg-white p-6 rounded-xl shadow-md flex flex-col">
        <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-peach-100 rounded-full flex items-center justify-center mr-4">
                <Icon className="w-6 h-6 text-peach-700" />
            </div>
            <h3 className="text-xl font-bold text-peach-800">{title}</h3>
        </div>
        <p className="text-slate-600 mb-6 flex-grow">{description}</p>
        <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-white font-medium shadow-md btn-mom mt-auto">
            {cta}
            <ArrowRightIcon className="w-4 h-4 ml-2" />
        </a>
    </div>
);


const ResourcesPage: React.FC = () => {
    return (
        <div className="bg-latte py-16">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-peach-700 mb-4">
                        <span className="hand-drawn">Mom-Approved Tools</span>
                    </h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                        My curated list of the best, simplest, and most effective tools to help you build your online business. No fluff, just what works.
                    </p>
                </div>

                <div className="space-y-16">
                    {resourceData.map(category => (
                        <div key={category.categoryTitle}>
                            <h2 className="text-3xl font-bold text-peach-800 mb-8 text-center">{category.categoryTitle}</h2>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {category.resources.map(resource => (
                                    <ResourceCard key={resource.title} {...resource} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="bg-peach-50 p-8 rounded-2xl shadow-inner mt-20 text-center">
                     <h3 className="text-2xl font-bold text-peach-700 mb-4">Disclosure</h3>
                     <p className="text-slate-600 max-w-3xl mx-auto">
                        Some of the links on this page are affiliate links, which means I may earn a commission if you click on them and make a purchase. This comes at no extra cost to you. I only recommend products I personally use and love. Thank you for your support!
                     </p>
                </div>
            </div>
        </div>
    );
};

export default ResourcesPage;
