import React, { useState, useRef } from 'react';
import * as sdk from 'microsoft-cognitiveservices-speech-sdk';
import { AZURE_CONFIG, SUPPORTED_LANGUAGES } from '../config/constants';


interface SpeechInputProps {
    onTextRecognized: (text: string) => void;
    demoMode?: boolean;
}

export const SpeechInput: React.FC<SpeechInputProps> = ({ onTextRecognized, demoMode = false }) => {
    const [isListening, setIsListening] = useState(false);
    const [recognizedText, setRecognizedText] = useState('');
    const [selectedLanguage, setSelectedLanguage] = useState('en-US');
    const recognizerRef = useRef<sdk.SpeechRecognizer | null>(null);

    const startListening = async () => {
        if (demoMode) {
            // Use browser Web Speech API for demo mode
            startBrowserSpeechRecognition();
            return;
        }

        // Use Azure Speech SDK
        const { key, region } = AZURE_CONFIG.speech;

        if (!key || !region) {
            alert('Azure Speech Service not configured. Enable Demo Mode to use browser speech recognition.');
            return;
        }

        try {
            const speechConfig = sdk.SpeechConfig.fromSubscription(key, region);
            speechConfig.speechRecognitionLanguage = selectedLanguage;

            const audioConfig = sdk.AudioConfig.fromDefaultMicrophoneInput();
            const recognizer = new sdk.SpeechRecognizer(speechConfig, audioConfig);

            recognizerRef.current = recognizer;
            setIsListening(true);
            setRecognizedText('');

            // Real-time recognition results
            recognizer.recognizing = (_s, e) => {
                if (e.result.reason === sdk.ResultReason.RecognizingSpeech) {
                    setRecognizedText(e.result.text);
                }
            };

            // Final recognition result
            recognizer.recognized = (_s, e) => {
                if (e.result.reason === sdk.ResultReason.RecognizedSpeech) {
                    const finalText = e.result.text;
                    setRecognizedText(finalText);
                    onTextRecognized(finalText);
                    stopListening();
                } else if (e.result.reason === sdk.ResultReason.NoMatch) {
                    console.log('No speech recognized');
                }
            };

            // Error handling
            recognizer.canceled = (_s, e) => {
                console.error(`Recognition canceled: ${e.errorDetails}`);
                stopListening();
            };

            // Start continuous recognition
            recognizer.startContinuousRecognitionAsync(
                () => {
                    console.log('Speech recognition started');
                },
                (error) => {
                    console.error('Failed to start recognition:', error);
                    setIsListening(false);
                }
            );
        } catch (error) {
            console.error('Azure Speech recognition error:', error);
            setIsListening(false);
        }
    };

    const stopListening = () => {
        if (recognizerRef.current) {
            recognizerRef.current.stopContinuousRecognitionAsync(
                () => {
                    console.log('Speech recognition stopped');
                    recognizerRef.current?.close();
                    recognizerRef.current = null;
                    setIsListening(false);
                },
                (error) => {
                    console.error('Failed to stop recognition:', error);
                    setIsListening(false);
                }
            );
        } else {
            setIsListening(false);
        }
    };

    // Browser Web Speech API fallback for demo mode
    const startBrowserSpeechRecognition = () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert('Speech recognition not supported in this browser. Please use Chrome or Edge.');
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = selectedLanguage;
        recognition.continuous = false;
        recognition.interimResults = true;

        setIsListening(true);
        setRecognizedText('');

        recognition.onresult = (event: any) => {
            const transcript = event.results[event.results.length - 1][0].transcript;
            setRecognizedText(transcript);

            if (event.results[event.results.length - 1].isFinal) {
                onTextRecognized(transcript);
                setIsListening(false);
            }
        };

        recognition.onerror = (event: any) => {
            console.error('Speech recognition error:', event.error);
            setIsListening(false);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.start();
    };

    const handleToggle = () => {
        if (isListening) {
            stopListening();
        } else {
            startListening();
        }
    };

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gray-400">
                    <span aria-hidden="true">🎤</span>
                    <h3>Voice Input</h3>
                </div>
                <select
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                    className="bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-xs text-white focus:ring-1 focus:ring-primary outline-none"
                    disabled={isListening}
                    aria-label="Speech recognition language"
                >
                    {SUPPORTED_LANGUAGES.map((lang) => (
                        <option key={lang.code} value={lang.code} className="bg-gray-900">
                            {lang.flag} {lang.name}
                        </option>
                    ))}
                </select>
            </div>

            <button
                onClick={handleToggle}
                className={`w-full py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-3 border shadow-lg group relative overflow-hidden ${isListening
                    ? 'bg-red-500/10 text-red-200 border-red-500/30'
                    : 'glass hover:bg-white/10 text-white border-white/5 hover:border-white/20 hover:shadow-purple-500/20'
                    }`}
                aria-label={isListening ? 'Stop listening' : 'Start listening'}
            >
                {isListening ? (
                    <>
                        <div className="absolute inset-0 bg-red-500/5 animate-pulse" />

                        {/* Audio Waveform Visualization */}
                        <div className="flex items-end gap-1 h-4 mb-0.5">
                            <div className="w-1 bg-red-400 rounded-full animate-[music-bar_0.5s_ease-in-out_infinite]" style={{ animationDelay: '0ms' }} />
                            <div className="w-1 bg-red-400 rounded-full animate-[music-bar_0.4s_ease-in-out_infinite]" style={{ animationDelay: '100ms', height: '60%' }} />
                            <div className="w-1 bg-red-400 rounded-full animate-[music-bar_0.6s_ease-in-out_infinite]" style={{ animationDelay: '200ms', height: '80%' }} />
                            <div className="w-1 bg-red-400 rounded-full animate-[music-bar_0.45s_ease-in-out_infinite]" style={{ animationDelay: '300ms', height: '50%' }} />
                            <div className="w-1 bg-red-400 rounded-full animate-[music-bar_0.55s_ease-in-out_infinite]" style={{ animationDelay: '150ms' }} />
                        </div>

                        <span className="font-mono tracking-widest text-xs uppercase text-red-300 relative z-10">Listening...</span>
                    </>
                ) : (
                    <>
                        <span className="text-xl group-hover:scale-110 transition-transform" aria-hidden="true">🎤</span>
                        <span className="btn-text font-semibold">Start Speaking</span>
                    </>
                )}
            </button>

            {recognizedText && (
                <div className="bg-white/5 rounded-xl p-4 text-sm border border-white/10 relative overflow-hidden group hover:border-white/20 transition-colors">
                    <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-500 to-blue-500" />
                    <label className="text-[10px] text-gray-500 font-mono uppercase tracking-widest block mb-1.5">
                        Transcript Output
                    </label>
                    <div className="text-white font-medium pl-2">{recognizedText}</div>
                </div>
            )}

            {demoMode && (
                <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-500/80">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                    <span>Browser Speech API (Client-Side)</span>
                </div>
            )}
        </div>
    );
};

