import express from 'express';
import * as bookingController from '../controllers/bookingController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/slots', bookingController.getAvailableSlots);
router.get('/my-bookings', authMiddleware, bookingController.getUserBookings);
router.post('/', authMiddleware, bookingController.createBooking);
router.get('/:id', authMiddleware, bookingController.getBookingById);
router.delete('/:id', authMiddleware, bookingController.cancelBooking);

export default router;
