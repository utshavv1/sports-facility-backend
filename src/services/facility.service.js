const Facility = require('../models/facility.model');
const { deleteOldFile, getFileUrl } = require('../config/multer.config');

const createFacility = async (facilityData, imageFile) => {
  const facility = new Facility(facilityData);
  if (imageFile) facility.image = getFileUrl(imageFile.filename, 'facilities');
  await facility.save();
  return { success: true, message: 'Facility created', data: { facility } };
};

const getAllFacilities = async (options = {}) => {
  const { page = 1, limit = 10, sportType, isActive } = options;
  const query = {};
  if (sportType) query.sportType = sportType;
  if (isActive !== undefined) query.isActive = isActive === 'true';
  const skip = (page - 1) * limit;
  const facilities = await Facility.find(query).limit(limit).skip(skip).sort({ createdAt: -1 });
  const total = await Facility.countDocuments(query);
  return { success: true, data: { facilities, pagination: { page, limit, total, pages: Math.ceil(total / limit) } } };
};

const getFacilityById = async (facilityId) => {
  const facility = await Facility.findById(facilityId);
  if (!facility) { const err = new Error('Facility not found'); err.statusCode = 404; throw err; }
  return { success: true, data: { facility } };
};

const updateFacility = async (facilityId, updateData, imageFile) => {
  const facility = await Facility.findById(facilityId);
  if (!facility) { const err = new Error('Facility not found'); err.statusCode = 404; throw err; }
  if (imageFile) {
    if (facility.image) deleteOldFile(facility.image, 'facilities');
    updateData.image = getFileUrl(imageFile.filename, 'facilities');
  }
  const allowed = ['name', 'description', 'sportType', 'location', 'isActive'];
  const filtered = {};
  Object.keys(updateData).forEach(k => { if (allowed.includes(k)) filtered[k] = updateData[k]; });
  Object.assign(facility, filtered);
  await facility.save();
  return { success: true, message: 'Facility updated', data: { facility } };
};

const deleteFacility = async (facilityId) => {
  const facility = await Facility.findById(facilityId);
  if (!facility) { const err = new Error('Facility not found'); err.statusCode = 404; throw err; }
  await facility.deleteOne();
  return { success: true, message: 'Facility deleted' };
};

module.exports = { createFacility, getAllFacilities, getFacilityById, updateFacility, deleteFacility };