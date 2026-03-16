import express from 'express';
import * as serviceController from '../controllers/serviceController.js';
import { authMiddleware, adminMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/', serviceController.getAllServices);
router.get('/:id', serviceController.getServiceById);

// Admin routes
router.post('/', adminMiddleware, serviceController.createService);
router.put('/:id', adminMiddleware, serviceController.updateService);
router.delete('/:id', adminMiddleware, serviceController.deleteService);

export default router;
