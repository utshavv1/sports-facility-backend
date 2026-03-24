const mongoose = require('mongoose');

const FacilitySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  sportType: { type: String, required: true }, // e.g., Basketball, Tennis, etc.
  location: { type: String, trim: true },
  image: { type: String, default: null },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Facility', FacilitySchema);