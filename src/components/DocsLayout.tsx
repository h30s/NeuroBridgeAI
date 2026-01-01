import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { Navbar, NavbarLogo } from './Navbar';
import { Button } from './ui/Button';
import { Book, FileText, Server, Code, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface DocsLayoutProps {
    children: ReactNode;
}

export function DocsLayout({ children }: DocsLayoutProps) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const links = [
        { to: '/docs/architecture', label: 'Architecture', icon: <Server size={18} /> },
        { to: '/docs/deployment', label: 'Deployment', icon: <Code size={18} /> },
        { to: '/docs/user-guide', label: 'User Guide', icon: <Book size={18} /> },
    ];

    return (
        <div className="min-h-screen bg-black text-white flex flex-col">
            <Navbar>
                <NavbarLogo />

                {/* Centered Links - Pointing back to landing page sections */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
                    <a href="/docs" className="hover:text-white transition-colors">Documentation</a>
                    <a href="/#solution" className="hover:text-white transition-colors">Features</a>
                    <a href="/#how-it-works" className="hover:text-white transition-colors">How it works</a>
                    <a href="/#impact" className="hover:text-white transition-colors">Impact</a>
                    <a href="/#impact" className="hover:text-white transition-colors">Reviews</a>
                </div>

                {/* Right CTA */}
                <div className="flex items-center gap-6">
                    <a href="/login" className="hidden md:block text-sm font-medium text-gray-300 hover:text-white transition-colors">
                        Login
                    </a>
                    <a href="/demo">
                        <Button variant="white" size="sm" className="rounded-full px-6 font-bold text-black hover:bg-gray-200 transition-colors">
                            Get started
                        </Button>
                    </a>
                </div>
            </Navbar>

            <div className="flex flex-1 relative max-w-7xl mx-auto w-full md:pt-32">
                {/* Mobile Sidebar Toggle */}
                <button
                    className="md:hidden fixed bottom-4 right-4 z-50 bg-primary p-3 rounded-full shadow-lg"
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                >
                    {isSidebarOpen ? <X /> : <Menu />}
                </button>

                {/* Sidebar */}
                <div className={`
                    fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                    md:relative md:translate-x-0 transition-transform duration-200 ease-in-out
                    w-64 bg-zinc-900/50 backdrop-blur border-r border-white/10 z-40
                    pt-32 md:pt-0 px-4 flex-shrink-0
                `}>
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">
                                Documentation
                            </h3>
                            <nav className="space-y-1">
                                {links.map((link) => (
                                    <NavLink
                                        key={link.to}
                                        to={link.to}
                                        className={({ isActive }) => `
                                            flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                                            ${isActive
                                                ? 'bg-primary/20 text-primary border border-primary/20'
                                                : 'text-gray-400 hover:text-white hover:bg-white/5'}
                                        `}
                                        onClick={() => setIsSidebarOpen(false)}
                                    >
                                        {link.icon}
                                        {link.label}
                                    </NavLink>
                                ))}
                            </nav>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <main className="flex-1 min-w-0 py-8 px-4 md:px-8 lg:px-12">
                    <div className="prose prose-invert prose-blue max-w-none">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
