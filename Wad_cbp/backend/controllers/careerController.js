const { generateAIResponse } = require('../utils/ai');
const User = require('../models/User');

// @desc    Generate a roadmap
// @route   POST /api/career/roadmap
// @access  Private
const generateRoadmap = async (req, res) => {
    try {
        const { domain, skillLevel, goal } = req.body;

        const prompt = `
        You are an expert Career Coach. Generate a detailed Roadmap for a student aiming for:
        Domain: ${domain}
        Skill Level: ${skillLevel}
        Goal: ${goal}
        
        IMPORTANT: For each step, provide 2-3 learning resources. Each resource MUST be a JSON object with "name" (display name) and "url" (a real, working URL that the user can visit). Use actual URLs from real websites like MDN, freeCodeCamp, YouTube tutorials, official documentation, Coursera, Udemy, W3Schools, etc.

        Return ONLY a valid JSON object with this exact structure (no extra text, no markdown):
        {
            "roadmap": [
                {
                    "step": 1,
                    "title": "Step Title",
                    "description": "Details about what to learn",
                    "estimatedTime": "e.g., 2 weeks",
                    "resources": [
                        { "name": "MDN Web Docs", "url": "https://developer.mozilla.org/" },
                        { "name": "freeCodeCamp", "url": "https://www.freecodecamp.org/" }
                    ]
                }
            ]
        }
        `;

        const aiResultRaw = await generateAIResponse(prompt);
        let jsonStr = aiResultRaw.replace(/```json\n?/, '').replace(/```\n?$/, '');
        res.json(JSON.parse(jsonStr));

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error generating roadmap' });
    }
};

// @desc    Evaluate assessment (code snippet/text)
// @route   POST /api/career/evaluate-assessment
// @access  Private
const evaluateAssessment = async (req, res) => {
    try {
        const { taskDescription, submissionText } = req.body;

        const prompt = `
        You are an expert Technical Assessor evaluating an Assessment.
        Task: ${taskDescription}
        Student Submission: ${submissionText}
        
        Evaluate correctness, logic, and efficiency.
        Return a JSON object ONLY:
        {
            "score": <number 0-100>,
            "feedback": "<detailed feedback>",
            "improvements": ["improvement 1", "improvement 2"]
        }
        `;

        const aiResultRaw = await generateAIResponse(prompt);
        let jsonStr = aiResultRaw.replace(/```json\n?/, '').replace(/```\n?$/, '');
        const evaluation = JSON.parse(jsonStr);

        // Save score
        const user = await User.findById(req.user._id);
        if (user) {
            user.scores.assessments.push({
                title: taskDescription.substring(0, 30) + '...',
                score: evaluation.score
            });
            await user.save();
        }

        res.json(evaluation);

    } catch (error) {
        res.status(500).json({ message: 'Error evaluating assessment' });
    }
};

// @desc    Generate MCQ test
// @route   POST /api/career/generate-test
// @access  Private
const generateTest = async (req, res) => {
    try {
        const { domain } = req.body;

        const prompt = `
        Generate a Multiple Choice Test of exactly 5 questions for a student in the ${domain} domain.
        Return a JSON object ONLY:
        {
            "questions": [
                {
                    "question": "Question text",
                    "options": ["Option A", "Option B", "Option C", "Option D"],
                    "answer": "Option A"
                }
            ]
        }
        Make sure the answer matches exactly one of the options.
        `;

        const aiResultRaw = await generateAIResponse(prompt);
        let jsonStr = aiResultRaw.replace(/```json\n?/, '').replace(/```\n?$/, '');
        res.json(JSON.parse(jsonStr));
    } catch (error) {
        res.status(500).json({ message: 'Error generating test' });
    }
};

// @desc    Save test score & award domain
// @route   POST /api/career/save-test-score
// @access  Private
const saveTestScore = async (req, res) => {
    try {
        const { domain, score } = req.body;
        const user = await User.findById(req.user._id);
        
        if (user) {
            user.scores.tests.push({ domain, score });
            if (score >= 75 && !user.completedDomains.includes(domain)) {
                user.completedDomains.push(domain);
            }
            await user.save();
            res.json({ message: 'Score saved', passed: score >= 75 });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error saving score' });
    }
};

module.exports = {
    generateRoadmap,
    evaluateAssessment,
    generateTest,
    saveTestScore
};
