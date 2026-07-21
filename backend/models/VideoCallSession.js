const mongoose = require('mongoose');

const videoCallSessionSchema = new mongoose.Schema({
  caller: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  receiver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  status: {
    type: String,
    enum: ['pending', 'active', 'ended'],
    default: 'pending'
  },
  callerWatchedAd: {
    type: Boolean,
    default: false
  },
  receiverWatchedAd: {
    type: Boolean,
    default: false
  },
  duration: Number,
  startedAt: Date,
  endedAt: Date,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('VideoCallSession', videoCallSessionSchema);
