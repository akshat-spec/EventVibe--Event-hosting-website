import { Request, Response } from 'express';
import prisma from '../prisma/prismaClient.js';

export const createBooking = async (req: Request, res: Response) => {
    try {
        const { eventId } = req.body;
        const userId = (req as any).user.userId;

        // Transaction to ensure atomic booking and capacity check
        const result = await prisma.$transaction(async (tx: any) => {
            const event = await tx.event.findUnique({
                where: { id: eventId },
                include: { _count: { select: { bookings: true } } }
            });

            if (!event) throw new Error('Event not found');
            if (event._count.bookings >= event.capacity) throw new Error('Event is fully booked');

            const existingBooking = await tx.booking.findUnique({
                where: { userId_eventId: { userId, eventId } }
            });
            if (existingBooking) throw new Error('Already booked for this event');

            return await tx.booking.create({
                data: { userId, eventId }
            });
        });

        res.status(201).json(result);
    } catch (error: any) {
        res.status(400).json({ error: error.message });
    }
};

export const getUserBookings = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.userId;
        const bookings = await prisma.booking.findMany({
            where: { userId },
            include: { event: true }
        });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const cancelBooking = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const userId = (req as any).user.userId;

        const booking = await prisma.booking.findUnique({ where: { id } });
        if (!booking) return res.status(404).json({ error: 'Booking not found' });
        if (booking.userId !== userId) return res.status(403).json({ error: 'Unauthorized' });

        await prisma.booking.delete({ where: { id } });
        res.json({ message: 'Booking cancelled successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
