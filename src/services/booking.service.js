const Booking = require('../models/booking.model');
const TimeSlot = require('../models/timeslot.model');

const createBooking = async (userId, slotId) => {
  const slot = await TimeSlot.findById(slotId);
  if (!slot) { const err = new Error('Time slot not found'); err.statusCode = 404; throw err; }
  if (!slot.isAvailable) { const err = new Error('Time slot is not available'); err.statusCode = 400; throw err; }
  const existing = await Booking.findOne({ user: userId, timeSlot: slotId });
  if (existing) { const err = new Error('You already booked this slot'); err.statusCode = 400; throw err; }
  const anyBooking = await Booking.findOne({ timeSlot: slotId, status: 'confirmed' });
  if (anyBooking) { const err = new Error('Slot already booked'); err.statusCode = 400; throw err; }
  const booking = new Booking({ user: userId, timeSlot: slotId });
  await booking.save();
  slot.isAvailable = false;
  await slot.save();
  return { success: true, message: 'Booking confirmed', data: { booking } };
};

const getUserBookings = async (userId, status = null) => {
  const query = { user: userId };
  if (status) query.status = status;
  const bookings = await Booking.find(query).populate('timeSlot').populate({ path: 'timeSlot', populate: 'facility' }).sort({ createdAt: -1 });
  return { success: true, data: { bookings } };
};

const cancelBooking = async (bookingId, userId, role) => {
  const booking = await Booking.findById(bookingId);
  if (!booking) { const err = new Error('Booking not found'); err.statusCode = 404; throw err; }
  if (booking.user.toString() !== userId && role !== 'admin') {
    const err = new Error('Not authorized to cancel this booking'); err.statusCode = 403; throw err;
  }
  if (booking.status !== 'confirmed') { const err = new Error('Booking already cancelled'); err.statusCode = 400; throw err; }
  booking.status = 'cancelled';
  await booking.save();
  const slot = await TimeSlot.findById(booking.timeSlot);
  if (slot) {
    slot.isAvailable = true;
    await slot.save();
  }
  return { success: true, message: 'Booking cancelled' };
};

const getAllBookings = async (options = {}) => {
  const { page = 1, limit = 10, facility, status } = options;
  const query = {};
  if (facility) query['timeSlot.facility'] = facility;
  if (status) query.status = status;
  const skip = (page - 1) * limit;
  const bookings = await Booking.find(query)
    .populate('user', 'name email')
    .populate({ path: 'timeSlot', populate: 'facility' })
    .limit(limit)
    .skip(skip)
    .sort({ createdAt: -1 });
  const total = await Booking.countDocuments(query);
  return { success: true, data: { bookings, pagination: { page, limit, total, pages: Math.ceil(total / limit) } } };
};

module.exports = { createBooking, getUserBookings, cancelBooking, getAllBookings };