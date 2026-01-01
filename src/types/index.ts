// Azure OpenAI Service Types
export interface PredictionRequest {
    partialText: string;
    context?: string;
    userHistory?: string[];
    maxSuggestions?: number;
}

export interface PredictionResponse {
    suggestions: string[];
    confidence: number[];
}

// Azure Speech Service Types
export interface SpeechRequest {
    text: string;
    language: string;
    voiceName: string;
    rate?: number;
    pitch?: number;
}

export interface VoiceOption {
    name: string;
    displayName: string;
    locale: string;
    gender: 'Male' | 'Female' | 'Neutral';
    ageGroup: 'Child' | 'Adult' | 'Senior';
}

// Azure Vision Service Types
export interface GestureDetectionResult {
    gesture: 'swipe-left' | 'swipe-right' | 'point' | 'nod' | 'shake' | 'none';
    confidence: number;
    timestamp?: number;
}

export interface GazePoint {
    x: number;
    y: number;
    confidence: number;
}

// Symbol Board Types
export interface Symbol {
    id: string;
    label: string;
    category: SymbolCategory;
    imageUrl?: string;
    frequency: number;
}

export type SymbolCategory =
    | 'actions'
    | 'objects'
    | 'people'
    | 'emotions'
    | 'places'
    | 'food'
    | 'common';

// Vocabulary Types
export interface Vocabulary {
    userId: string;
    symbols: Symbol[];
    customPhrases: string[];
    frequentlyUsed: string[];
    lastUpdated: Date;
}

// User Session Types
export interface UserSession {
    sessionId: string;
    userId: string;
    startTime: Date;
    wordsPerMinute: number;
    messagesCount: number;
    inputMethod: 'symbol' | 'gesture' | 'gaze' | 'speech';
}

// Settings Types
export interface UserSettings {
    language: string;
    voice: VoiceOption;
    speechRate: number;
    dwellTime: number; // milliseconds for gaze activation
    highContrast: boolean;
    fontSize: 'small' | 'medium' | 'large';
    inputMethod: 'symbol' | 'gesture' | 'gaze' | 'speech' | 'auto';
}
