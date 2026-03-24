const express = require('express');
const router = express.Router();
const timeslotController = require('../controllers/timeslot.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

router.get('/facility/:facilityId', timeslotController.getSlotsByFacility);
router.post('/', protect, adminOnly, timeslotController.createTimeSlot);
router.put('/:id', protect, adminOnly, timeslotController.updateTimeSlot);
router.delete('/:id', protect, adminOnly, timeslotController.deleteTimeSlot);

module.exports = router;