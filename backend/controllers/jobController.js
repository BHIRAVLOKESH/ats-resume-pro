const { Job } = require('../utils/localDB');

exports.createJob = async (req, res) => {
    const { title, description, requiredSkills } = req.body;
    try {
        const job = await Job.create({
            title,
            description,
            requiredSkills,
            createdBy: req.user._id
        });
        res.status(201).json(job);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getJobs = async (req, res) => {
    try {
        const jobs = await Job.find({});
        res.json(jobs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);
        if (job) res.json(job);
        else res.status(404).json({ message: 'Job not found' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateJob = async (req, res) => {
    try {
        const job = await Job.findByIdAndUpdate(req.params.id, req.body);
        if (job) res.json(job);
        else res.status(404).json({ message: 'Job not found' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteJob = async (req, res) => {
    try {
        const result = await Job.deleteById(req.params.id);
        if (result) res.json({ message: 'Job deleted successfully' });
        else res.status(404).json({ message: 'Job not found' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
