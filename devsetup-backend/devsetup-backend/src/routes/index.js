const express = require('express');
const router = express.Router();

console.log("✅ Routes index loaded");

// ✅ AUTH ROUTES (FIX ADDED)
router.use('/auth', require('./auth'));

// ✅ SETUP ROUTES
router.use('/setup', require('./setup'));

console.log("✅ Auth + Setup routes registered");

module.exports = router;