const pdf = require('pdf-parse');

const parseResume = async (buffer) => {
    try {
        if (!buffer) throw new Error('No buffer provided');
        const data = await pdf(buffer);
        return (data && data.text) ? data.text.toLowerCase() : '';
    } catch (error) {
        console.error('PDF Parsing Error:', error.message);
        throw new Error('Failed to parse PDF resume: ' + error.message);
    }
};

const calculateScores = (resumeText, jobSkills) => {
    // Skill match logic
    let skillScore = 0;
    let totalWeight = 0;

    jobSkills.forEach(skillObj => {
        totalWeight += skillObj.weight;
        if (resumeText.includes(skillObj.skill.toLowerCase())) {
            skillScore += skillObj.weight;
        }
    });

    const skillMatchPercent = totalWeight > 0 ? (skillScore / totalWeight) * 100 : 0;

    // ATS Score logic
    let atsScore = 0;

    // 1. Keyword count (bonus for more matches)
    const matches = jobSkills.filter(s => resumeText.includes(s.skill.toLowerCase())).length;
    if (matches > 0) atsScore += 40;

    // 2. Resume length
    const wordCount = resumeText.split(/\s+/).length;
    if (wordCount > 300) atsScore += 20;

    // 3. Section presence
    if (resumeText.includes('experience') || resumeText.includes('projects')) atsScore += 20;

    // 4. Format check (since it's PDF, we assume +20 if parsed successfully)
    atsScore += 20;

    const finalScore = (skillMatchPercent * 0.6) + (atsScore * 0.4);

    return {
        skillMatchPercent: Math.round(skillMatchPercent),
        atsScore: Math.round(atsScore),
        finalScore: Math.round(finalScore)
    };
};

module.exports = { parseResume, calculateScores };
