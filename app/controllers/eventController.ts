import { Request, Response } from 'express';
import prisma from '../prisma/prismaClient.js';

export const createEvent = async (req: Request, res: Response) => {
    try {
        const { title, description, date, location, price, capacity, image } = req.body;
        const organizerId = (req as any).user.userId;

        const event = await prisma.event.create({
            data: {
                title,
                description,
                date: new Date(date),
                location,
                price: parseFloat(price),
                capacity: parseInt(capacity),
                image,
                organizerId
            }
        });

        res.status(201).json(event);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const getEvents = async (req: Request, res: Response) => {
    try {
        const { search, location } = req.query;
        const events = await prisma.event.findMany({
            where: {
                AND: [
                    search ? { title: { contains: String(search) } } : {},
                    location ? { location: { contains: String(location) } } : {}
                ]
            },
            include: { organizer: { select: { name: true } } }
        });
        res.json(events);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const getEventById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const event = await prisma.event.findUnique({
            where: { id },
            include: { organizer: { select: { name: true } }, _count: { select: { bookings: true } } }
        });
        if (!event) return res.status(404).json({ error: 'Event not found' });
        res.json(event);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const updateEvent = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { title, description, date, location, price, capacity, image } = req.body;
        const userId = (req as any).user.userId;

        const event = await prisma.event.findUnique({ where: { id } });
        if (!event) return res.status(404).json({ error: 'Event not found' });
        if (event.organizerId !== userId) return res.status(403).json({ error: 'Unauthorized' });

        const updatedEvent = await prisma.event.update({
            where: { id },
            data: { title, description, date: date ? new Date(date) : undefined, location, price, capacity, image }
        });
        res.json(updatedEvent);
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const deleteEvent = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const userId = (req as any).user.userId;

        const event = await prisma.event.findUnique({ where: { id } });
        if (!event) return res.status(404).json({ error: 'Event not found' });
        if (event.organizerId !== userId) return res.status(403).json({ error: 'Unauthorized' });

        await prisma.event.delete({ where: { id } });
        res.json({ message: 'Event deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
