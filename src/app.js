const express = require('express');
const cors = require('cors');
const path = require('path');
const { NODE_ENV, CLIENT_URL } = require('./config/config');
const connectDB = require('./config/database');
const userRoutes = require('./routes/user.routes');
const facilityRoutes = require('./routes/facility.routes');
const timeslotRoutes = require('./routes/timeslot.routes');
const bookingRoutes = require('./routes/booking.routes');
const maintenanceRoutes = require('./routes/maintenance.routes');

const app = express();

app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

if (NODE_ENV === 'development') {
  app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
  });
}

connectDB();

app.get('/', (req, res) => {
  res.status(200).json({ success: true, message: 'Sports Facility Booking API', version: '1.0.0' });
});

app.use('/api/users', userRoutes);
app.use('/api/facilities', facilityRoutes);
app.use('/api/timeslots', timeslotRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/maintenance', maintenanceRoutes);

app.use((req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

app.use((err, req, res, next) => {
  console.error('Global Error:', err.message);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({ success: false, message: err.message || 'Internal Server Error', statusCode });
});

module.exports = app;