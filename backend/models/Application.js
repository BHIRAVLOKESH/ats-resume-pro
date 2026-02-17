const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    resumeText: { type: String },
    resumeFile: { type: Buffer },
    resumeFilename: { type: String },
    resumeContentType: { type: String },
    skillMatchPercent: { type: Number, default: 0 },
    atsScore: { type: Number, default: 0 },
    finalScore: { type: Number, default: 0 },
    status: { type: String, enum: ['applied', 'shortlisted', 'rejected'], default: 'applied' }
}, { timestamps: true });

module.exports = mongoose.model('Application', applicationSchema);
