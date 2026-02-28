const axios = require('axios');
(async () => {
    try {
        await axios.get('http://localhost:11434/');
        console.log("OLLAMA IS RUNNING");
    } catch (e) {
        console.log("OLLAMA NOT RUNNING:", e.message);
    }
})();
