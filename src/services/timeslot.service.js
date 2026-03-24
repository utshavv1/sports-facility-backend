const TimeSlot = require('../models/timeslot.model');
const Facility = require('../models/facility.model');

const createTimeSlot = async (slotData) => {
  const { facility, startTime, endTime, isAvailable = true } = slotData;
  const facilityExists = await Facility.findById(facility);
  if (!facilityExists) { const err = new Error('Facility not found'); err.statusCode = 404; throw err; }
  const overlapping = await TimeSlot.findOne({
    facility,
    $or: [
      { startTime: { $lt: endTime, $gte: startTime } },
      { endTime: { $gt: startTime, $lte: endTime } },
      { startTime: { $lte: startTime }, endTime: { $gte: endTime } }
    ]
  });
  if (overlapping) { const err = new Error('Overlapping time slot exists'); err.statusCode = 400; throw err; }
  const slot = new TimeSlot({ facility, startTime, endTime, isAvailable });
  await slot.save();
  return { success: true, message: 'Time slot created', data: { slot } };
};

const getSlotsByFacility = async (facilityId, startDate, endDate) => {
  const query = { facility: facilityId };
  if (startDate && endDate) query.startTime = { $gte: new Date(startDate), $lte: new Date(endDate) };
  const slots = await TimeSlot.find(query).sort({ startTime: 1 });
  return { success: true, data: { slots } };
};

const updateTimeSlot = async (slotId, updateData) => {
  const slot = await TimeSlot.findById(slotId);
  if (!slot) { const err = new Error('Time slot not found'); err.statusCode = 404; throw err; }
  const allowed = ['startTime', 'endTime', 'isAvailable'];
  Object.keys(updateData).forEach(k => { if (allowed.includes(k)) slot[k] = updateData[k]; });
  await slot.save();
  return { success: true, message: 'Time slot updated', data: { slot } };
};

const deleteTimeSlot = async (slotId) => {
  const slot = await TimeSlot.findById(slotId);
  if (!slot) { const err = new Error('Time slot not found'); err.statusCode = 404; throw err; }
  await slot.deleteOne();
  return { success: true, message: 'Time slot deleted' };
};

module.exports = { createTimeSlot, getSlotsByFacility, updateTimeSlot, deleteTimeSlot };