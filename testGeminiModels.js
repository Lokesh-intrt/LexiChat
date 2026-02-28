const axios = require('axios');
(async () => {
    try {
        const response = await axios.get(
            `https://generativelanguage.googleapis.com/v1beta/models?key=AIzaSyD31HRP3cKQvHEpvfq7cWDVE3IdLKfIvkM`
        );
        console.log("Models:", response.data.models.map(m => m.name));
    } catch (error) {
        console.error("Error:", error.response ? error.response.data : error.message);
    }
})();
