import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  serviceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Service',
    required: [true, 'Service ID is required'],
  },

  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Customer ID is required'],
  },

  providerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Provider ID is required'],
  },

  date: {
    type: String,
    required: [true, 'Date is required'],
  },

  startTime: {
    type: String,
    required: [true, 'Start time is required'],
  },

  endTime: {
    type: String,
    required: [true, 'End time is required'],
  },

  totalPrice: {
    type: Number,
    required: [true, 'Total price is required'],
    min: [0, 'Price cannot be negative'],
  },

  customerName: {
    type: String,
    required: [true, 'Customer name is required'],
  },

  customerEmail: {
    type: String,
    required: [true, 'Customer email is required'],
  },

  customerPhone: {
    type: String,
    default: '',
    validate: {
      validator: function (v) {
        return (
          v === '' ||
          /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(v)
        );
      },
      message: 'Please enter a valid phone number',
    },
  },

  specialRequests: {
    type: String,
    default: '',
    maxlength: [300, 'Special requests cannot exceed 300 characters'],
  },

  status: {
    type: String,
    enum: {
      values: ['confirmed', 'cancelled', 'completed'],
      message: '{VALUE} is not a valid status',
    },
    default: 'confirmed',
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Indexes for performance
bookingSchema.index({ customerId: 1, date: -1 });
bookingSchema.index({ providerId: 1, date: -1, status: 1 });
bookingSchema.index({ date: 1, status: 1 });

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;
