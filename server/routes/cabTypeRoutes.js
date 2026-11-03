const express = require('express');
const router = express.Router();
const cabTypeController = require('../controllers/cabTypeController');

router.get('/', cabTypeController.getPublicCabTypes);

module.exports = router;

