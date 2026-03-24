const timeslotService = require('../services/timeslot.service');
const { NODE_ENV } = require('../config/config');

const handleError = (res, error) => {
  console.error(error.message);
  const status = error.statusCode || 500;
  res.status(status).json({ success: false, message: error.message, ...(NODE_ENV === 'development' && { stack: error.stack }) });
};

const createTimeSlot = async (req, res) => {
  try {
    const result = await timeslotService.createTimeSlot(req.body);
    res.status(201).json(result);
  } catch (error) { handleError(res, error); }
};

const getSlotsByFacility = async (req, res) => {
  try {
    const { facilityId } = req.params;
    const { startDate, endDate } = req.query;
    const result = await timeslotService.getSlotsByFacility(facilityId, startDate, endDate);
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

const updateTimeSlot = async (req, res) => {
  try {
    const result = await timeslotService.updateTimeSlot(req.params.id, req.body);
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

const deleteTimeSlot = async (req, res) => {
  try {
    const result = await timeslotService.deleteTimeSlot(req.params.id);
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

module.exports = { createTimeSlot, getSlotsByFacility, updateTimeSlot, deleteTimeSlot };