const maintenanceService = require('../services/maintenance.service');
const { NODE_ENV } = require('../config/config');

const handleError = (res, error) => {
  console.error(error.message);
  const status = error.statusCode || 500;
  res.status(status).json({ success: false, message: error.message, ...(NODE_ENV === 'development' && { stack: error.stack }) });
};

const scheduleMaintenance = async (req, res) => {
  try {
    const result = await maintenanceService.scheduleMaintenance(req.body);
    res.status(201).json(result);
  } catch (error) { handleError(res, error); }
};

const getMaintenanceByFacility = async (req, res) => {
  try {
    const { facilityId } = req.params;
    const result = await maintenanceService.getMaintenanceByFacility(facilityId);
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

const completeMaintenance = async (req, res) => {
  try {
    const result = await maintenanceService.completeMaintenance(req.params.id);
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

module.exports = { scheduleMaintenance, getMaintenanceByFacility, completeMaintenance };