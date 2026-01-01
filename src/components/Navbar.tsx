import React from 'react';
import { NavLink } from 'react-router-dom';

interface NavbarProps {
    children?: React.ReactNode;
    className?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ children, className }) => {
    return (
        <div className={`fixed top-6 left-0 right-0 z-50 flex justify-center px-4 ${className || ''}`}>
            <nav className="glass bg-black/40 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 flex items-center justify-between gap-8 max-w-5xl w-full shadow-2xl shadow-black/50">
                {children || (
                    <>
                        <NavbarLogo />
                        <div className="flex items-center gap-6">
                            <NavLink to="/" className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-gray-400 hover:text-white'}`}>
                                Home
                            </NavLink>
                            <NavLink to="/docs" className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-gray-400 hover:text-white'}`}>
                                Documentation
                            </NavLink>
                            <NavLink to="/demo" className={({ isActive }) => `text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-gray-400 hover:text-white'}`}>
                                Demo
                            </NavLink>
                        </div>
                    </>
                )}
            </nav>
        </div>
    );
};

export const NavbarLogo: React.FC = () => (
    <div className="flex items-center gap-3">
        <img src="/logo.png" alt="NeuroBridge Logo" className="w-8 h-8 object-contain" />
        <span className="text-lg font-bold tracking-tight text-white">NeuroBridge</span>
    </div>
);
