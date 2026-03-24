const mongoose = require('mongoose');

const MaintenanceSchema = new mongoose.Schema({
  facility: { type: mongoose.Schema.Types.ObjectId, ref: 'Facility', required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  reason: { type: String, trim: true },
  status: { type: String, enum: ['scheduled', 'ongoing', 'completed'], default: 'scheduled' }
}, { timestamps: true });

module.exports = mongoose.model('Maintenance', MaintenanceSchema);