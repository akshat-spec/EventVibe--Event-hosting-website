import { Router } from 'express';
import { createBooking, getUserBookings, cancelBooking } from '../controllers/bookingController';
import { authenticate } from '../middlewares/authMiddleware';

const router = Router();

router.use(authenticate); // All booking routes require authentication

router.post('/', createBooking);
router.get('/my-bookings', getUserBookings);
router.delete('/:id', cancelBooking);

export default router;
