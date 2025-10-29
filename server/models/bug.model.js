const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const bugSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  status: {
    type: String,
    required: true,
    enum: ['Open', 'In Progress', 'Closed'],
    default: 'Open'
  },
  assignedTo: {
    type: String,
    trim: true
  },
}, {
  timestamps: true,
});

const Bug = mongoose.model('Bug', bugSchema);

module.exports = Bug;
