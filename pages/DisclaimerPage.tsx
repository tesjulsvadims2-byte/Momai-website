
import React from 'react';

const LegalPageLayout: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white py-16">
        <div className="container mx-auto px-4 max-w-3xl">
            <h1 className="text-4xl font-bold text-peach-800 mb-8 text-center">{title}</h1>
            <div className="prose lg:prose-lg max-w-none text-slate-700">
                {children}
            </div>
        </div>
    </div>
);

const DisclaimerPage: React.FC = () => {
    return (
        <LegalPageLayout title="Disclaimer">
            <p>The information provided by MomAI is for general informational purposes only. All information on the site is provided in good faith, however, we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the site.</p>
            
            <h2>Professional Disclaimer</h2>
            <p>The site cannot and does not contain financial or legal advice. The information is provided for general informational and educational purposes only and is not a substitute for professional advice. Accordingly, before taking any actions based upon such information, we encourage you to consult with the appropriate professionals. We do not provide any kind of financial or legal advice. THE USE OR RELIANCE OF ANY INFORMATION CONTAINED ON THIS SITE IS SOLELY AT YOUR OWN RISK.</p>

            <h2>Affiliates Disclaimer</h2>
            <p>This site may contain links to affiliate websites, and we receive an affiliate commission for any purchases made by you on the affiliate website using such links. Our affiliates include but are not limited to, ConvertKit, Tailwind, and others.</p>

            <h2>Earnings Disclaimer</h2>
            <p>Every effort has been made to accurately represent our products/services and their potential. Any earnings or income statements, or earnings or income examples, are only estimates of what we think you can possibly earn. There is no assurance you'll do as well. If you rely upon our figures, you must accept the risk of not doing as well.</p>

            <p><em>Last updated: May 20, 2024. Please note this is a template and not legal advice.</em></p>
        </LegalPageLayout>
    );
};

export default DisclaimerPage;
