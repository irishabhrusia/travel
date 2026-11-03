const express = require('express');
const router = express.Router();
const { protectAdmin } = require('../middleware/authMiddleware');
const {
  getAdminDestinations,
  getAdminDestinationById,
  createDestination,
  updateDestination,
  toggleDestinationField,
  reorderDestinations,
  deleteDestination,
} = require('../controllers/destinationController');
const validate = require('../middleware/validate');
const {
  destinationCreateSchema,
  destinationUpdateSchema,
  reorderSchema,
} = require('../utils/validators');

router.use(protectAdmin);

router.get('/', getAdminDestinations);
router.get('/:id', getAdminDestinationById);
router.post('/', validate(destinationCreateSchema), createDestination);
router.patch('/reorder', validate(reorderSchema), reorderDestinations);
router.patch('/:id', validate(destinationUpdateSchema), updateDestination);
router.patch('/:id/toggle', toggleDestinationField);
router.delete('/:id', deleteDestination);

module.exports = router;

