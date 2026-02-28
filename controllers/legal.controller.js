const { buildLegalPrompt } = require('../utils/promptBuilder');
const aiService = require('../services/ai.service');

/**
 * Controller for handling legal queries.
 */
const generateLegalAdvice = async (req, res, next) => {
    try {
        const { question, language } = req.body;

        // 1. Validate request body
        if (!question || typeof question !== 'string' || question.trim().length === 0) {
            return res.status(400).json({
                success: false,
                message: 'A valid question is required.'
            });
        }

        const targetLanguage = language && typeof language === 'string' ? language.trim() : 'english';

        // Basic prompt injection prevention (length limits & simple sanitization)
        if (question.length > 1000) {
            return res.status(400).json({
                success: false,
                message: 'Question is too long. Please summarize your query.'
            });
        }

        // 2. Construct the AI Prompt
        const prompt = buildLegalPrompt(question, targetLanguage);

        // 3. Call AI Service to get the structured response
        const aiResponseData = await aiService.generateResponse(prompt);

        // 4. Return success response
        return res.status(200).json({
            success: true,
            data: aiResponseData
        });

    } catch (error) {
        // Pass operational errors to the centralized error handler
        error.isOperational = true;
        next(error);
    }
};

module.exports = {
    generateLegalAdvice
};
