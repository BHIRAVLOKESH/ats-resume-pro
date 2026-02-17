const { Application, Job } = require('../utils/localDB');
const { parseResume, calculateScores } = require('../utils/resumeParser');

exports.applyToJob = async (req, res) => {
    const { jobId } = req.body;

    if (!req.file) {
        return res.status(400).json({ message: 'Please upload a resume' });
    }

    try {
        const job = await Job.findById(jobId);
        if (!job) return res.status(404).json({ message: 'Job not found' });

        const resumeText = await parseResume(req.file.buffer);
        const { skillMatchPercent, atsScore, finalScore } = calculateScores(resumeText, job.requiredSkills);

        const application = await Application.create({
            userId: req.user._id,
            jobId,
            resumeText,
            resumeFile: req.file.buffer,
            resumeFilename: req.file.originalname,
            resumeContentType: req.file.mimetype,
            skillMatchPercent,
            atsScore,
            finalScore,
            status: 'applied'
        });

        res.status(201).json(application);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getApplications = async (req, res) => {
    try {
        let apps;
        if (req.user.role === 'admin') {
            apps = await Application.findPopulated({}, ['userId', 'jobId']);
            // Don't send the heavy buffer in the list view
            apps = apps.map(app => ({ ...app, resumeFile: undefined }));
        } else {
            apps = await Application.findPopulated({ userId: req.user._id }, ['jobId']);
            apps = apps.map(app => ({ ...app, resumeFile: undefined }));
        }
        res.json(apps);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.downloadResume = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id);
        if (!application || !application.resumeFile) {
            return res.status(404).json({ message: 'Resume not found' });
        }

        // Handle both NeDB (which might store buffers as objects) and MongoDB
        let buffer = application.resumeFile;
        if (buffer.type === 'Buffer' && Array.isArray(buffer.data)) {
            buffer = Buffer.from(buffer.data);
        }

        res.set({
            'Content-Type': application.resumeContentType || 'application/pdf',
            'Content-Disposition': `attachment; filename="${application.resumeFilename || 'resume.pdf'}"`,
        });

        res.send(buffer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateApplicationStatus = async (req, res) => {
    const { status } = req.body;
    try {
        const application = await Application.findById(req.params.id);
        if (application) {
            const updated = await Application.findByIdAndUpdate(req.params.id, { status });
            res.json(updated);
        } else {
            res.status(404).json({ message: 'Application not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteApplication = async (req, res) => {
    try {
        const result = await Application.deleteById(req.params.id);
        if (result) res.json({ message: 'Application deleted successfully' });
        else res.status(404).json({ message: 'Application not found' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
