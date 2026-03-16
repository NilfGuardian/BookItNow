import express from 'express';
import * as adminController from '../controllers/adminController.js';
import { adminMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(adminMiddleware);

router.get('/bookings', adminController.getAllBookings);
router.delete('/bookings/:id', adminController.adminCancelBooking);
router.get('/stats', adminController.getAdminStats);

export default router;
