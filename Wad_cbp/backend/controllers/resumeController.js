const pdfParse = require('pdf-parse');
const { generateAIResponse } = require('../utils/ai');
const User = require('../models/User');

// @desc    Upload and analyze resume
// @route   POST /api/resume/analyze
// @access  Private
const analyzeResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        const { jobRole, experienceLevel } = req.body;

        if (!jobRole || !experienceLevel) {
            return res.status(400).json({ message: 'Job role and experience level are required' });
        }

        // Parse PDF
        let resumeText = '';
        if (req.file.mimetype === 'application/pdf') {
            const pdfData = await pdfParse(req.file.buffer);
            resumeText = pdfData.text;
        } else {
            // Very basic fallback if it's text or word doc (actual docx parsing requires mammoth or similar)
            resumeText = req.file.buffer.toString('utf8');
        }

        // Construct Prompt
        const prompt = `
        You are an expert ATS (Applicant Tracking System) and Career Coach. 
        Perform a Resume Evaluation for a ${experienceLevel} ${jobRole}.
        
        Resume Content:
        ${resumeText.substring(0, 5000)} // limit length to avoid token limits
        
        Analyze the resume and return a JSON object ONLY with the following structure:
        {
            "score": <number 0-100>,
            "feedback": {
                "skills": "<feedback text>",
                "projects": "<feedback text>",
                "experience": "<feedback text>",
                "formatting": "<feedback text>"
            },
            "suggestions": {
                "missingSkills": ["skill1", "skill2"],
                "improvementTips": ["tip1", "tip2"],
                "exampleBullets": ["bullet1", "bullet2"]
            }
        }`;

        const aiResultRaw = await generateAIResponse(prompt);
        
        // Clean JSON formatting if it includes markdown blocks
        let jsonStr = aiResultRaw;
        if (jsonStr.startsWith('```json')) {
            jsonStr = jsonStr.replace(/```json\n?/, '').replace(/```\n?$/, '');
        }

        const analysis = JSON.parse(jsonStr);

        // Save score to user profile
        const user = await User.findById(req.user._id);
        if (user) {
            user.scores.resume = analysis.score;
            await user.save();
        }

        res.json(analysis);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error analyzing resume', error: error.message });
    }
};

module.exports = { analyzeResume };
