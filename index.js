async function main() {
    try {
        const response = await fetch('http://localhost:11434/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'llama3.2:1b',
                messages: [
                    {
                        role: "system",
                        content: `You are the professional pest inspection reporting assistant.
                        
                        Analyze the technicians observation.

                        Return JSOn containing:
                        - pestType
                        - locations
                        - observation
                        - activityFindings
                        - recommendedActions

                        Do not invest information
                        use null for unknown details.
                        return only JSON.`
                    },
                    {
                    role: "user",
                    content: `
                     Found 5 rodent droppings near the kitchen
                     storage area. there is a small opening near the back door. Recommend sealing the opening and placing monitoring traps
                    `
                    }
                ],
                format:"json",
               
                stream: false,
            }),
        });

        if (!response.ok) {
            const error = await response.text();
            throw new Error(`Ollama request failed (${response.status}): ${error}`);
        }

        const data = await response.json();
        if (!data.message?.content) {
            throw new Error(`Ollama returned no message content: ${JSON.stringify(data)}`);
        }
        const report = JSON.parse(data.message.content)
        console.log(report);
        

    } catch (error) {
        console.error('Error:', error.message);
        process.exitCode = 1;
    }
}

main().catch((error) => {
    console.error('Error:', error.message);
    process.exitCode = 1;
});
