import mongoose from 'mongoose';

const slotSchema = new mongoose.Schema({
  startTime: {
    type: String,
    required: true,
    validate: {
      validator: function (v) {
        return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(v);
      },
      message: 'Time must be in HH:MM format',
    },
  },
  endTime: {
    type: String,
    required: true,
    validate: {
      validator: function (v) {
        return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(v);
      },
      message: 'Time must be in HH:MM format',
    },
  },
  isBooked: {
    type: Boolean,
    default: false,
  },
  bookedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    default: null,
  },
  _id: false, // Disable automatic ID for embedded documents
});

const availabilitySchema = new mongoose.Schema({
  providerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Provider ID is required'],
  },

  serviceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Service',
    required: [true, 'Service ID is required'],
  },

  date: {
    type: String,
    required: [true, 'Date is required'],
    validate: {
      validator: function (v) {
        return /^\d{4}-\d{2}-\d{2}$/.test(v);
      },
      message: 'Date must be in YYYY-MM-DD format',
    },
  },

  slots: [slotSchema],

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Compound indexes for performance
availabilitySchema.index({ providerId: 1, date: 1 }, { unique: true });
availabilitySchema.index({ date: 1, 'slots.isBooked': 1 });

const Availability = mongoose.model('Availability', availabilitySchema);
export default Availability;
