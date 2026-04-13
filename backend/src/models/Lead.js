const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    phone: {
      type: String,
      required: [true, 'Phone is required'],
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: null,
    },
    intent: {
      type: String,
      enum: ['buy', 'rent', 'explore', 'unknown'],
      default: 'unknown',
    },
    budget: {
      type: String,
      default: null,
    },
    bedrooms: {
      type: String,
      default: null,
    },
    propertyAddress: {
      type: String,
      default: null,
    },
    message: {
      type: String,
      default: null,
    },
    sessionId: {
      type: String,
      required: true,
      index: true,
    },
    source: {
      type: String,
      enum: ['chatbot', 'contact_form'],
      default: 'chatbot',
    },
    page: {
      type: String,
      default: '/',
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'closed', 'not_interested'],
      default: 'new',
    },
    agentNotes: {
      type: String,
      default: '',
    },
    whatsappSent: {
      type: Boolean,
      default: false,
    },
    whatsappSentAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

leadSchema.index({ status: 1, createdAt: -1 });
leadSchema.index({ createdAt: -1 });

leadSchema.virtual('formattedDate').get(function () {
  return this.createdAt.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
});

module.exports = mongoose.model('Lead', leadSchema);
