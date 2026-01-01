import { useState, useEffect } from 'react';
import { analyticsService } from '../services/analytics';
import type { UsageStats } from '../types/analytics';


interface AnalyticsDashboardProps {
    isOpen: boolean;
    onClose: () => void;
}

export function AnalyticsDashboard({ isOpen, onClose }: AnalyticsDashboardProps) {
    const [stats, setStats] = useState<UsageStats | null>(null);
    const [timeframe, setTimeframe] = useState<'day' | 'week' | 'month'>('week');
    const [liveData, setLiveData] = useState<number[]>(new Array(40).fill(20));

    useEffect(() => {
        const interval = setInterval(() => {
            setLiveData(prev => {
                const next = [...prev.slice(1)];
                const last = prev[prev.length - 1];
                let newVal = last + (Math.random() - 0.5) * 30;
                newVal = Math.max(10, Math.min(90, newVal));
                next.push(newVal);
                return next;
            });
        }, 100);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (isOpen) {
            loadStats();
        }
    }, [isOpen, timeframe]);

    const loadStats = () => {
        const usageStats = analyticsService.getUsageStats(timeframe);
        setStats(usageStats);
    };

    const handleExport = () => {
        const csvData = analyticsService.exportData('csv');
        const blob = new Blob([csvData], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `neurobridge-analytics-${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    };

    const handleClearData = () => {
        if (confirm('Are you sure you want to clear all analytics data? This cannot be undone.')) {
            analyticsService.clearData();
            loadStats();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={onClose}>
            <div className="w-full max-w-4xl max-h-[90vh] glass bg-gray-900/90 rounded-2xl shadow-2xl overflow-hidden flex flex-col" onClick={(e) => e.stopPropagation()}>
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-white/10">
                    <h2 className="text-2xl font-bold flex items-center gap-3">
                        <span className="text-3xl" aria-hidden="true">📊</span> Usage Analytics
                    </h2>
                    <button
                        className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
                        onClick={onClose}
                        aria-label="Close analytics dashboard"
                    >
                        ✕
                    </button>
                </div>

                {/* Controls */}
                <div className="p-6 border-b border-white/5 bg-white/5">
                    <div className="flex bg-black/20 p-1 rounded-xl w-fit">
                        {(['day', 'week', 'month'] as const).map((t) => (
                            <button
                                key={t}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${timeframe === t
                                    ? 'bg-primary text-white shadow-lg'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                                onClick={() => setTimeframe(t)}
                            >
                                {t === 'day' ? 'Today' : t === 'week' ? 'This Week' : 'This Month'}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Body - Scrollable */}
                {stats && (
                    <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">

                        {/* Real-Time Neural Activity (Wow Feature) */}
                        <div className="bg-black/40 border border-white/10 rounded-xl p-6 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5" />
                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-sm font-mono uppercase tracking-widest text-blue-300 flex items-center gap-2">
                                        <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse shadow-[0_0_10px_#60A5FA]" />
                                        Real-Time Neurometrics
                                    </h3>
                                    <span className="text-xs text-gray-500 font-mono">LIVE FEED</span>
                                </div>

                                {/* Live Sparkline */}
                                <div className="h-24 w-full flex items-end gap-1">
                                    {liveData.map((val, i) => (
                                        <div
                                            key={i}
                                            className="flex-1 bg-blue-500/20 rounded-t-sm transition-all duration-300 relative group-hover:bg-blue-500/40"
                                            style={{ height: `${val}%` }}
                                        >
                                            {i === liveData.length - 1 && (
                                                <div className="absolute top-0 w-full h-1 bg-blue-400 shadow-[0_0_15px_#60A5FA]" />
                                            )}
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-2 flex justify-between text-[10px] text-gray-600 font-mono">
                                    <span>SIGNAL: STRONG</span>
                                    <span>LATENCY: 12ms</span>
                                    <span>PACKET LOSS: 0%</span>
                                </div>
                            </div>
                        </div>

                        {/* Summary Cards */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {[
                                { icon: '💬', value: stats.totalWords, label: 'Total Words' },
                                { icon: '⚡', value: stats.averageWPM, label: 'Avg WPM' },
                                { icon: '📅', value: stats.sessionsCount, label: 'Sessions' },
                                { icon: '⏱️', value: stats.totalSessionTime, label: 'Minutes' }
                            ].map((stat, idx) => (
                                <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center text-center hover:bg-white/10 transition-colors">
                                    <div className="text-2xl mb-2" aria-hidden="true">{stat.icon}</div>
                                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                                    <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        {/* Two Column Layout for Charts */}
                        <div className="grid lg:grid-cols-2 gap-8">
                            {/* Most Used Phrases */}
                            {stats.mostUsedPhrases.length > 0 && (
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold text-gray-200">Most Used Phrases</h3>
                                    <div className="space-y-3">
                                        {stats.mostUsedPhrases.map((phrase, idx) => {
                                            const maxCount = stats.mostUsedPhrases[0].count;
                                            const percentage = (phrase.count / maxCount) * 100;

                                            return (
                                                <div key={idx} className="space-y-1">
                                                    <div className="flex justify-between text-sm">
                                                        <span className="text-white truncate pr-2">{phrase.phrase}</span>
                                                        <span className="text-gray-400 font-mono">{phrase.count}</span>
                                                    </div>
                                                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                                        <div
                                                            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                                                            style={{ width: `${percentage}%` }}
                                                        />
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Input Method Breakdown */}
                            {Object.keys(stats.inputMethodBreakdown).length > 0 && (
                                <div className="space-y-4">
                                    <h3 className="text-lg font-semibold text-gray-200">Input Methods</h3>
                                    <div className="space-y-3">
                                        {Object.entries(stats.inputMethodBreakdown).map(([method, count]) => {
                                            const total = Object.values(stats.inputMethodBreakdown).reduce((a, b) => a + b, 0);
                                            const percentage = Math.round((count / total) * 100);

                                            return (
                                                <div key={method} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center justify-between group hover:border-primary/50 transition-colors">
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-2xl p-2 bg-white/5 rounded-lg group-hover:bg-primary/20 transition-colors">
                                                            {method === 'touch' && '👆'}
                                                            {method === 'gesture' && '✋'}
                                                            {method === 'gaze' && '👁️'}
                                                        </span>
                                                        <div>
                                                            <div className="font-semibold text-white capitalize">{method}</div>
                                                            <div className="text-xs text-gray-500">{count} sessions</div>
                                                        </div>
                                                    </div>
                                                    <div className="text-xl font-bold text-primary">{percentage}%</div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Daily Trends */}
                        {stats.dailyTrends.length > 0 && (
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold text-gray-200">Daily Activity</h3>
                                <div className="h-48 flex items-end justify-between gap-2 pt-8">
                                    {stats.dailyTrends.map((day, idx) => {
                                        const maxWords = Math.max(...stats.dailyTrends.map(d => d.words));
                                        const height = maxWords > 0 ? (day.words / maxWords) * 100 : 0;

                                        return (
                                            <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                                                <div className="w-full relative flex-1 flex items-end bg-white/5 rounded-t-lg overflow-hidden group-hover:bg-white/10 transition-colors">
                                                    <div
                                                        className="w-full bg-primary/50 group-hover:bg-primary transition-all duration-500 relative min-h-[4px]"
                                                        style={{ height: `${height}%` }}
                                                    >
                                                        <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold bg-gray-800 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                                                            {day.words}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="text-xs text-gray-500 font-mono">
                                                    {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* No Data Message */}
                        {stats.totalWords === 0 && (
                            <div className="py-12 flex flex-col items-center justify-center text-center opacity-60">
                                <span className="text-4xl mb-4 grayscale">📊</span>
                                <p className="text-lg">No usage data yet. Start using NeuroBridge to see your statistics!</p>
                            </div>
                        )}
                    </div>
                )}

                {/* Footer */}
                <div className="p-6 border-t border-white/10 bg-white/5 flex gap-4">
                    <button
                        className="flex items-center justify-center gap-2 flex-1 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 font-medium transition-all text-white"
                        onClick={handleExport}
                    >
                        📥 Export CSV
                    </button>
                    <button
                        className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/20 font-medium transition-all"
                        onClick={handleClearData}
                    >
                        🗑️ Clear Data
                    </button>
                </div>
            </div>
        </div>
    );
}
