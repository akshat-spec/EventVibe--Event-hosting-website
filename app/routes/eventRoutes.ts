import { Router } from 'express';
import { createEvent, getEvents, getEventById, updateEvent, deleteEvent } from '../controllers/eventController.js';
import { authenticate, authorize } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/', getEvents);
router.get('/:id', getEventById);
router.post('/', authenticate, authorize(['ORGANIZER', 'ADMIN']), createEvent);
router.put('/:id', authenticate, authorize(['ORGANIZER', 'ADMIN']), updateEvent);
router.delete('/:id', authenticate, authorize(['ORGANIZER', 'ADMIN']), deleteEvent);

export default router;
