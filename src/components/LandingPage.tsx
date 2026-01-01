import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Brain, Eye, Mic, Sparkles, Play, LayoutGrid, Cloud, Trophy } from 'lucide-react';

import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Section } from './ui/Section';
import { Badge } from './ui/Badge';
import { Navbar, NavbarLogo } from './Navbar';

export const LandingPage: React.FC = () => {
    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="min-h-screen bg-black text-white selection:bg-primary/30">
            {/* Floating Pill Navbar */}
            <Navbar>
                {/* Logo */}
                <NavbarLogo />

                {/* Centered Links */}
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
                    <a href="/docs" className="hover:text-white transition-colors">Documentation</a>
                    <button onClick={() => scrollToSection('solution')} className="hover:text-white transition-colors">Features</button>
                    <button onClick={() => scrollToSection('how-it-works')} className="hover:text-white transition-colors">How it works</button>
                    <button onClick={() => scrollToSection('impact')} className="hover:text-white transition-colors">Impact</button>
                    <button onClick={() => scrollToSection('impact')} className="hover:text-white transition-colors">Reviews</button>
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

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                {/* Background Blobs */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl -z-10 pointer-events-none">
                    <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] animate-blob" />
                    <div className="absolute top-[10%] right-[20%] w-[400px] h-[400px] bg-secondary/20 rounded-full blur-[100px] animate-blob animation-delay-2000" />
                </div>

                <div className="container mx-auto px-4 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Badge variant="blue"><Sparkles className="w-3 h-3 mr-2" /> Powered by Azure AI</Badge>

                        <h1 className="mt-8 text-5xl md:text-7xl font-bold tracking-tight leading-[1.1]">
                            Breaking Barriers with <br />
                            <span className="text-gradient">NeuroBridge AI</span>
                        </h1>

                        <p className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                            Empowering individuals with speech and motor disabilities through cutting-edge eye-tracking and predictive voice technology.
                        </p>

                        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a href="/demo">
                                <Button size="lg" className="w-full sm:w-auto hover:scale-105 transition-transform">
                                    Try Demo Now <Play className="w-5 h-5 ml-2 fill-current" />
                                </Button>
                            </a>
                            <Button
                                variant="glass"
                                size="lg"
                                onClick={() => scrollToSection('how-it-works')}
                                className="w-full sm:w-auto"
                            >
                                Learn More
                            </Button>
                        </div>

                        <div className="mt-16 pt-8 border-t border-white/5">
                            <p className="text-sm text-gray-500 mb-6 uppercase tracking-wider font-semibold">Native Azure Integration</p>
                            <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-80">
                                <div className="flex items-center gap-2">
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft" className="h-6" />
                                    <span className="font-semibold text-lg">Azure</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Eye className="w-6 h-6 text-blue-400" />
                                    <span className="font-semibold">Computer Vision</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Brain className="w-6 h-6 text-purple-400" />
                                    <span className="font-semibold">OpenAI</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Mic className="w-6 h-6 text-green-400" />
                                    <span className="font-semibold">Cognitive Speech</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Solutions Grid */}
            <Section id="solution">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Built on World-Class AI</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">Leveraging the full power of the Microsoft Azure stack to provide accessibility without compromise.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    <Card glow className="bg-surface/50 border-white/5">
                        <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-6">
                            <Eye className="w-6 h-6 text-blue-400" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Azure Vision</h3>
                        <p className="text-gray-400 leading-relaxed mb-4">
                            Advanced gaze tracking enables hands-free symbol selection with sub-second latency and high precision.
                        </p>
                        <Badge variant="blue">Computer Vision API</Badge>
                    </Card>

                    <Card glow className="bg-surface/50 border-white/5">
                        <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-6">
                            <Brain className="w-6 h-6 text-purple-400" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Azure OpenAI</h3>
                        <p className="text-gray-400 leading-relaxed mb-4">
                            Context-aware predictive text engine that suggests complete phrases, speeding up communication by 3x.
                        </p>
                        <Badge variant="purple">GPT-4o Mini</Badge>
                    </Card>

                    <Card glow className="bg-surface/50 border-white/5">
                        <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center mb-6">
                            <Mic className="w-6 h-6 text-green-400" />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Azure Speech</h3>
                        <p className="text-gray-400 leading-relaxed mb-4">
                            Neural Text-to-Speech synthesis provides natural, human-like voice output with customizable personas.
                        </p>
                        <Badge variant="green">Neural TTS</Badge>
                    </Card>
                </div>
            </Section>

            {/* How it Works / Stats */}
            <Section id="how-it-works">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <Badge variant="purple" className="mb-6">Workflow</Badge>
                        <h2 className="text-3xl md:text-5xl font-bold mb-6">
                            Simple, Intuitive, <br />
                            <span className="text-gradient">Powerful.</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            We've redesigned the AAC experience from the ground up. No complex menus, no expensive hardware. Just you and your communication.
                        </p>

                        <div className="space-y-6">
                            {[
                                { title: 'Select Symbols', desc: 'Use gaze or touch to pick from our smart symbol board.' },
                                { title: 'AI Prediction', desc: 'Our AI suggests your next words instantly.' },
                                { title: 'Speak', desc: 'Broadcast your message with crystal clear audio.' }
                            ].map((step, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5"
                                >
                                    <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold shrink-0">
                                        {i + 1}
                                    </div>
                                    <div>
                                        <h4 className="font-bold mb-1">{step.title}</h4>
                                        <p className="text-gray-500 text-sm">{step.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 blur-[100px] -z-10" />
                        <Card className="glass !p-0 overflow-hidden border-white/10 shadow-2xl shadow-primary/10">
                            <div className="p-4 border-b border-white/5 flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                                <div className="w-3 h-3 rounded-full bg-green-500/50" />
                            </div>
                            <div className="p-8 aspect-video flex-col flex items-center justify-center bg-black/40">
                                {/* Abstract UI representation */}
                                <div className="w-full max-w-sm space-y-4">
                                    <div className="h-20 bg-white/5 rounded-xl animate-pulse" />
                                    <div className="grid grid-cols-4 gap-4">
                                        {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                                            <div key={n} className="aspect-square bg-white/5 rounded-lg border border-white/5" />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </Section>

            {/* Impact Section - Bento Grid Style */}
            <section id="impact" className="py-24 bg-black relative overflow-hidden">
                {/* Background Glows */}
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-900/20 rounded-full blur-[100px] pointer-events-none" />

                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <Badge variant="purple" className="mb-4">Global Impact</Badge>
                        <h2 className="text-4xl md:text-5xl font-bold">Making a Difference</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                        {/* Card 1: Large Top Left - People */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="md:col-span-2 bg-[#0A0A0A] rounded-3xl p-8 relative overflow-hidden group border border-white/5"
                        >
                            <div className="absolute top-0 right-0 p-10 opacity-20 transition-opacity group-hover:opacity-40">
                                <div className="grid grid-cols-3 gap-2">
                                    {[...Array(9)].map((_, i) => (
                                        <div key={i} className={`w - 8 h - 8 rounded - full border - 2 ${i % 2 === 0 ? 'border-purple-500' : 'border-blue-500 rounded-tr-none'} `} />
                                    ))}
                                </div>
                            </div>
                            <div className="relative z-10 flex flex-col justify-between h-full min-h-[220px]">
                                <h3 className="text-gray-400 font-medium">Individuals In Need</h3>
                                <div>
                                    <div className="text-6xl md:text-7xl font-bold text-white mb-2">50M+</div>
                                    <div className="flex items-center gap-2 text-green-400 font-medium bg-green-400/10 w-fit px-3 py-1 rounded-full text-sm">
                                        <ArrowRight className="w-4 h-4 rotate-[-45deg]" />
                                        <span>Globally require AAC</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Card 2: Tall Right - 3x Faster */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="md:row-span-2 bg-[#0A0A0A] rounded-3xl p-8 flex flex-col items-center justify-center text-center relative overflow-hidden border border-white/5 group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="relative z-10">
                                <Sparkles className="w-24 h-24 text-purple-400 mb-6 animate-pulse" />
                                <h3 className="text-gray-400 font-medium mb-2">Communication Speed</h3>
                                <div className="text-5xl md:text-6xl font-bold text-white mb-4">3x</div>
                                <div className="text-purple-400 font-medium">Faster Typing</div>
                                <p className="text-gray-500 text-sm mt-4 leading-relaxed">
                                    Our predictive models reduce keystrokes by over 60%, enabling fluid conversation.
                                </p>
                            </div>
                        </motion.div>

                        {/* Card 3: Bottom Left - Cost */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-[#0A0A0A] rounded-3xl p-8 flex flex-col justify-center border border-white/5"
                        >
                            <div className="flex items-start justify-between mb-8">
                                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                                    <span className="text-2xl text-green-400">$</span>
                                </div>
                                <div className="text-green-400 font-bold bg-green-500/10 px-2 py-1 rounded text-xs">FREE</div>
                            </div>
                            <div>
                                <h3 className="text-gray-400 font-medium mb-1">Cost to User</h3>
                                <div className="text-4xl font-bold text-white">$0.00</div>
                            </div>
                        </motion.div>

                        {/* Card 4: Bottom Middle - Uptime */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="bg-[#0A0A0A] rounded-3xl p-8 flex flex-col justify-center border border-white/5"
                        >
                            <h3 className="text-gray-400 font-medium mb-4">Availability</h3>
                            <div className="text-4xl font-bold text-white mb-2">24/7</div>
                            <div className="text-blue-400 text-sm font-medium flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                                Offline Capable
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FAQ & Features Section - Upstream Style */}
            <section className="py-24 bg-black relative overflow-hidden">
                <div className="container mx-auto px-4 max-w-7xl">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-white">Frequently asked questions</h2>
                        <a href="#" className="hidden md:flex items-center gap-2 text-primary hover:text-white transition-colors group">
                            <span className="font-semibold">View FAQ</span>
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>

                    {/* Main Large Cards */}
                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                        {/* Card 1 */}
                        <div className="bg-[#0A0A0A] rounded-3xl p-10 border border-white/5 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] group-hover:bg-purple-500/20 transition-colors" />
                            <h3 className="text-2xl font-bold mb-6 relative z-10">How does the Eye-Tracking work?</h3>
                            <p className="text-gray-400 mb-8 relative z-10">To start communicating with just your eyes, follow these few steps:</p>

                            <ul className="space-y-4 mb-10 relative z-10">
                                {[
                                    "Calibrate your camera in 30 seconds",
                                    "Focus on symbols to select them",
                                    "Blink or dwell to confirm selection",
                                    "AI predicts your next intended phrase"
                                ].map((step, i) => (
                                    <li key={i} className="flex items-start gap-4 text-gray-300">
                                        <div className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-xs text-white/50 bg-white/5 shrink-0">
                                            {i + 1}
                                        </div>
                                        <span>{step}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* <Button className="rounded-full bg-black-600 hover:bg-black-700 text-white px-8 py-6 relative z-10">
                                Start Calibration Guide
                            </Button> */}
                        </div>

                        {/* Card 2 */}
                        <div className="bg-[#0A0A0A] rounded-3xl p-10 border border-white/5 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] group-hover:bg-blue-500/20 transition-colors" />
                            <h3 className="text-2xl font-bold mb-6 relative z-10">How do I customize my Voice?</h3>
                            <p className="text-gray-400 mb-8 relative z-10">Personalize your AI voice identity in moments:</p>

                            <ul className="space-y-4 mb-10 relative z-10">
                                {[
                                    "Navigate to Settings > Voice Persona",
                                    "Choose from 50+ neural voices",
                                    "Adjust pitch, speed, and emotion",
                                    "Save your unique voice profile locally"
                                ].map((step, i) => (
                                    <li key={i} className="flex items-start gap-4 text-gray-300">
                                        <div className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center text-xs text-white/50 bg-white/5 shrink-0">
                                            {i + 1}
                                        </div>
                                        <span>{step}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* <Button className="rounded-full bg-black-600 hover:bg-black-700 text-white px-8 py-6 relative z-10">
                                Browse Voice Library
                            </Button> */}
                        </div>
                    </div>

                    {/* Small Features Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: Brain, title: "Best in class AI prediction", desc: "Reduces effort by 300%" },
                            { icon: Eye, title: "Works with any webcam", desc: "No expensive hardware needed" },
                            { icon: Mic, title: "Neural Voice Cloning", desc: "Sound like yourself again" },
                            { icon: Sparkles, title: "Offline Capable", desc: "Communication anywhere" }
                        ].map((feature, i) => (
                            <div key={i} className="bg-[#0A0A0A] p-8 rounded-3xl border border-white/5 hover:border-white/10 transition-colors group">
                                <feature.icon className="w-8 h-8 text-white mb-6 group-hover:scale-110 transition-transform duration-300" />
                                <h4 className="font-bold text-lg mb-2">{feature.title}</h4>
                                <p className="text-gray-500 text-sm">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Premium CTA & Footer Wrapper */}
            <div className="relative overflow-hidden bg-black pb-10">
                {/* Large Watermark Text */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none overflow-hidden pointer-events-none z-0">
                    <h1 className="text-[18vw] font-black text-white/[0.03] whitespace-nowrap leading-none tracking-tighter">
                        NEURO BRIDGE
                    </h1>
                </div>

                {/* New Premium CTA Section */}
                <section className="relative z-10 pt-32 pb-24 text-center px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-4xl md:text-6xl font-medium mb-6 tracking-tight text-white leading-tight">
                            Join 50,000+ users <br />
                            breaking down communication barriers.
                        </h2>
                        <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
                            Get premium AI-powered accessibility tools — fast prediction, natural neural voices, and dedicated support for your daily communication.
                        </p>

                        {/* Partner Logos - Clean Row */}
                        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                            <div className="flex items-center gap-2">
                                <LayoutGrid className="w-6 h-6" />
                                <span className="text-lg font-semibold">Microsoft</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Cloud className="w-6 h-6" />
                                <span className="text-lg font-semibold">Azure AI</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Trophy className="w-6 h-6" />
                                <span className="text-lg font-semibold">Imagine Cup</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Brain className="w-6 h-6" />
                                <span className="text-lg font-semibold">OpenAI</span>
                            </div>
                        </div>

                        <div className="mt-16">
                            <a href="/demo">
                                <Button className="px-10 py-4 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-transform hover:scale-105">
                                    Launch App Now
                                </Button>
                            </a>
                        </div>
                    </div>
                </section>

                {/* New Premium Footer */}
                <footer className="relative z-10 pt-20 border-t border-white/5 mx-auto max-w-7xl px-6">
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-y-12 gap-x-8 mb-20 text-sm">
                        {/* Brand Column */}
                        <div className="col-span-2 md:col-span-1 pr-8">
                            <div className="flex items-center gap-2 text-xl font-bold tracking-tight text-white mb-6">
                                <img src="/logo.png" alt="NeuroBridge Logo" className="w-8 h-8 object-contain" />
                                <span>NEUROBRIDGE</span>
                            </div>
                            <p className="text-gray-500 leading-relaxed">
                                Empowering individuals through cutting-edge eye-tracking technology.
                            </p>
                        </div>

                        {/* Links Columns */}
                        <div className="space-y-6">
                            <h4 className="font-bold text-white text-base">Product</h4>
                            <ul className="space-y-4 text-gray-400">
                                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                                <li><a href="/demo" className="hover:text-white transition-colors">Live Demo</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Accessibility</a></li>
                            </ul>
                        </div>

                        <div className="space-y-6">
                            <h4 className="font-bold text-white text-base">Resources</h4>
                            <ul className="space-y-4 text-gray-400">
                                <li><a href="/docs" className="hover:text-white transition-colors">Documentation</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Success Stories</a></li>
                            </ul>
                        </div>

                        <div className="space-y-6">
                            <h4 className="font-bold text-white text-base">Company</h4>
                            <ul className="space-y-4 text-gray-400">
                                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                            </ul>
                        </div>

                        <div className="space-y-6">
                            <h4 className="font-bold text-white text-base">Connect</h4>
                            <ul className="space-y-4 text-gray-400">
                                <li><a href="https://x.com/NeuroBridge_AI" className="hover:text-white transition-colors">Twitter / X</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
                                <li><a href="https://www.linkedin.com/company/neurobridge-ai" className="hover:text-white transition-colors">LinkedIn</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Discord</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 text-xs text-gray-600 gap-4">
                        <div className="flex gap-6">
                            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
                            <span className="text-gray-800">•</span>
                            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
                            <span className="text-gray-800">•</span>
                            <a href="#" className="hover:text-gray-400 transition-colors">Cookie Policy</a>
                        </div>
                        <div>
                            © 2026 NeuroBridge AI. All rights reserved.
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
};

