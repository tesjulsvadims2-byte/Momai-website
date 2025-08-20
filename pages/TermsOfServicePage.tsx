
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

const TermsOfServicePage: React.FC = () => {
    return (
        <LegalPageLayout title="Terms of Service">
            <h2>1. Terms</h2>
            <p>By accessing the website at MomAI, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site. The materials contained in this website are protected by applicable copyright and trademark law.</p>

            <h2>2. Use License</h2>
            <p>Permission is granted to temporarily download one copy of the materials (information or software) on MomAI's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            <ol>
                <li>modify or copy the materials;</li>
                <li>use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
                <li>attempt to decompile or reverse engineer any software contained on MomAI's website;</li>
                <li>remove any copyright or other proprietary notations from the materials; or</li>
                <li>transfer the materials to another person or "mirror" the materials on any other server.</li>
            </ol>
            This license shall automatically terminate if you violate any of these restrictions and may be terminated by MomAI at any time.</p>

            <h2>3. Limitations</h2>
            <p>In no event shall MomAI or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on MomAI's website, even if MomAI or a MomAI authorized representative has been notified orally or in writing of the possibility of such damage.</p>
            
            <p><em>Last updated: May 20, 2024. Please note this is a template and not legal advice.</em></p>
        </LegalPageLayout>
    );
};

export default TermsOfServicePage;
