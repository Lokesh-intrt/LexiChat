const axios = require('axios');
const config = require('../config/env.config');

/**
 * Service to handle interactions with AI models.
 * Supports: 'ollama' (local), 'pollinations' (free/keyless), 'gemini', 'openai'
 */
class AIService {
    async generateResponse(prompt) {
        try {
            if (config.aiProvider === 'ollama') {
                return await this.callOllama(prompt);
            } else if (config.aiProvider === 'gemini') {
                return await this.callGemini(prompt);
            } else if (config.aiProvider === 'openai') {
                return await this.callOpenAI(prompt);
            } else {
                // Default to the free, keyless Pollinations provider
                return await this.callPollinationsAI(prompt);
            }
        } catch (error) {
            console.error('AI Service Error:', error.message);
            return {
                category: "Service Error",
                explanation: error.message,
                rights: "N/A",
                nextSteps: "If using Ollama, ensure it is running: `ollama serve` and the model is pulled: `ollama pull llama3`.",
                disclaimer: "System error fallback response."
            };
        }
    }

    /**
     * Calls a local Ollama model (e.g., llama3).
     * Ollama must be running: `ollama serve`
     */
    async callOllama(prompt) {
        console.log(`[Ollama] Calling model: ${config.ollamaModel} at ${config.ollamaUrl}`);
        const response = await axios.post(
            `${config.ollamaUrl}/api/generate`,
            {
                model: config.ollamaModel,
                prompt: `You are a legal assistant for Indian Law. Answer the following query strictly in valid JSON format with keys: category, explanation, rights, nextSteps, disclaimer.\n\nQuery: ${prompt}\n\nJSON:`,
                format: "json",
                stream: false,
                options: { temperature: 0.3 }
            },
            {
                headers: { 'Content-Type': 'application/json' },
                timeout: 90000 // Local models can be slow — 90s timeout
            }
        );

        return this.parseJsonResponse(response.data.response);
    }

    /**
     * Calls a completely free, keyless AI provider (Pollinations AI).
     */
    async callPollinationsAI(prompt) {
        console.log('[Pollinations] Calling free keyless provider...');
        const response = await axios.post(
            'https://text.pollinations.ai/',
            {
                messages: [
                    { role: 'system', content: 'You are a helpful legal assistant for Indian Law. You MUST reply ONLY in valid JSON format with keys: category, explanation, rights, nextSteps, disclaimer.' },
                    { role: 'user', content: prompt }
                ],
                jsonMode: true
            },
            {
                headers: { 'Content-Type': 'application/json' },
                timeout: 30000
            }
        );

        return this.parseJsonResponse(response.data);
    }

    /**
     * Calls the Gemini API.
     */
    async callGemini(prompt) {
        if (!config.geminiApiKey) throw new Error('GEMINI_API_KEY is missing in .env');
        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${config.geminiApiKey}`,
            { contents: [{ parts: [{ text: prompt }] }] },
            { headers: { 'Content-Type': 'application/json' }, timeout: 30000 }
        );
        const text = response.data.candidates[0].content.parts[0].text;
        return this.parseJsonResponse(text);
    }

    /**
     * Calls the OpenAI API.
     */
    async callOpenAI(prompt) {
        if (!config.openaiApiKey) throw new Error('OPENAI_API_KEY is missing in .env');
        const response = await axios.post(
            'https://api.openai.com/v1/chat/completions',
            {
                model: 'gpt-3.5-turbo',
                messages: [
                    { role: 'system', content: 'You are a helpful legal assistant for Indian Law. Reply ONLY in valid JSON with keys: category, explanation, rights, nextSteps, disclaimer.' },
                    { role: 'user', content: prompt }
                ],
                temperature: 0.3
            },
            {
                headers: { 'Authorization': `Bearer ${config.openaiApiKey}`, 'Content-Type': 'application/json' },
                timeout: 30000
            }
        );
        return this.parseJsonResponse(response.data.choices[0].message.content);
    }

    /**
     * Safely parses the JSON returned by the AI.
     */
    parseJsonResponse(text) {
        // Already an object, return directly
        if (typeof text === 'object') return text;

        let cleanText = text.trim();
        if (cleanText.startsWith('```json')) cleanText = cleanText.substring(7);
        else if (cleanText.startsWith('```')) cleanText = cleanText.substring(3);
        if (cleanText.endsWith('```')) cleanText = cleanText.slice(0, -3);

        return JSON.parse(cleanText.trim());
    }
}

module.exports = new AIService();
