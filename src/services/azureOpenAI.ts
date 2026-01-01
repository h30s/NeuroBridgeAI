import { AzureOpenAI } from 'openai';
import { AZURE_CONFIG } from '../config/constants';
import type { PredictionRequest, PredictionResponse } from '../types';

class AzureOpenAIService {
    private client: AzureOpenAI | null = null;
    private isConfigured = false;
    private deployment: string = '';

    constructor() {
        this.initialize();
    }

    private initialize() {
        const { endpoint, key, deployment } = AZURE_CONFIG.openai;

        if (!endpoint || !key) {
            console.warn('Azure OpenAI credentials not configured. Predictive text will not work.');
            return;
        }

        try {
            this.client = new AzureOpenAI({
                endpoint,
                apiKey: key,
                apiVersion: '2024-02-15-preview',
            });
            this.deployment = deployment;
            this.isConfigured = true;
            console.log('✓ Azure OpenAI Service initialized');
        } catch (error) {
            console.error('Failed to initialize Azure OpenAI:', error);
        }
    }

    async getPredictions(request: PredictionRequest): Promise<PredictionResponse> {
        if (!this.isConfigured || !this.client) {
            return this.getFallbackPredictions(request);
        }

        try {
            const { partialText, context = '', userHistory = [], maxSuggestions = 5 } = request;

            // Create context-aware system prompt
            const systemPrompt = `You are an assistive communication AI helping people with speech disabilities. 
Your role is to predict complete, natural sentences based on partial input.

Context: ${context || 'General conversation'}
User's communication style: ${userHistory.length > 0 ? userHistory.slice(-5).join(', ') : 'Not yet established'}

Rules:
1. Suggest ${maxSuggestions} complete, natural sentences
2. Keep sentences simple and clear
3. Match the user's likely intent
4. Prioritize common, useful expressions
5. Return ONLY the completion suggestions, one per line, no numbering`;

            const response = await this.client.chat.completions.create({
                model: this.deployment,
                messages: [
                    { role: 'system', content: systemPrompt },
                    { role: 'user', content: `Partial input: "${partialText}"\n\nProvide ${maxSuggestions} complete sentence suggestions:` }
                ],
                max_tokens: 150,
                temperature: 0.7,
                n: 1,
            });

            const content = response.choices[0]?.message?.content || '';
            const suggestions = content
                .split('\n')
                .map(s => s.trim())
                .filter(s => s.length > 0)
                .slice(0, maxSuggestions);

            // Generate confidence scores (higher for earlier suggestions)
            const confidence = suggestions.map((_, idx) =>
                Math.max(0.5, 1 - (idx * 0.15))
            );

            return { suggestions, confidence };
        } catch (error) {
            console.error('Azure OpenAI prediction error:', error);
            return this.getFallbackPredictions(request);
        }
    }

    private getFallbackPredictions(request: PredictionRequest): PredictionResponse {
        const { partialText, maxSuggestions = 5 } = request;

        // Enhanced rule-based fallback predictions for demo mode
        const fallbackMap: Record<string, string[]> = {
            // Basic needs
            'i want': ['I want water please', 'I want food', 'I want help', 'I want to go home', 'I want to rest', 'I want my family'],
            'i need': ['I need help please', 'I need water', 'I need to go to the bathroom', 'I need rest', 'I need my medicine', 'I need a doctor'],
            'help': ['Help me please', 'I need help now', 'Can someone help me?', 'Please help me', 'I need assistance'],

            // Feelings and states
            'i am': ['I am tired', 'I am hungry', 'I am happy', 'I am sad', 'I am in pain', 'I am okay'],
            'i feel': ['I feel good', 'I feel tired', 'I feel sick', 'I feel happy', 'I feel uncomfortable', 'I feel better now'],

            // Communication
            'please': ['Please help me', 'Please wait', 'Please listen', 'Thank you please', 'Please understand', 'Please come here'],
            'thank': ['Thank you', 'Thank you very much', 'Thanks for your help', 'Thank you so much', 'I appreciate it'],
            'yes': ['Yes please', 'Yes, I understand', 'Yes, that\'s correct', 'Yes, I agree', 'Yes, thank you'],
            'no': ['No thank you', 'No, I don\'t want that', 'No, that\'s not right', 'No, I disagree', 'No, please stop'],

            // Questions
            'where': ['Where is the bathroom?', 'Where is my family?', 'Where am I?', 'Where is the doctor?', 'Where can I rest?'],
            'when': ['When can I go home?', 'When is lunch?', 'When will the doctor come?', 'When can I see my family?', 'When is it?'],
            'what': ['What time is it?', 'What is happening?', 'What do you need?', 'What should I do?', 'What is that?'],
            'who': ['Who is that?', 'Who are you?', 'Who can help me?', 'Who is the doctor?', 'Who is here?'],

            // Urgent needs
            'pain': ['I am in pain', 'The pain is bad', 'I need pain medicine', 'My pain is getting worse', 'Please help with the pain'],
            'bathroom': ['I need the bathroom', 'I need to go now', 'Can someone help me to the bathroom?', 'Where is the bathroom?'],
            'emergency': ['This is an emergency', 'I need help now', 'Call a doctor', 'Something is wrong', 'Please come quickly'],

            // Daily activities
            'eat': ['I want to eat', 'I am hungry', 'Can I have food?', 'What is for lunch?', 'I need something to eat'],
            'drink': ['I want water', 'I am thirsty', 'Can I have something to drink?', 'I need water please', 'May I have juice?'],
            'sleep': ['I want to sleep', 'I am tired', 'I need to rest', 'Can I go to bed?', 'I need a nap'],

            // Family and social
            'mom': ['I want my mom', 'Where is my mom?', 'I miss my mom', 'Can I call my mom?', 'I need my mother'],
            'dad': ['I want my dad', 'Where is my dad?', 'I miss my dad', 'Can I call my dad?', 'I need my father'],
            'family': ['I want my family', 'Where is my family?', 'I miss my family', 'Can I see my family?', 'I need my family'],
            'friend': ['I want to see my friends', 'Where are my friends?', 'I miss my friends', 'Can my friend visit?'],
        };

        const lowerPartial = partialText.toLowerCase().trim();

        // Try exact match first
        let suggestions = fallbackMap[lowerPartial];

        // Try partial match if no exact match
        if (!suggestions) {
            for (const [key, values] of Object.entries(fallbackMap)) {
                if (lowerPartial.includes(key) || key.includes(lowerPartial)) {
                    suggestions = values;
                    break;
                }
            }
        }

        // Default suggestions if nothing matches
        if (!suggestions) {
            suggestions = [
                partialText + ' please',
                'I ' + partialText,
                partialText + ' now',
                'Can you help me with ' + partialText + '?',
                partialText + ', thank you'
            ];
        }

        // Generate confidence scores (higher for better matches)
        const confidence = suggestions.slice(0, maxSuggestions).map((_, idx) => {
            const baseConfidence = fallbackMap[lowerPartial] ? 0.8 : 0.6;
            return Math.max(0.5, baseConfidence - (idx * 0.1));
        });

        return {
            suggestions: suggestions.slice(0, maxSuggestions),
            confidence,
        };
    }

    isReady(): boolean {
        return this.isConfigured;
    }
}

export const azureOpenAIService = new AzureOpenAIService();
