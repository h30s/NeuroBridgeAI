export interface UsageStats {
    totalWords: number;
    averageWPM: number;
    sessionsCount: number;
    totalSessionTime: number; // in minutes
    mostUsedPhrases: { phrase: string; count: number }[];
    inputMethodBreakdown: Record<string, number>;
    dailyTrends: { date: string; words: number; sessions: number }[];
}

export interface SessionMetrics {
    sessionId: string;
    startTime: number; // timestamp
    endTime?: number; // timestamp
    wordsSpoken: number;
    symbolsUsed: number;
    inputMethod: 'touch' | 'gesture' | 'gaze';
    phrasesUsed: string[];
}

export interface AnalyticsData {
    sessions: SessionMetrics[];
    phraseFrequency: Record<string, number>;
    lastUpdated: number; // timestamp
}
