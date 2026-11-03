const express = require('express');
const router = express.Router();
const adminUserController = require('../controllers/adminUserController');
const { protectAdmin } = require('../middleware/authMiddleware');
const { requireAdmin } = require('../middleware/roleMiddleware');

router.use(protectAdmin, requireAdmin);

router.get('/', adminUserController.getUsers);
router.post('/', adminUserController.createUser);
router.put('/:id', adminUserController.updateUser);
router.delete('/:id', adminUserController.deleteUser);

module.exports = router;

