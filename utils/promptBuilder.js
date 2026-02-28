/**
 * Constructs a structured AI prompt to enforce the required response format
 * and restricts the scope to Indian law.
 * 
 * @param {string} question - The user's requested legal question
 * @param {string} language - The language to translate the response into
 * @returns {string} - The assembled prompt
 */
const buildLegalPrompt = (question, language = 'english') => {
    return `You are an expert AI assistant specializing in Indian Law.
Your goal is to provide accurate, helpful, and simplified legal information based strictly on regular Indian laws.
Do not provide advice for laws outside of India.

User Question: "${question}"
Response Language: ${language}

Analyze the user's question and auto-detect the appropriate legal category.
You must return your response STRICTLY as a raw JSON object with no markdown formatting or backticks.
The JSON must have the following keys:
{
  "category": "The detected legal category (e.g., Family Law, Consumer Protection, Criminal Law)",
  "explanation": "What this means in simple terms, relating to Indian law, translated to ${language}",
  "rights": "The user's specific rights under Indian law in this situation, translated to ${language}",
  "nextSteps": "What the user can do next (actionable steps), translated to ${language}",
  "disclaimer": "A standard disclaimer stating this is AI-generated and not formal legal advice, translated to ${language}"
}

Return ONLY the JSON.`;
};

module.exports = { buildLegalPrompt };
