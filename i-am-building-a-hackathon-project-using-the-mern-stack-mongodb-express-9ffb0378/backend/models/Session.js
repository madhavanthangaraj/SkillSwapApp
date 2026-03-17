const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  requestId: { type: mongoose.Schema.Types.ObjectId, ref: 'ExchangeRequest', required: true },
  users: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  date: { type: String, required: true },
  time: { type: String, required: true },
  topic: { type: String, required: true },
  notes: { type: String, default: '' },
  mode: { type: String, enum: ['online', 'offline'], default: 'online' },
  status: { type: String, enum: ['pending', 'scheduled', 'completed'], default: 'scheduled' },
}, { timestamps: true });

module.exports = mongoose.model('Session', sessionSchema);
