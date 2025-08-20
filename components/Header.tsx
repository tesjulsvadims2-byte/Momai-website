
import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { LogoIcon, SearchIcon, MenuIcon } from './icons';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Resources', path: '/resources' },
        { name: 'Blog', path: '/blog' },
        { name: 'Contact', path: '/contact' },
    ];

    const activeLinkStyle = { color: '#bf5f0b' };

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center">
                    <LogoIcon className="w-8 h-8 text-peach-500 mr-2" />
                    <span className="text-2xl font-bold text-peach-700 font-handwriting">MomAI</span>
                </Link>
                <nav className="hidden md:flex space-x-8">
                    {navLinks.map(link => (
                        <NavLink 
                          key={link.name} 
                          to={link.path} 
                          className="nav-link text-slate-600 hover:text-peach-700 font-medium"
                          style={({ isActive }) => isActive ? activeLinkStyle : {}}
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </nav>
                <div className="flex items-center space-x-4">
                    <button className="hidden md:block text-peach-600 hover:text-peach-800">
                        <SearchIcon className="w-6 h-6" />
                    </button>
                    <Link to="/free-kit" className="btn-mom px-4 py-2 rounded-full text-white font-medium text-sm">
                        Get Started
                    </Link>
                    <button className="md:hidden text-peach-700" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Open menu">
                        <MenuIcon className="w-6 h-6" />
                    </button>
                </div>
            </div>
            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white py-4">
                    <nav className="flex flex-col items-center space-y-4">
                         {navLinks.map(link => (
                            <NavLink 
                              key={link.name} 
                              to={link.path} 
                              className="text-slate-600 hover:text-peach-700 font-medium" 
                              onClick={() => setIsMenuOpen(false)}
                              style={({ isActive }) => isActive ? activeLinkStyle : {}}
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
