const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    requiredSkills: [{
        skill: { type: String, required: true },
        weight: { type: Number, required: true, default: 10 }
    }],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    status: { type: String, enum: ['active', 'filled'], default: 'active' }
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);
