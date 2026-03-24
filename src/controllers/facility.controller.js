const facilityService = require('../services/facility.service');
const { NODE_ENV } = require('../config/config');

const handleError = (res, error) => {
  console.error(error.message);
  const status = error.statusCode || 500;
  res.status(status).json({ success: false, message: error.message, ...(NODE_ENV === 'development' && { stack: error.stack }) });
};

const createFacility = async (req, res) => {
  try {
    const result = await facilityService.createFacility(req.body, req.file);
    res.status(201).json(result);
  } catch (error) { handleError(res, error); }
};

const getAllFacilities = async (req, res) => {
  try {
    const result = await facilityService.getAllFacilities(req.query);
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

const getFacilityById = async (req, res) => {
  try {
    const result = await facilityService.getFacilityById(req.params.id);
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

const updateFacility = async (req, res) => {
  try {
    const result = await facilityService.updateFacility(req.params.id, req.body, req.file);
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

const deleteFacility = async (req, res) => {
  try {
    const result = await facilityService.deleteFacility(req.params.id);
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

module.exports = { createFacility, getAllFacilities, getFacilityById, updateFacility, deleteFacility };