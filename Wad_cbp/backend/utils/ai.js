const { GoogleGenerativeAI } = require('@google/generative-ai');

// Use a fallback if not provided, but it will error if actually called with invalid key.
const apiKey = process.env.GEMINI_API_KEY || 'dummy_key';
const genAI = new GoogleGenerativeAI(apiKey);

const generateAIResponse = async (prompt) => {
    try {
        if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
            console.warn("Using mock AI response because GEMINI_API_KEY is not set.");
            return generateMockResponse(prompt);
        }
        const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });
        const result = await model.generateContent(prompt);
        return result.response.text();
    } catch (error) {
        console.error("AI Generation Error:", error);
        throw error;
    }
};

// Fallback for demonstration when API keys aren't available
const generateMockResponse = (prompt) => {
    if (prompt.includes("Resume Evaluation")) {
        return JSON.stringify({
            score: 75,
            feedback: {
                skills: "Good foundational skills, add more modern frameworks.",
                projects: "Projects are relevant but lack quantifiable results.",
                experience: "Clear descriptions, but use action verbs.",
                formatting: "Clean and readable."
            },
            suggestions: {
                missingSkills: ["Docker", "AWS", "TypeScript"],
                improvementTips: ["Quantify achievements", "Include a summary section"],
                exampleBullets: ["Developed REST API increasing efficiency by 20%"]
            }
        });
    } else if (prompt.includes("Roadmap")) {
        return JSON.stringify({
            roadmap: [
                { step: 1, title: "Learn Fundamentals", description: "Variables, Loops, Data Structures", estimatedTime: "2 weeks", resources: [{name: "MDN Web Docs", url: "https://developer.mozilla.org/"}, {name: "YouTube Crash Course", url: "https://youtube.com/"}] },
                { step: 2, title: "Advanced Concepts", description: "Async/Await, Closures", estimatedTime: "3 weeks", resources: [{name: "Frontend Masters", url: "https://frontendmasters.com/"}] }
            ]
        });
    } else if (prompt.includes("Assessment")) {
        return JSON.stringify({
            score: 85,
            feedback: "Logic is sound and UI is clean. Good job handling edge cases.",
            improvements: ["Add more comments", "Extract magic numbers into constants"]
        });
    } else if (prompt.includes("Multiple Choice")) {
        return JSON.stringify({
            questions: [
                { question: "What is HTML?", options: ["Hyper Text", "Programming", "Database", "OS"], answer: "Hyper Text" },
                { question: "What does CSS do?", options: ["Logic", "Style", "Data", "Server"], answer: "Style" },
                { question: "JS is for?", options: ["Style", "Interactivity", "Markup", "DB"], answer: "Interactivity" },
                { question: "React is a?", options: ["Language", "Library", "Database", "OS"], answer: "Library" },
                { question: "Node.js runs?", options: ["Browser", "Server", "Database", "None"], answer: "Server" }
            ]
        });
    }
    return JSON.stringify({ message: "Mock response" });
};

module.exports = { generateAIResponse };
