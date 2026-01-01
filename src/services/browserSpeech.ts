import type { SpeechRequest } from '../types';

/**
 * Browser Web Speech API service for demo mode
 * Provides text-to-speech without Azure credentials
 */
class BrowserSpeechService {
    private synthesis: SpeechSynthesis | null = null;
    private voices: SpeechSynthesisVoice[] = [];
    private isSupported = false;

    constructor() {
        this.initialize();
    }

    private initialize() {
        if ('speechSynthesis' in window) {
            this.synthesis = window.speechSynthesis;
            this.isSupported = true;

            // Load voices (they load asynchronously)
            this.loadVoices();

            // Some browsers need this event to load voices
            if (speechSynthesis.onvoiceschanged !== undefined) {
                speechSynthesis.onvoiceschanged = () => {
                    this.loadVoices();
                };
            }

            console.log('✓ Browser Speech Service initialized (Demo Mode)');
        } else {
            console.warn('Web Speech API not supported in this browser');
        }
    }

    private loadVoices() {
        if (this.synthesis) {
            this.voices = this.synthesis.getVoices();
        }
    }

    async synthesizeSpeech(request: SpeechRequest): Promise<boolean> {
        if (!this.isSupported || !this.synthesis) {
            console.error('Browser Speech Service not available');
            return false;
        }

        try {
            const { text, language, rate = 1.0 } = request;

            // Cancel any ongoing speech
            this.synthesis.cancel();

            // Create utterance
            const utterance = new SpeechSynthesisUtterance(text);

            // Set language
            utterance.lang = this.mapLanguageCode(language);

            // Set rate (browser expects 0.1-10, we use 0.5-2.0)
            utterance.rate = rate;

            // Find best voice for language
            const voice = this.findVoice(language);
            if (voice) {
                utterance.voice = voice;
            }

            // Return promise that resolves when speech completes
            return new Promise((resolve, reject) => {
                utterance.onend = () => {
                    console.log('Browser speech synthesis completed');
                    resolve(true);
                };

                utterance.onerror = (event) => {
                    console.error('Browser speech synthesis error:', event.error);
                    reject(new Error(event.error));
                };

                this.synthesis!.speak(utterance);
            });
        } catch (error) {
            console.error('Browser speech synthesis error:', error);
            return false;
        }
    }

    private findVoice(locale: string): SpeechSynthesisVoice | null {
        // Refresh voices in case they weren't loaded
        this.loadVoices();

        // Try to find exact match
        let voice = this.voices.find(v => v.lang === locale);

        // Try language code match (e.g., 'en' from 'en-US')
        if (!voice) {
            const langCode = locale.split('-')[0];
            voice = this.voices.find(v => v.lang.startsWith(langCode));
        }

        // Fallback to any voice
        if (!voice && this.voices.length > 0) {
            voice = this.voices[0];
        }

        return voice || null;
    }

    private mapLanguageCode(locale: string): string {
        // Map Azure locale codes to browser locale codes if needed
        const mapping: Record<string, string> = {
            'en-US': 'en-US',
            'es-ES': 'es-ES',
            'hi-IN': 'hi-IN',
            'fr-FR': 'fr-FR',
            'sw-KE': 'sw-KE',
        };

        return mapping[locale] || locale;
    }

    getAvailableVoices(locale?: string): SpeechSynthesisVoice[] {
        this.loadVoices();

        if (locale) {
            const langCode = locale.split('-')[0];
            return this.voices.filter(v =>
                v.lang === locale || v.lang.startsWith(langCode)
            );
        }

        return this.voices;
    }

    isReady(): boolean {
        return this.isSupported;
    }

    // Cleanup method
    dispose() {
        if (this.synthesis) {
            this.synthesis.cancel();
        }
    }
}

export const browserSpeechService = new BrowserSpeechService();
