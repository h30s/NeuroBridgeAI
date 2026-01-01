import type { AnalyticsData, SessionMetrics, UsageStats } from '../types/analytics';

const STORAGE_KEY = 'neurobridge-analytics';
const MAX_DATA_AGE_DAYS = 30;

class AnalyticsService {
    private currentSession: SessionMetrics | null = null;

    constructor() {
        this.cleanupOldData();
    }

    /**
     * Start a new usage session
     */
    startSession(inputMethod: 'touch' | 'gesture' | 'gaze' = 'touch'): string {
        const sessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

        this.currentSession = {
            sessionId,
            startTime: Date.now(),
            wordsSpoken: 0,
            symbolsUsed: 0,
            inputMethod,
            phrasesUsed: [],
        };

        return sessionId;
    }

    /**
     * End the current session
     */
    endSession(): void {
        if (!this.currentSession) return;

        this.currentSession.endTime = Date.now();

        // Save session to storage
        const data = this.getData();
        data.sessions.push(this.currentSession);
        data.lastUpdated = Date.now();
        this.saveData(data);

        this.currentSession = null;
    }

    /**
     * Track symbol selection
     */
    trackSymbolSelection(): void {
        if (!this.currentSession) {
            this.startSession('touch');
        }

        if (this.currentSession) {
            this.currentSession.symbolsUsed++;
        }
    }

    /**
     * Track speech output (phrase spoken)
     */
    trackSpeechOutput(text: string): void {
        if (!this.currentSession || !text.trim()) return;

        const wordCount = text.trim().split(/\s+/).length;
        this.currentSession.wordsSpoken += wordCount;
        this.currentSession.phrasesUsed.push(text);

        // Update phrase frequency
        const data = this.getData();
        data.phraseFrequency[text] = (data.phraseFrequency[text] || 0) + 1;
        this.saveData(data);
    }

    /**
     * Update input method for current session
     */
    updateInputMethod(method: 'touch' | 'gesture' | 'gaze'): void {
        if (this.currentSession) {
            this.currentSession.inputMethod = method;
        }
    }

    /**
     * Calculate words per minute for a session
     */
    calculateWPM(session: SessionMetrics): number {
        if (!session.endTime) return 0;

        const durationMinutes = (session.endTime - session.startTime) / (1000 * 60);
        if (durationMinutes === 0) return 0;

        return Math.round(session.wordsSpoken / durationMinutes);
    }

    /**
     * Get usage statistics for a timeframe
     */
    getUsageStats(timeframe: 'day' | 'week' | 'month' = 'week'): UsageStats {
        const data = this.getData();
        const now = Date.now();
        const timeframes = {
            day: 24 * 60 * 60 * 1000,
            week: 7 * 24 * 60 * 60 * 1000,
            month: 30 * 24 * 60 * 60 * 1000,
        };

        const cutoffTime = now - timeframes[timeframe];
        const recentSessions = data.sessions.filter(s => s.startTime >= cutoffTime);

        // Calculate total words
        const totalWords = recentSessions.reduce((sum, s) => sum + s.wordsSpoken, 0);

        // Calculate average WPM
        const completedSessions = recentSessions.filter(s => s.endTime);
        const totalWPM = completedSessions.reduce((sum, s) => sum + this.calculateWPM(s), 0);
        const averageWPM = completedSessions.length > 0 ? Math.round(totalWPM / completedSessions.length) : 0;

        // Calculate total session time
        const totalSessionTime = completedSessions.reduce((sum, s) => {
            const duration = (s.endTime! - s.startTime) / (1000 * 60);
            return sum + duration;
        }, 0);

        // Get most used phrases
        const mostUsedPhrases = Object.entries(data.phraseFrequency)
            .map(([phrase, count]) => ({ phrase, count }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 5);

        // Input method breakdown
        const inputMethodBreakdown: Record<string, number> = {};
        recentSessions.forEach(s => {
            inputMethodBreakdown[s.inputMethod] = (inputMethodBreakdown[s.inputMethod] || 0) + 1;
        });

        // Daily trends (last 7 days)
        const dailyTrends = this.calculateDailyTrends(recentSessions, 7);

        return {
            totalWords,
            averageWPM,
            sessionsCount: recentSessions.length,
            totalSessionTime: Math.round(totalSessionTime),
            mostUsedPhrases,
            inputMethodBreakdown,
            dailyTrends,
        };
    }

    /**
     * Calculate daily trends
     */
    private calculateDailyTrends(sessions: SessionMetrics[], days: number) {
        const trends = [];
        const now = new Date();

        for (let i = days - 1; i >= 0; i--) {
            const date = new Date(now);
            date.setDate(date.getDate() - i);
            date.setHours(0, 0, 0, 0);

            const nextDate = new Date(date);
            nextDate.setDate(nextDate.getDate() + 1);

            const daySessions = sessions.filter(s => {
                const sessionDate = new Date(s.startTime);
                return sessionDate >= date && sessionDate < nextDate;
            });

            const totalWords = daySessions.reduce((sum, s) => sum + s.wordsSpoken, 0);

            trends.push({
                date: date.toISOString().split('T')[0],
                words: totalWords,
                sessions: daySessions.length,
            });
        }

        return trends;
    }

    /**
     * Export analytics data
     */
    exportData(format: 'json' | 'csv' = 'json'): string {
        const stats = this.getUsageStats('month');

        if (format === 'json') {
            return JSON.stringify(stats, null, 2);
        }

        // CSV format
        const csv = [
            'Metric,Value',
            `Total Words,${stats.totalWords}`,
            `Average WPM,${stats.averageWPM}`,
            `Sessions Count,${stats.sessionsCount}`,
            `Total Time (min),${stats.totalSessionTime}`,
            '',
            'Most Used Phrases,Count',
            ...stats.mostUsedPhrases.map(p => `"${p.phrase}",${p.count}`),
            '',
            'Input Method,Count',
            ...Object.entries(stats.inputMethodBreakdown).map(([method, count]) => `${method},${count}`),
        ].join('\n');

        return csv;
    }

    /**
     * Get current session
     */
    getCurrentSession(): SessionMetrics | null {
        return this.currentSession;
    }

    /**
     * Clear all analytics data
     */
    clearData(): void {
        localStorage.removeItem(STORAGE_KEY);
        this.currentSession = null;
    }

    /**
     * Get analytics data from localStorage
     */
    private getData(): AnalyticsData {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) {
            return {
                sessions: [],
                phraseFrequency: {},
                lastUpdated: Date.now(),
            };
        }

        try {
            return JSON.parse(stored);
        } catch {
            return {
                sessions: [],
                phraseFrequency: {},
                lastUpdated: Date.now(),
            };
        }
    }

    /**
     * Save analytics data to localStorage
     */
    private saveData(data: AnalyticsData): void {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    /**
     * Clean up data older than MAX_DATA_AGE_DAYS
     */
    private cleanupOldData(): void {
        const data = this.getData();
        const cutoffTime = Date.now() - (MAX_DATA_AGE_DAYS * 24 * 60 * 60 * 1000);

        data.sessions = data.sessions.filter(s => s.startTime >= cutoffTime);

        this.saveData(data);
    }
}

export const analyticsService = new AnalyticsService();
