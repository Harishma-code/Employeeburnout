const mongoose = require('mongoose');
const burnoutSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  work_hours: { type: Number, required: true },
  stress_level: { type: Number, required: true },
  fatigue: { type: Number, required: true },
  burnout_level: String,
  burnout_score: Number,
  timestamp: { type: Date, default: Date.now }
});
module.exports = mongoose.model('BurnoutData', burnoutSchema);
