const express = require('express');
const router = express.Router();
const { protectAdmin } = require('../middleware/authMiddleware');
const {
  getAdminPackages,
  getAdminPackageById,
  createPackage,
  updatePackage,
  togglePackageField,
  reorderPackages,
  deletePackage,
} = require('../controllers/packageController');
const validate = require('../middleware/validate');
const {
  packageCreateSchema,
  packageUpdateSchema,
  reorderSchema,
} = require('../utils/validators');

router.use(protectAdmin);

router.get('/', getAdminPackages);
router.get('/:id', getAdminPackageById);
router.post('/', validate(packageCreateSchema), createPackage);
router.patch('/reorder', validate(reorderSchema), reorderPackages);
router.patch('/:id', validate(packageUpdateSchema), updatePackage);
router.patch('/:id/toggle', togglePackageField);
router.delete('/:id', deletePackage);

module.exports = router;

