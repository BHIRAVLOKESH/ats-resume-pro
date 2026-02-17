const express = require('express');
const router = express.Router();
const multer = require('multer');
const { applyToJob, getApplications, updateApplicationStatus, deleteApplication, downloadResume } = require('../controllers/applicationController');
const { protect, admin } = require('../middleware/auth');

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.route('/')
    .get(protect, getApplications)
    .post(protect, upload.single('resume'), applyToJob);

router.route('/:id')
    .delete(protect, admin, deleteApplication);

router.route('/:id/download')
    .get(protect, admin, downloadResume);

router.route('/:id/status')
    .put(protect, admin, updateApplicationStatus);

module.exports = router;
