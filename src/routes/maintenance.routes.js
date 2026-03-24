const express = require('express');
const router = express.Router();
const maintenanceController = require('../controllers/maintenance.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

router.post('/', protect, adminOnly, maintenanceController.scheduleMaintenance);
router.get('/facility/:facilityId', protect, adminOnly, maintenanceController.getMaintenanceByFacility);
router.put('/:id/complete', protect, adminOnly, maintenanceController.completeMaintenance);

module.exports = router;