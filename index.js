async function main() {
    try {
        const response = await fetch('http://localhost:11434/api/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'llama3.2:1b',
                prompt: 'What is pest inspection? Explain it in 2 seconds.',
                stream: false,
            }),
        });

        if (!response.ok) {
            const error = await response.text();
            throw new Error(`Ollama request failed (${response.status}): ${error}`);
        }

        const result = await response.json();
        console.log('AI Response:', result.response);
    } catch (error) {
        console.error('Error:', error.message);
        process.exitCode = 1;
    }
}

main().catch((error) => {
    console.error('Error:', error.message);
    process.exitCode = 1;
});
