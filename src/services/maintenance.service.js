const Maintenance = require('../models/maintenance.model');
const TimeSlot = require('../models/timeslot.model');

const scheduleMaintenance = async (maintenanceData) => {
  const { facility, startDate, endDate, reason } = maintenanceData;
  const overlapping = await Maintenance.findOne({
    facility,
    $or: [
      { startDate: { $lte: endDate, $gte: startDate } },
      { endDate: { $gte: startDate, $lte: endDate } }
    ]
  });
  if (overlapping) { const err = new Error('Overlapping maintenance exists'); err.statusCode = 400; throw err; }
  const maintenance = new Maintenance({ facility, startDate, endDate, reason });
  await maintenance.save();
  await TimeSlot.updateMany(
    { facility, startTime: { $gte: startDate, $lte: endDate } },
    { isAvailable: false }
  );
  return { success: true, message: 'Maintenance scheduled', data: { maintenance } };
};

const getMaintenanceByFacility = async (facilityId) => {
  const maintenances = await Maintenance.find({ facility: facilityId }).sort({ startDate: -1 });
  return { success: true, data: { maintenances } };
};

const completeMaintenance = async (maintenanceId) => {
  const maintenance = await Maintenance.findById(maintenanceId);
  if (!maintenance) { const err = new Error('Maintenance record not found'); err.statusCode = 404; throw err; }
  maintenance.status = 'completed';
  await maintenance.save();
  return { success: true, message: 'Maintenance marked as completed' };
};

module.exports = { scheduleMaintenance, getMaintenanceByFacility, completeMaintenance };