import prisma from './prisma/prismaClient.js';

const events = [
    {
        title: "Neon Nights Music Festival",
        description: "Experience the ultimate electronic music experience under the stars. 3 stages, 20+ artists, and immersive visual installations.",
        date: new Date('2026-06-15'),
        location: "Silverstone Arena, London",
        price: 89.99,
        capacity: 5000,
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200"
    },
    {
        title: "Tech Frontier Summit 2026",
        description: "Join industry leaders to explore the future of AI, Quantum Computing, and Sustainable Tech. Networking gala included.",
        date: new Date('2026-04-20'),
        location: "Innovation Hub, San Francisco",
        price: 299.00,
        capacity: 1000,
        image: "https://images.unsplash.com/photo-1540575861501-7ad060e39fe5?auto=format&fit=crop&w=1200"
    },
    {
        title: "Gourmet Gala Dinner",
        description: "An exclusive 7-course tasting menu prepared by world-renowned Michelin star chefs. A night for the senses.",
        date: new Date('2026-03-10'),
        location: "The Ritz Pavilion, Paris",
        price: 450.00,
        capacity: 150,
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200"
    },
    {
        title: "Underground Jazz Session",
        description: "Discover the hidden gems of the local jazz scene in an intimate, speakeasy setting. Limited capacity.",
        date: new Date('2026-02-28'),
        location: "Blue Note Cellar, NYC",
        price: 25.00,
        capacity: 50,
        image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1200"
    },
    {
        title: "Extreme Moto X-Games",
        description: "Adrenaline-fueled stunts and high-speed racing. Witness the bravest riders push the limits of physics.",
        date: new Date('2026-07-05'),
        location: "X-Stadium, Tokyo",
        price: 55.00,
        capacity: 12000,
        image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1200"
    }
];

async function seed() {
    console.log('🌱 Seeding exciting event data...');

    // Create a dummy organizer if not exists
    const organizer = await prisma.user.upsert({
        where: { email: 'akshat@example.com' },
        update: {},
        create: {
            email: 'akshat@example.com',
            name: 'Akshat Saraswat',
            password: 'hashed_password_placeholder', // Not used for browsing
            role: 'ORGANIZER'
        }
    });

    for (const event of events) {
        await prisma.event.create({
            data: {
                ...event,
                organizerId: organizer.id
            }
        });
    }

    console.log('✅ Successfully seeded dummy events.');
}

seed()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
