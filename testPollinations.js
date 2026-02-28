const axios = require('axios');
(async () => {
    try {
        console.log("Testing text.pollinations.ai...");
        const response = await axios.post('https://text.pollinations.ai/', {
            messages: [
                { role: 'system', content: 'You are a helpful legal assistant for Indian Law. Reply in JSON.' },
                { role: 'user', content: 'What is the penalty for copyright infringement in India? Return strictly as JSON with category, explanation, rights, nextSteps, disclaimer keys only.' }
            ],
            jsonMode: true
        });
        console.log("Success:", JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error("Error:", error.message);
    }
})();
