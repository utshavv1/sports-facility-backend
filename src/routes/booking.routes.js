const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/booking.controller');
const { protect, adminOnly } = require('../middleware/auth.middleware');

router.post('/', protect, bookingController.createBooking);
router.get('/my', protect, bookingController.getMyBookings);
router.put('/:id/cancel', protect, bookingController.cancelBooking);
router.get('/all', protect, adminOnly, bookingController.getAllBookings);

module.exports = router;