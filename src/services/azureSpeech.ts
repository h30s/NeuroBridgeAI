import * as sdk from 'microsoft-cognitiveservices-speech-sdk';
import { AZURE_CONFIG, VOICE_OPTIONS } from '../config/constants';
import type { SpeechRequest, VoiceOption } from '../types';

class AzureSpeechService {
    private synthesizer: sdk.SpeechSynthesizer | null = null;
    private speechConfig: sdk.SpeechConfig | null = null;
    private isConfigured = false;

    constructor() {
        this.initialize();
    }

    private initialize() {
        const { key, region } = AZURE_CONFIG.speech;

        if (!key || !region) {
            console.warn('Azure Speech credentials not configured. Text-to-speech will not work.');
            return;
        }

        try {
            this.speechConfig = sdk.SpeechConfig.fromSubscription(key, region);
            this.isConfigured = true;
            console.log('✓ Azure Speech Service initialized');
        } catch (error) {
            console.error('Failed to initialize Azure Speech:', error);
        }
    }

    async synthesizeSpeech(request: SpeechRequest): Promise<boolean> {
        if (!this.isConfigured || !this.speechConfig) {
            console.error('Azure Speech Service not configured');
            return false;
        }

        try {
            const { text, voiceName, rate = 1.0, pitch = 1.0 } = request;

            // Create SSML for better prosody control
            const ssml = `
        <speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${request.language}">
          <voice name="${voiceName}">
            <prosody rate="${rate}" pitch="${pitch > 1 ? '+' : ''}${((pitch - 1) * 100).toFixed(0)}%">
              ${this.escapeXml(text)}
            </prosody>
          </voice>
        </speak>
      `.trim();

            // Configure audio output to default speaker
            const audioConfig = sdk.AudioConfig.fromDefaultSpeakerOutput();

            // Create synthesizer
            const synthesizer = new sdk.SpeechSynthesizer(this.speechConfig, audioConfig);

            return new Promise((resolve, reject) => {
                synthesizer.speakSsmlAsync(
                    ssml,
                    (result) => {
                        if (result.reason === sdk.ResultReason.SynthesizingAudioCompleted) {
                            console.log('Speech synthesis succeeded');
                            synthesizer.close();
                            resolve(true);
                        } else {
                            console.error('Speech synthesis failed:', result.errorDetails);
                            synthesizer.close();
                            reject(new Error(result.errorDetails));
                        }
                    },
                    (error) => {
                        console.error('Speech synthesis error:', error);
                        synthesizer.close();
                        reject(error);
                    }
                );
            });
        } catch (error) {
            console.error('Azure Speech synthesis error:', error);
            return false;
        }
    }

    async getAvailableVoices(locale?: string): Promise<VoiceOption[]> {
        if (locale) {
            return VOICE_OPTIONS.filter(v => v.locale === locale);
        }
        return VOICE_OPTIONS;
    }

    getDefaultVoice(locale: string): VoiceOption {
        const voices = VOICE_OPTIONS.filter(v => v.locale === locale);
        return voices[0] || VOICE_OPTIONS[0];
    }

    private escapeXml(text: string): string {
        return text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&apos;');
    }

    isReady(): boolean {
        return this.isConfigured;
    }

    // Cleanup method
    dispose() {
        if (this.synthesizer) {
            this.synthesizer.close();
            this.synthesizer = null;
        }
    }
}

export const azureSpeechService = new AzureSpeechService();
