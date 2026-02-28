const axios = require('axios');
const KEY = 'AIzaSyBXfQwSk2O_8ABHp3pZNpGUeZGBU7vEDI8';
(async () => {
    try {
        const res = await axios.get(`https://generativelanguage.googleapis.com/v1beta/models?key=${KEY}`);
        const names = res.data.models.map(m => m.name);
        const generateOnes = names.filter(n => n.includes('gemini') && !n.includes('embedding'));
        console.log("Available Gemini models:\n", generateOnes.join('\n'));
    } catch (e) {
        console.error("Error:", e.response?.data || e.message);
    }
})();
