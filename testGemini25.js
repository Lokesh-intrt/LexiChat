const axios = require('axios');
require('dotenv').config();
const KEY = process.env.GEMINI_API_KEY;
const prompt = "What is the penalty for copyright infringement in India? Reply in JSON with keys: category, explanation, rights, nextSteps, disclaimer.";
(async () => {
    try {
        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${KEY}`,
            { contents: [{ parts: [{ text: prompt }] }] },
            { headers: { 'Content-Type': 'application/json' }, timeout: 30000 }
        );
        console.log("✅ SUCCESS:", response.data.candidates[0].content.parts[0].text.substring(0, 200));
    } catch (e) {
        console.error("❌ Error:", e.response?.data || e.message);
    }
})();
