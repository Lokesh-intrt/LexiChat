const express = require('express');
const { generateLegalAdvice } = require('../controllers/legal.controller');

const router = express.Router();

// Route: POST /api/legal-query
// Description: Handle legal questions and return AI-generated structured legal advice
router.post('/legal-query', generateLegalAdvice);

module.exports = router;
