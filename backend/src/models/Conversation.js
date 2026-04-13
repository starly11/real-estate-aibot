const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['bot', 'user'],
    required: true,
  },
  text: {
    type: String,
    required: true,
    maxlength: [2000, 'Message too long'],
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  isQuickReply: {
    type: Boolean,
    default: false,
  },
});

const conversationSchema = new mongoose.Schema(
  {
    sessionId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    messages: [messageSchema],
    stage: {
      type: String,
      enum: ['greeting', 'intent', 'budget', 'bedrooms', 'capture', 'completed', 'freeform'],
      default: 'greeting',
    },
    collectedData: {
      intent: String,
      budget: String,
      bedrooms: String,
      propertyAddress: String,
      propertyDetails: {
        type: mongoose.Schema.Types.Mixed,
        default: null,
      },
      leadCaptured: {
        type: Boolean,
        default: false,
      },
      leadAcknowledged: {
        type: Boolean,
        default: false,
      },
    },
    leadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lead',
      default: null,
    },
    userAgent: String,
    page: String,
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model('Conversation', conversationSchema);
