const axios = require('axios');
(async () => {
    try {
        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyD31HRP3cKQvHEpvfq7cWDVE3IdLKfIvkM`,
            {
                contents: [{ parts: [{ text: "Hello" }] }],
            }
        );
        console.log("Success:", response.data);
    } catch (error) {
        console.error("Error:", error.response ? error.response.data : error.message);
    }
})();
