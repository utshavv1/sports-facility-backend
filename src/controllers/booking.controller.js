const bookingService = require('../services/booking.service');
const { NODE_ENV } = require('../config/config');

const handleError = (res, error) => {
  console.error(error.message);
  const status = error.statusCode || 500;
  res.status(status).json({ success: false, message: error.message, ...(NODE_ENV === 'development' && { stack: error.stack }) });
};

const createBooking = async (req, res) => {
  try {
    const { timeSlot } = req.body;
    const result = await bookingService.createBooking(req.user.id, timeSlot);
    res.status(201).json(result);
  } catch (error) { handleError(res, error); }
};

const getMyBookings = async (req, res) => {
  try {
    const { status } = req.query;
    const result = await bookingService.getUserBookings(req.user.id, status);
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

const cancelBooking = async (req, res) => {
  try {
    const result = await bookingService.cancelBooking(req.params.id, req.user.id, req.user.role);
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

const getAllBookings = async (req, res) => {
  try {
    const { page, limit, facility, status } = req.query;
    const result = await bookingService.getAllBookings({ page, limit, facility, status });
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

module.exports = { createBooking, getMyBookings, cancelBooking, getAllBookings };