
import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';

// Page Imports
import HomePage from './pages/HomePage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import CategoryPage from './pages/CategoryPage';
import AboutPage from './pages/AboutPage';
import ResourcesPage from './pages/ResourcesPage';
import ContactPage from './pages/ContactPage';
import LeadMagnetPage from './pages/LeadMagnetPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import DisclaimerPage from './pages/DisclaimerPage';

// Component Imports
import Header from './components/Header';
import Footer from './components/Footer';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <>
        <Header />
        <main>{children}</main>
        <Footer />
    </>
);

const AppContent = () => {
    const location = useLocation();

    React.useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <Routes>
            {/* Standalone Pages */}
            <Route path="/free-kit" element={<LeadMagnetPage />} />

            {/* Main Layout Pages */}
            <Route path="/about" element={<MainLayout><AboutPage /></MainLayout>} />
            <Route path="/resources" element={<MainLayout><ResourcesPage /></MainLayout>} />
            <Route path="/contact" element={<MainLayout><ContactPage /></MainLayout>} />
            
            {/* Blog Pages */}
            <Route path="/blog" element={<MainLayout><BlogPage /></MainLayout>} />
            <Route path="/blog/:slug" element={<MainLayout><BlogPostPage /></MainLayout>} />
            <Route path="/category/:slug" element={<MainLayout><CategoryPage /></MainLayout>} />
            
            {/* Legal Pages */}
            <Route path="/privacy-policy" element={<MainLayout><PrivacyPolicyPage /></MainLayout>} />
            <Route path="/terms-of-service" element={<MainLayout><TermsOfServicePage /></MainLayout>} />
            <Route path="/disclaimer" element={<MainLayout><DisclaimerPage /></MainLayout>} />
            
            {/* Home Page */}
            <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
        </Routes>
    );
};

const App: React.FC = () => {
    return (
        <HashRouter>
            <AppContent />
        </HashRouter>
    );
};

export default App;
