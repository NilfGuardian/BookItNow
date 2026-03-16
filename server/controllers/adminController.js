import Booking from '../models/Booking.js';
import Availability from '../models/Availability.js';

export const getAllBookings = async (req, res, next) => {
  try {
    const { status, date, page = 1, limit = 10 } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (date) filter.date = date;

    const skip = (page - 1) * limit;

    const bookings = await Booking.find(filter)
      .populate('serviceId', 'name')
      .populate('customerId', 'name email')
      .sort({ date: -1, startTime: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Booking.countDocuments(filter);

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

export const adminCancelBooking = async (req, res, next) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Update booking status
    booking.status = 'cancelled';
    await booking.save();

    // Free up the availability slot
    await Availability.findByIdAndUpdate(
      booking.providerId,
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
      message: 'Booking cancelled by admin',
      booking,
    });
  } catch (error) {
    next(error);
  }
};

export const getAdminStats = async (req, res, next) => {
  try {
    const totalBookings = await Booking.countDocuments();
    const confirmedBookings = await Booking.countDocuments({ status: 'confirmed' });
    const cancelledBookings = await Booking.countDocuments({ status: 'cancelled' });
    const todayBookings = await Booking.countDocuments({
      date: new Date().toISOString().split('T')[0],
    });

    res.status(200).json({
      success: true,
      stats: {
        totalBookings,
        confirmedBookings,
        cancelledBookings,
        todayBookings,
      },
    });
  } catch (error) {
    next(error);
  }
};
