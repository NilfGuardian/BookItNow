import Booking from '../models/Booking.js';
import Availability from '../models/Availability.js';
import Service from '../models/Service.js';

export const getAvailableSlots = async (req, res, next) => {
  try {
    const { serviceId, date } = req.query;

    if (!serviceId || !date) {
      return res.status(400).json({
        success: false,
        message: 'Service ID and date are required',
      });
    }

    // Get the service to check duration
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    // Find availability for this date (using a default admin provider ID)
    // In a real app, you'd have multiple providers/studios
    const availability = await Availability.findOne({
      serviceId,
      date,
    });

    if (!availability) {
      return res.status(200).json({
        success: true,
        slots: [],
      });
    }

    // Return available slots
    const availableSlots = availability.slots.filter((slot) => !slot.isBooked);

    res.status(200).json({
      success: true,
      slots: availableSlots,
      serviceDuration: service.duration,
    });
  } catch (error) {
    next(error);
  }
};

export const createBooking = async (req, res, next) => {
  try {
    const { serviceId, date, startTime, customerName, customerEmail, customerPhone, specialRequests } = req.body;

    // Validation
    if (!serviceId || !date || !startTime || !customerName || !customerEmail) {
      return res.status(400).json({
        success: false,
        message: 'Service ID, date, start time, customer name, and email are required',
      });
    }

    // Get service details
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    // Calculate end time
    const [hours, mins] = startTime.split(':').map(Number);
    let totalMinutes = hours * 60 + mins + service.duration;
    const endHours = Math.floor(totalMinutes / 60);
    const endMins = totalMinutes % 60;
    const endTime = `${String(endHours).padStart(2, '0')}:${String(endMins).padStart(2, '0')}`;

    // Find availability and update atomically (prevent double-booking)
    const availability = await Availability.findOneAndUpdate(
      {
        serviceId,
        date,
        slots: {
          $elemMatch: {
            startTime,
            isBooked: false,
          },
        },
      },
      {
        $set: {
          'slots.$.isBooked': true,
          'slots.$.bookedBy': req.user._id,
        },
      },
      { new: true }
    );

    if (!availability) {
      return res.status(409).json({
        success: false,
        message: 'Time slot is no longer available. Please select another time.',
      });
    }

    // Create booking
    const booking = new Booking({
      serviceId,
      customerId: req.user._id,
      providerId: availability.providerId,
      date,
      startTime,
      endTime,
      totalPrice: service.price,
      customerName,
      customerEmail,
      customerPhone: customerPhone || '',
      specialRequests: specialRequests || '',
    });

    await booking.save();

    // Update availability with booking ID
    await Availability.updateOne(
      {
        serviceId,
        date,
        'slots.startTime': startTime,
      },
      {
        $set: {
          'slots.$.bookingId': booking._id,
        },
      }
    );

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking,
    });
  } catch (error) {
    next(error);
  }
};

export const getUserBookings = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const skip = (page - 1) * limit;

    const bookings = await Booking.find({ customerId: req.user._id })
      .populate('serviceId', 'name description duration price category')
      .sort({ date: -1, startTime: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Booking.countDocuments({ customerId: req.user._id });

    res.status(200).json({
      success: true,
      bookings,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getBookingById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id).populate('serviceId');

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Check if user owns this booking
    if (booking.customerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    next(error);
  }
};

export const cancelBooking = async (req, res, next) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Check authorization
    if (booking.customerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    // Update booking status
    booking.status = 'cancelled';
    await booking.save();

    // Free up the availability slot
    await Availability.updateOne(
      {
        providerId: booking.providerId,
        serviceId: booking.serviceId,
        date: booking.date,
      },
      {
        $set: {
          'slots.$[elem].isBooked': false,
          'slots.$[elem].bookedBy': null,
          'slots.$[elem].bookingId': null,
        },
      },
      {
        arrayFilters: [{ 'elem.startTime': booking.startTime }],
      }
    );

    res.status(200).json({
      success: true,
      message: 'Booking cancelled successfully',
      booking,
    });
  } catch (error) {
    next(error);
  }
};
