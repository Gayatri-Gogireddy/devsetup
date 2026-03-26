const express = require('express');
const router = express.Router();
const { runSetup } = require('../controllers/setupController');

router.post('/run', runSetup);

module.exports = router;