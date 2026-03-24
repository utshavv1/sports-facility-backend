const userService = require('../services/user.service');
const { NODE_ENV } = require('../config/config');

const validateRegister = (data) => {
  const errors = [];
  if (!data.name || data.name.trim() === '') errors.push('Name is required');
  if (!data.email || data.email.trim() === '') errors.push('Email is required');
  else if (!data.email.includes('@')) errors.push('Please provide a valid email');
  if (!data.password || data.password === '') errors.push('Password is required');
  else if (data.password.length < 6) errors.push('Password must be at least 6 characters');
  return errors;
};

const validateLogin = (data) => {
  const errors = [];
  if (!data.email || data.email.trim() === '') errors.push('Email is required');
  if (!data.password || data.password === '') errors.push('Password is required');
  return errors;
};

const validateUpdateProfile = (data) => {
  if (!data) return ['Request body is missing'];
  const allowed = ['name', 'phone'];
  const updateKeys = Object.keys(data);
  const invalid = updateKeys.filter(k => !allowed.includes(k));
  if (invalid.length > 0) return [`Cannot update these fields: ${invalid.join(', ')}`];
  return [];
};

const validateChangePassword = (data) => {
  const errors = [];
  if (!data.currentPassword) errors.push('Current password is required');
  if (!data.newPassword) errors.push('New password is required');
  else if (data.newPassword.length < 6) errors.push('New password must be at least 6 characters');
  return errors;
};

const handleError = (res, error) => {
  console.error('Controller Error:', error.message);
  const status = error.statusCode || 500;
  res.status(status).json({
    success: false,
    message: error.message || 'Internal server error',
    ...(NODE_ENV === 'development' && { stack: error.stack })
  });
};

const register = async (req, res) => {
  try {
    const errors = validateRegister(req.body);
    if (errors.length) return res.status(400).json({ success: false, message: 'Validation failed', errors });
    const { name, email, password, role } = req.body;
    const result = await userService.registerUser({ name, email, password, role });
    res.status(201).json(result);
  } catch (error) { handleError(res, error); }
};

const login = async (req, res) => {
  try {
    const errors = validateLogin(req.body);
    if (errors.length) return res.status(400).json({ success: false, message: 'Validation failed', errors });
    const { email, password } = req.body;
    const result = await userService.loginUser(email, password);
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

const getProfile = async (req, res) => {
  try {
    const result = await userService.getUserProfile(req.user.id);
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

const updateProfile = async (req, res) => {
  try {
    const errors = validateUpdateProfile(req.body);
    if (errors.length) return res.status(400).json({ success: false, message: 'Validation failed', errors });
    const result = await userService.updateUserProfile(req.user.id, req.body, req.file);
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

const changePassword = async (req, res) => {
  try {
    const errors = validateChangePassword(req.body);
    if (errors.length) return res.status(400).json({ success: false, message: 'Validation failed', errors });
    const { currentPassword, newPassword } = req.body;
    const result = await userService.changePassword(req.user.id, currentPassword, newPassword);
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

const getAllUsers = async (req, res) => {
  try {
    const options = { page: req.query.page, limit: req.query.limit, includeInactive: req.query.includeInactive === 'true' };
    const result = await userService.getAllUsers(options);
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

const deactivateUser = async (req, res) => {
  try {
    const result = await userService.deactivateUser(req.params.id);
    res.status(200).json(result);
  } catch (error) { handleError(res, error); }
};

const logout = async (req, res) => {
  res.status(200).json({ success: true, message: 'Logged out successfully' });
};

module.exports = { register, login, getProfile, updateProfile, changePassword, getAllUsers, deactivateUser, logout };