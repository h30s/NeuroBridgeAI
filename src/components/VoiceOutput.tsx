import React, { useState, useEffect } from 'react';
import { azureSpeechService } from '../services/azureSpeech';
import { browserSpeechService } from '../services/browserSpeech';
import { translateText } from '../services/translation';
import { SUPPORTED_LANGUAGES, VOICE_OPTIONS } from '../config/constants';
import type { VoiceOption } from '../types';


interface VoiceOutputProps {
    currentText: string;
    onClear: () => void;
    demoMode?: boolean;
    onSpeak?: () => void;
}

export const VoiceOutput: React.FC<VoiceOutputProps> = ({ currentText, onClear, demoMode = false, onSpeak }) => {
    // Translation state
    const [translationEnabled, setTranslationEnabled] = useState(false);
    const [inputLanguage, setInputLanguage] = useState('en-US');
    const [outputLanguage, setOutputLanguage] = useState('en-US');
    const [translatedText, setTranslatedText] = useState('');
    const [isTranslating, setIsTranslating] = useState(false);

    // Voice state (uses output language when translation is enabled)
    const [selectedLanguage, setSelectedLanguage] = useState('en-US');
    const [selectedVoice, setSelectedVoice] = useState<VoiceOption>(
        azureSpeechService.getDefaultVoice('en-US')
    );
    const [speechRate, setSpeechRate] = useState(1.0);
    const [isSpeaking, setIsSpeaking] = useState(false);

    const availableVoices = VOICE_OPTIONS.filter(v => v.locale === selectedLanguage);

    const handleLanguageChange = (lang: string) => {
        setSelectedLanguage(lang);
        const defaultVoice = azureSpeechService.getDefaultVoice(lang);
        setSelectedVoice(defaultVoice);
    };

    // Auto-translate when text changes and translation is enabled
    useEffect(() => {
        if (translationEnabled && currentText.trim() && inputLanguage !== outputLanguage) {
            const performTranslation = async () => {
                setIsTranslating(true);
                try {
                    const result = await translateText({
                        text: currentText,
                        fromLanguage: inputLanguage,
                        toLanguage: outputLanguage,
                        demoMode,
                    });
                    setTranslatedText(result.translatedText);
                } catch (error) {
                    console.error('Translation failed:', error);
                    setTranslatedText(currentText); // Fallback to original
                } finally {
                    setIsTranslating(false);
                }
            };
            performTranslation();
        } else if (translationEnabled && inputLanguage === outputLanguage) {
            setTranslatedText(currentText);
        } else {
            setTranslatedText('');
        }
    }, [currentText, translationEnabled, inputLanguage, outputLanguage, demoMode]);

    const handleTranslationToggle = () => {
        setTranslationEnabled(!translationEnabled);
        if (translationEnabled) {
            // Reset when disabling
            setTranslatedText('');
        }
    };

    const handleSpeak = async () => {
        if (!currentText.trim()) {
            return;
        }

        // Use translated text if translation is enabled, otherwise original
        const textToSpeak = translationEnabled && translatedText ? translatedText : currentText;
        const languageToUse = translationEnabled ? outputLanguage : selectedLanguage;

        setIsSpeaking(true);
        try {
            // Use browser speech in demo mode, Azure speech otherwise
            const speechService = demoMode ? browserSpeechService : azureSpeechService;

            await speechService.synthesizeSpeech({
                text: textToSpeak,
                language: languageToUse,
                voiceName: selectedVoice.name,
                rate: speechRate,
            });
        } catch (error) {
            console.error('Speech synthesis failed:', error);
            const errorMsg = demoMode
                ? 'Failed to speak. Your browser may not support speech synthesis.'
                : 'Failed to speak. Please check Azure Speech configuration.';
            alert(errorMsg);
        } finally {
            setIsSpeaking(false);
            if (onSpeak) onSpeak(); // Trigger analytics tracking
        }
    };

    return (
        <div className="flex flex-col gap-6" role="region" aria-label="Voice output controls">
            {/* Translation Mode Toggle */}
            <div className="flex justify-end">
                <button
                    onClick={handleTranslationToggle}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${translationEnabled
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                        : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'
                        }`}
                    aria-pressed={translationEnabled}
                    aria-label={translationEnabled ? 'Disable translation mode' : 'Enable translation mode'}
                >
                    <span aria-hidden="true">🌐</span>
                    {translationEnabled ? 'Translation Mode ON' : 'Translation Mode OFF'}
                </button>
            </div>

            {/* Current Text Display */}
            {translationEnabled ? (
                <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-stretch">
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400">Original ({SUPPORTED_LANGUAGES.find(l => l.code === inputLanguage)?.name})</label>
                        <div className="glass bg-white/5 rounded-xl p-4 min-h-[100px] text-lg leading-relaxed border border-white/10">
                            {currentText || <span className="text-gray-600 italic">Start selecting symbols...</span>}
                        </div>
                    </div>
                    <div className="flex items-center justify-center text-gray-500" aria-hidden="true">→</div>
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-semibold uppercase tracking-wider text-blue-400">Translated ({SUPPORTED_LANGUAGES.find(l => l.code === outputLanguage)?.name})</label>
                        <div className="glass-panel bg-blue-500/10 rounded-xl p-4 min-h-[100px] text-lg leading-relaxed border border-blue-500/20 text-blue-100 shadow-[inset_0_2px_10px_rgba(0,0,0,0.2)]">
                            {isTranslating ? (
                                <span className="animate-pulse flex items-center gap-2">
                                    <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
                                    Translating...
                                </span>
                            ) : translatedText || currentText || <span className="text-blue-300/50 italic">Translation will appear here...</span>}
                        </div>
                    </div>
                </div>
            ) : (
                <div
                    className="glass-panel bg-white/5 rounded-xl p-6 min-h-[120px] text-2xl leading-relaxed border border-white/10 shadow-[inset_0_2px_20px_rgba(0,0,0,0.2)] backdrop-blur-md flex items-center"
                    role="textbox"
                    aria-readonly="true"
                    aria-label="Current message"
                >
                    {currentText || <span className="text-gray-500 italic font-light">Select symbols to speak...</span>}
                </div>
            )}

            {/* Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Language Selectors - Different for translation mode */}
                {translationEnabled ? (
                    <>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="input-language-select" className="text-xs text-gray-400 font-medium">
                                Input Language
                            </label>
                            <select
                                id="input-language-select"
                                value={inputLanguage}
                                onChange={(e) => {
                                    setInputLanguage(e.target.value);
                                    handleLanguageChange(e.target.value);
                                }}
                                className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-primary outline-none"
                            >
                                {SUPPORTED_LANGUAGES.map((lang) => (
                                    <option key={lang.code} value={lang.code} className="bg-gray-900">
                                        {lang.flag} {lang.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="output-language-select" className="text-xs text-gray-400 font-medium">
                                Output Language
                            </label>
                            <select
                                id="output-language-select"
                                value={outputLanguage}
                                onChange={(e) => {
                                    setOutputLanguage(e.target.value);
                                    handleLanguageChange(e.target.value);
                                }}
                                className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-primary outline-none"
                            >
                                {SUPPORTED_LANGUAGES.map((lang) => (
                                    <option key={lang.code} value={lang.code} className="bg-gray-900">
                                        {lang.flag} {lang.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col gap-2">
                        <label htmlFor="language-select" className="text-xs text-gray-400 font-medium">
                            Language
                        </label>
                        <select
                            id="language-select"
                            value={selectedLanguage}
                            onChange={(e) => handleLanguageChange(e.target.value)}
                            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-primary outline-none"
                        >
                            {SUPPORTED_LANGUAGES.map((lang) => (
                                <option key={lang.code} value={lang.code} className="bg-gray-900">
                                    {lang.flag} {lang.name}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                {/* Voice Selector */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="voice-select" className="text-xs text-gray-400 font-medium">
                        Voice
                    </label>
                    <select
                        id="voice-select"
                        value={selectedVoice.name}
                        onChange={(e) => {
                            const voice = availableVoices.find(v => v.name === e.target.value);
                            if (voice) setSelectedVoice(voice);
                        }}
                        className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:ring-2 focus:ring-primary outline-none"
                    >
                        {availableVoices.map((voice) => (
                            <option key={voice.name} value={voice.name} className="bg-gray-900">
                                {voice.displayName}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Speech Rate */}
                <div className="flex flex-col gap-2">
                    <label htmlFor="speech-rate" className="text-xs text-gray-400 font-medium">
                        Speed: {speechRate.toFixed(1)}x
                    </label>
                    <input
                        id="speech-rate"
                        type="range"
                        min="0.5"
                        max="2.0"
                        step="0.1"
                        value={speechRate}
                        onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                        className="w-full accent-primary h-2 bg-white/10 rounded-full appearance-none cursor-pointer"
                        aria-valuemin={0.5}
                        aria-valuemax={2.0}
                        aria-valuenow={speechRate}
                    />
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4 border-t border-white/5">
                <button
                    onClick={handleSpeak}
                    disabled={!currentText.trim() || isSpeaking}
                    className="flex-1 btn bg-gradient-to-r from-primary to-primary-hover hover:from-primary-hover hover:to-primary text-white rounded-xl py-4 font-bold text-lg shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 transform active:scale-[0.98]"
                    aria-label="Speak message"
                >
                    {isSpeaking ? (
                        <>
                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true"></span>
                            Speaking...
                        </>
                    ) : (
                        <>
                            <span aria-hidden="true" className="filter drop-shadow-md">🔊</span>
                            Speak
                        </>
                    )}
                </button>

                <button
                    onClick={onClear}
                    disabled={!currentText.trim()}
                    className="flex-none px-6 btn bg-white/5 hover:bg-white/10 text-white rounded-xl font-medium border border-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                    aria-label="Clear message"
                >
                    <span aria-hidden="true">🗑️</span>
                    Clear
                </button>
            </div>

            {/* Service Status */}
            {!demoMode && !azureSpeechService.isReady() && (
                <div className="bg-yellow-500/10 text-yellow-200 px-4 py-3 rounded-xl border border-yellow-500/20 text-sm flex items-center gap-2" role="alert">
                    ⚠️ Azure Speech Service not configured. Enable Demo Mode to use browser speech.
                </div>
            )}
            {demoMode && (
                <div className="bg-blue-500/10 text-blue-200 px-4 py-3 rounded-xl border border-blue-500/20 text-sm flex items-center gap-2" role="alert">
                    🎭 Demo Mode Active - Using browser-based speech synthesis
                </div>
            )}
        </div>
    );
};

