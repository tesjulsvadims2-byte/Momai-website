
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

const PrivacyPolicyPage: React.FC = () => {
    return (
        <LegalPageLayout title="Privacy Policy">
            <p className="lead">Your privacy is important to us. It is MomAI's policy to respect your privacy regarding any information we may collect from you across our website.</p>
            
            <h2>1. Information we collect</h2>
            <p><strong>Log data:</strong> When you visit our website, our servers may automatically log the standard data provided by your web browser. It may include your computer’s Internet Protocol (IP) address, your browser type and version, the pages you visit, the time and date of your visit, the time spent on each page, and other details.</p>
            <p><strong>Personal information:</strong> We may ask for personal information, such as your name and email address. We collect this information by fair and lawful means, with your knowledge and consent. We also let you know why we’re collecting it and how it will be used.</p>

            <h2>2. Legal basis for processing</h2>
            <p>We will process your personal information lawfully, fairly and in a transparent manner. We collect and process information about you only where we have legal bases for doing so.</p>

            <h2>3. Security of your personal information</h2>
            <p>We will protect personal information within commercially acceptable means to prevent loss and theft, as well as unauthorized access, disclosure, copying, use or modification.</p>

            <h2>4. Your rights and controlling your personal information</h2>
            <p>You always retain the right to withhold personal information from us, with the understanding that your experience of our website may be affected. We will not discriminate against you for exercising any of your rights over your personal information.</p>
            
            <p><em>Last updated: May 20, 2024. Please note this is a template and not legal advice.</em></p>
        </LegalPageLayout>
    );
};

export default PrivacyPolicyPage;
