// Sample MongoDB model placeholder
const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  cpu: Number,
  ram: Number,
  disk: Number,
  time: Date
});

module.exports = mongoose.model('Resource', resourceSchema);