const express = require('express');
const router = express.Router();
const facilityController = require('../controllers/facility.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');
const { uploadFacilityImage } = require('../middleware/upload.middleware');

router.get('/', facilityController.getAllFacilities);
router.get('/:id', facilityController.getFacilityById);
router.post('/', protect, adminOnly, uploadFacilityImage.single('image'), facilityController.createFacility);
router.put('/:id', protect, adminOnly, uploadFacilityImage.single('image'), facilityController.updateFacility);
router.delete('/:id', protect, adminOnly, facilityController.deleteFacility);

module.exports = router;