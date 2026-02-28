const testLegalAssistant = async () => {
    console.log('--- Running Tests against Local Backend ---');
    console.log('Ensure the backend is running on http://localhost:5000\n');

    try {
        const start = Date.now();
        console.log('Test 1: Asking a generic legal question (Language: English)');
        const res = await fetch('http://localhost:5000/api/legal-query', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                question: 'What are my rights if my landlord evicts me without notice?',
                language: 'english'
            })
        });

        const data = await res.json();
        const duration = Date.now() - start;

        if (data.success && data.data) {
            console.log(`✅ Test 1 Passed! (Took ${duration}ms)`);
            console.log(`   Category Detected: ${data.data.category}`);
            console.log(`   Explanation: ${data.data.explanation.substring(0, 100)}...`);
        } else {
            console.error('❌ Test 1 Failed!', data);
        }

        // You can test translation here easily as well.
        console.log('\nAll tests complete.');

    } catch (error) {
        console.error('❌ Connection Failed! Make sure the backend server (app.js/server.js) is running.', error.message);
    }
};

testLegalAssistant();
