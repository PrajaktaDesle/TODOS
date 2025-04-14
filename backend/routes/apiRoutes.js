const express = require('express');
const router = express.Router();
const studentRoutes = require('./studentRoutes');
const marksRoutes = require('./marksRoute');


// Get all students
router.use('/student', studentRoutes);
router.use('/marks', marksRoutes);
module.exports = router;
