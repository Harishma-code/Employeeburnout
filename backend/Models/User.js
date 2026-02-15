const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, enum: ['Employee', 'HR'], required: true },
  email: { type: String, required: true, unique: true },
  password_hash: { type: String, required: true }
});
module.exports = mongoose.model('User', userSchema);
