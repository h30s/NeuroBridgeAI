import { azureOpenAIService } from './azureOpenAI';

export interface TranslationRequest {
    text: string;
    fromLanguage: string;
    toLanguage: string;
    demoMode?: boolean;
}

export interface TranslationResult {
    originalText: string;
    translatedText: string;
    fromLanguage: string;
    toLanguage: string;
}

/**
 * Translate text using Azure OpenAI (GPT-4)
 * Falls back to simple labeling in demo mode
 */
export async function translateText(
    request: TranslationRequest
): Promise<TranslationResult> {
    const { text, fromLanguage, toLanguage, demoMode = false } = request;

    // No translation needed if same language
    if (fromLanguage === toLanguage) {
        return {
            originalText: text,
            translatedText: text,
            fromLanguage,
            toLanguage,
        };
    }

    // Try Azure OpenAI for translation
    if (!demoMode && azureOpenAIService.isReady()) {
        try {
            const translatedText = await translateWithAzureOpenAI(
                text,
                fromLanguage,
                toLanguage
            );
            return {
                originalText: text,
                translatedText,
                fromLanguage,
                toLanguage,
            };
        } catch (error) {
            console.error('Azure OpenAI translation failed:', error);
            // Fall through to demo mode
        }
    }

    // Fallback for demo mode or if Azure fails
    return {
        originalText: text,
        translatedText: getFallbackTranslation(text, fromLanguage, toLanguage),
        fromLanguage,
        toLanguage,
    };
}

/**
 * Use Azure OpenAI GPT-4 for translation
 */
async function translateWithAzureOpenAI(
    text: string,
    fromLang: string,
    toLang: string
): Promise<string> {
    const languageNames: Record<string, string> = {
        'en-US': 'English',
        'es-ES': 'Spanish',
        'hi-IN': 'Hindi',
        'fr-FR': 'French',
        'sw-KE': 'Swahili',
    };

    const fromLanguageName = languageNames[fromLang] || fromLang;
    const toLanguageName = languageNames[toLang] || toLang;

    // Use GPT-4 for translation via prediction service
    const response = await azureOpenAIService.getPredictions({
        partialText: '',
        context: `You are a professional translator. Translate the following ${fromLanguageName} text to ${toLanguageName}. 
Only return the translated text without any explanations, quotation marks, or additional commentary.

Text to translate: "${text}"

Translation:`,
        maxSuggestions: 1,
    });

    if (response.suggestions && response.suggestions.length > 0) {
        // Clean up the response (remove quotes if GPT added them)
        let translated = response.suggestions[0].trim();
        translated = translated.replace(/^["']|["']$/g, '');
        return translated;
    }

    throw new Error('No translation received from Azure OpenAI');
}

/**
 * Simple fallback translation for demo mode
 */
function getFallbackTranslation(
    text: string,
    _fromLang: string, // eslint-disable-line @typescript-eslint/no-unused-vars
    toLang: string
): string {
    const languageNames: Record<string, string> = {
        'en-US': 'English',
        'es-ES': 'Spanish',
        'hi-IN': 'Hindi',
        'fr-FR': 'French',
        'sw-KE': 'Swahili',
    };

    const toLangName = languageNames[toLang] || toLang;

    // In demo mode, just add a label
    return `[Translated to ${toLangName}] ${text}`;
}

/**
 * Check if translation is available (based on Azure OpenAI status)
 */
export function isTranslationAvailable(): boolean {
    return azureOpenAIService.isReady();
}
