const mongoose = require('mongoose');

const adLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  adType: {
    type: String,
    enum: ['rewarded'],
    default: 'rewarded'
  },
  viewed: {
    type: Boolean,
    default: false
  },
  completedAt: Date,
  earnedAmount: {
    type: Number,
    default: 0.50
  },
  forVideoCall: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('AdLog', adLogSchema);
