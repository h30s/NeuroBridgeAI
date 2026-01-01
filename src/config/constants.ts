import type { VoiceOption, Symbol } from '../types';

// App Metadata
export const APP_NAME = 'NeuroBridge AI';
export const APP_VERSION = '1.0.0-mvp';
export const APP_DESCRIPTION = 'Azure-powered assistive communication platform';

// Azure Configuration (loaded from environment variables)
export const AZURE_CONFIG = {
    openai: {
        endpoint: import.meta.env.VITE_AZURE_OPENAI_ENDPOINT || '',
        key: import.meta.env.VITE_AZURE_OPENAI_KEY || '',
        deployment: import.meta.env.VITE_AZURE_OPENAI_DEPLOYMENT || 'gpt-4',
    },
    speech: {
        key: import.meta.env.VITE_AZURE_SPEECH_KEY || '',
        region: import.meta.env.VITE_AZURE_SPEECH_REGION || 'eastus',
    },
    vision: {
        endpoint: import.meta.env.VITE_AZURE_VISION_ENDPOINT || '',
        key: import.meta.env.VITE_AZURE_VISION_KEY || '',
    },
};

// Supported Languages
export const SUPPORTED_LANGUAGES = [
    { code: 'en-US', name: 'English (US)', flag: '🇺🇸' },
    { code: 'es-ES', name: 'Spanish (Spain)', flag: '🇪🇸' },
    { code: 'hi-IN', name: 'Hindi (India)', flag: '🇮🇳' },
    { code: 'fr-FR', name: 'French (France)', flag: '🇫🇷' },
    { code: 'sw-KE', name: 'Swahili (Kenya)', flag: '🇰🇪' },
];

// Voice Options (subset of Azure Neural Voices)
export const VOICE_OPTIONS: VoiceOption[] = [
    // English
    { name: 'en-US-JennyNeural', displayName: 'Jenny (Adult Female)', locale: 'en-US', gender: 'Female', ageGroup: 'Adult' },
    { name: 'en-US-GuyNeural', displayName: 'Guy (Adult Male)', locale: 'en-US', gender: 'Male', ageGroup: 'Adult' },
    { name: 'en-US-AriaNeural', displayName: 'Aria (Young Female)', locale: 'en-US', gender: 'Female', ageGroup: 'Adult' },

    // Spanish
    { name: 'es-ES-ElviraNeural', displayName: 'Elvira (Adult Female)', locale: 'es-ES', gender: 'Female', ageGroup: 'Adult' },
    { name: 'es-ES-AlvaroNeural', displayName: 'Alvaro (Adult Male)', locale: 'es-ES', gender: 'Male', ageGroup: 'Adult' },

    // Hindi
    { name: 'hi-IN-SwaraNeural', displayName: 'Swara (Adult Female)', locale: 'hi-IN', gender: 'Female', ageGroup: 'Adult' },
    { name: 'hi-IN-MadhurNeural', displayName: 'Madhur (Adult Male)', locale: 'hi-IN', gender: 'Male', ageGroup: 'Adult' },

    // French
    { name: 'fr-FR-DeniseNeural', displayName: 'Denise (Adult Female)', locale: 'fr-FR', gender: 'Female', ageGroup: 'Adult' },
    { name: 'fr-FR-HenriNeural', displayName: 'Henri (Adult Male)', locale: 'fr-FR', gender: 'Male', ageGroup: 'Adult' },

    // Swahili
    { name: 'sw-KE-ZuriNeural', displayName: 'Zuri (Adult Female)', locale: 'sw-KE', gender: 'Female', ageGroup: 'Adult' },
    { name: 'sw-KE-RafikiNeural', displayName: 'Rafiki (Adult Male)', locale: 'sw-KE', gender: 'Male', ageGroup: 'Adult' },
];

// Default Symbol Set
export const DEFAULT_SYMBOLS: Symbol[] = [
    // Common Actions
    { id: 'want', label: 'I want', category: 'common', frequency: 0 },
    { id: 'need', label: 'I need', category: 'common', frequency: 0 },
    { id: 'help', label: 'Help', category: 'common', frequency: 0 },
    { id: 'yes', label: 'Yes', category: 'common', frequency: 0 },
    { id: 'no', label: 'No', category: 'common', frequency: 0 },
    { id: 'please', label: 'Please', category: 'common', frequency: 0 },
    { id: 'thank-you', label: 'Thank you', category: 'common', frequency: 0 },

    // Actions
    { id: 'go', label: 'Go', category: 'actions', frequency: 0 },
    { id: 'stop', label: 'Stop', category: 'actions', frequency: 0 },
    { id: 'eat', label: 'Eat', category: 'actions', frequency: 0 },
    { id: 'drink', label: 'Drink', category: 'actions', frequency: 0 },
    { id: 'play', label: 'Play', category: 'actions', frequency: 0 },
    { id: 'sleep', label: 'Sleep', category: 'actions', frequency: 0 },

    // People
    { id: 'mom', label: 'Mom', category: 'people', frequency: 0 },
    { id: 'dad', label: 'Dad', category: 'people', frequency: 0 },
    { id: 'friend', label: 'Friend', category: 'people', frequency: 0 },
    { id: 'teacher', label: 'Teacher', category: 'people', frequency: 0 },

    // Emotions
    { id: 'happy', label: 'Happy', category: 'emotions', frequency: 0 },
    { id: 'sad', label: 'Sad', category: 'emotions', frequency: 0 },
    { id: 'angry', label: 'Angry', category: 'emotions', frequency: 0 },
    { id: 'scared', label: 'Scared', category: 'emotions', frequency: 0 },

    // Places
    { id: 'home', label: 'Home', category: 'places', frequency: 0 },
    { id: 'school', label: 'School', category: 'places', frequency: 0 },
    { id: 'hospital', label: 'Hospital', category: 'places', frequency: 0 },

    // Food
    { id: 'water', label: 'Water', category: 'food', frequency: 0 },
    { id: 'food', label: 'Food', category: 'food', frequency: 0 },
];

// UI Settings
export const UI_SETTINGS = {
    minTouchTargetSize: 44, // pixels (WCAG AAA)
    dwellTimeMin: 500, // milliseconds
    dwellTimeMax: 3000, // milliseconds
    dwellTimeDefault: 1500, // milliseconds
    maxPredictions: 5,
    gestureConfidenceThreshold: 0.7,
    gazeConfidenceThreshold: 0.6,
};

// Gesture Mappings
export const GESTURE_ACTIONS = {
    'swipe-left': 'previous',
    'swipe-right': 'next',
    'point': 'select',
    'nod': 'confirm',
    'shake': 'cancel',
} as const;
