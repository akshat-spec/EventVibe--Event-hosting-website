import { events } from '../api.js';

export const renderHome = async () => {
    const app = document.getElementById('app');

    // Dummy events for demonstration
    const dummyEvents = [
        {
            id: 'tech-summit',
            title: 'Global Tech Summit 2026',
            location: 'Bangalore Innovation Center',
            date: '2026-05-12',
            description: 'Join industry leaders for the most influential technology event of the year.',
            price: '1,499',
            image: 'https://images.unsplash.com/photo-1540575861501-7c0f110f6f21?auto=format&fit=crop&w=1200'
        },
        {
            id: 'design-week',
            title: 'Modern Design Week',
            location: 'Mumbai Art District',
            date: '2026-06-18',
            description: 'A celebration of modern aesthetics, functional design, and creative minds.',
            price: '899',
            image: 'https://images.unsplash.com/photo-1558403194-611308249627?auto=format&fit=crop&w=1200'
        },
        {
            id: 'startup-expo',
            title: 'Startup Expo 2026',
            location: 'Delhi Convention Hall',
            date: '2026-07-25',
            description: 'The ultimate networking event for founders, investors, and innovators.',
            price: '499',
            image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200'
        }
    ];

    app.innerHTML = `
        <!-- Hero Section -->
        <section class="hero-section" style="padding: 160px 0 100px; background: linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%);">
            <div class="container">
                <div style="display: flex; align-items: center; gap: var(--space-3xl);">
                    <div style="flex: 1.2;">
                        <div class="fade-in" style="margin-bottom: var(--space-lg);">
                            <span class="badge badge-date">Trusted by 500+ Enterprises</span>
                        </div>
                        <h1 class="fade-in" style="margin-bottom: var(--space-lg); line-height: 1.1;">
                            Elevate Your <span style="color: var(--accent);">Events</span> to <br>Enterprise Standards.
                        </h1>
                        <p class="fade-in text-muted" style="font-size: 1.25rem; max-width: 580px; margin-bottom: var(--space-2xl);">
                            The all-in-one platform to create, manage, and scale high-impact events with effortless precision and premium aesthetics.
                        </p>
                        <div class="fade-in" style="display: flex; gap: var(--space-md);">
                            <a href="#host" class="btn btn-primary" style="padding: 1rem 2rem; font-size: 1rem;">Create Event</a>
                            <a href="#events" class="btn btn-outline" style="padding: 1rem 2rem; font-size: 1rem;">Explore Events</a>
                        </div>
                    </div>
                    <div style="flex: 0.8;" class="fade-in">
                        <img src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1000" 
                             style="width: 100%; border-radius: var(--radius-lg); shadow: var(--shadow-xl); transform: perspective(1000px) rotateY(-5deg);">
                    </div>
                </div>
            </div>
        </section>

        <!-- Metrics / Trust Badges -->
        <section style="padding: var(--space-2xl) 0; border-bottom: 1px solid var(--border);">
            <div class="container">
                <div style="display: flex; justify-content: space-between; align-items: center; opacity: 0.5;">
                    <span style="font-weight: 800; font-size: 1.5rem; filter: grayscale(1);">GOOGLE</span>
                    <span style="font-weight: 800; font-size: 1.5rem; filter: grayscale(1);">MICROSOFT</span>
                    <span style="font-weight: 800; font-size: 1.5rem; filter: grayscale(1);">META</span>
                    <span style="font-weight: 800; font-size: 1.5rem; filter: grayscale(1);">ADOBE</span>
                    <span style="font-weight: 800; font-size: 1.5rem; filter: grayscale(1);">ADIDAS</span>
                </div>
            </div>
        </section>

        <!-- Featured Events -->
        <section id="events">
            <div class="container">
                <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: var(--space-3xl);">
                    <div>
                        <span class="badge badge-date">Discover</span>
                        <h2 class="mt-sm">Featured Events</h2>
                    </div>
                    <a href="#events" class="btn btn-ghost">View All Events →</a>
                </div>
                <div class="event-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(380px, 1fr)); gap: var(--space-xl);">
                    ${dummyEvents.map(event => `
                        <div class="card fade-in">
                            <img src="${event.image}" class="card-img" alt="${event.title}">
                            <div class="card-content">
                                <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-md);">
                                    <span class="badge badge-date">${new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                                    <span class="text-muted" style="font-size: 0.875rem;">${event.location}</span>
                                </div>
                                <h3 style="font-size: 1.5rem; margin-bottom: var(--space-sm);">${event.title}</h3>
                                <p class="text-muted" style="margin-bottom: var(--space-lg); font-size: 0.9375rem;">${event.description}</p>
                                <div style="display: flex; justify-content: space-between; align-items: center;">
                                    <span style="font-weight: 700; font-size: 1.25rem;">$${event.price}</span>
                                    <a href="#event/${event.id}" class="btn btn-outline" style="padding: 0.5rem 1.25rem;">Register Now</a>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>

        <!-- How it Works -->
        <section style="background: var(--primary); color: white;">
            <div class="container text-center">
                <span class="badge" style="background: rgba(255,255,255,0.1); color: white;">The Process</span>
                <h2 style="color: white; margin-top: var(--space-md); margin-bottom: var(--space-3xl);">Seamless Event Lifecycle</h2>
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-3xl);">
                    <div class="fade-in">
                        <div style="font-size: 3rem; margin-bottom: var(--space-lg);">01</div>
                        <h3 style="color: white; margin-bottom: var(--space-md);">Create & Design</h3>
                        <p style="color: var(--text-muted);">Craft your event with our intuitive builder, setting up tickets, schedules, and branding.</p>
                    </div>
                    <div class="fade-in">
                        <div style="font-size: 3rem; margin-bottom: var(--space-lg);">02</div>
                        <h3 style="color: white; margin-bottom: var(--space-md);">Publish & Promote</h3>
                        <p style="color: var(--text-muted);">Launch your event page instantly and leverage our marketing tools to reach your audience.</p>
                    </div>
                    <div class="fade-in">
                        <div style="font-size: 3rem; margin-bottom: var(--space-lg);">03</div>
                        <h3 style="color: white; margin-bottom: var(--space-md);">Analyze & Scale</h3>
                        <p style="color: var(--text-muted);">Get real-time insights into attendance, revenue, and engagement to optimize your next event.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Why Choose Us -->
        <section>
            <div class="container">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-4xl); align-items: center;">
                    <div class="fade-in">
                        <span class="badge badge-date">Enterprise Ready</span>
                        <h2 class="mt-sm" style="margin-bottom: var(--space-lg);">Confidence in Every Click</h2>
                        <p class="text-muted" style="margin-bottom: var(--space-xl); font-size: 1.1rem;">We provide the infrastructure you need to host events of any scale, from intimate workshops to global summits.</p>
                        
                        <div style="display: flex; flex-direction: column; gap: var(--space-lg);">
                            <div style="display: flex; gap: var(--space-md);">
                                <div style="color: var(--accent); font-size: 1.5rem;">✓</div>
                                <div>
                                    <h4 style="margin-bottom: var(--space-xs);">Atomic Booking System</h4>
                                    <p class="text-muted" style="font-size: 0.875rem;">Prevent overbooking with our transactionally safe seat reservation system.</p>
                                </div>
                            </div>
                            <div style="display: flex; gap: var(--space-md);">
                                <div style="color: var(--accent); font-size: 1.5rem;">✓</div>
                                <div>
                                    <h4 style="margin-bottom: var(--space-xs);">Instant QR Ticketing</h4>
                                    <p class="text-muted" style="font-size: 0.875rem;">Fastest check-in experience with secure, unique QR codes for every attendee.</p>
                                </div>
                            </div>
                            <div style="display: flex; gap: var(--space-md);">
                                <div style="color: var(--accent); font-size: 1.5rem;">✓</div>
                                <div>
                                    <h4 style="margin-bottom: var(--space-xs);">Real-time Analytics</h4>
                                    <p class="text-muted" style="font-size: 0.875rem;">Monitor sales and registrations as they happen with professional dashboards.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div style="position: relative;" class="fade-in">
                        <img src="https://images.unsplash.com/photo-1551818255-e6e10975bc17?auto=format&fit=crop&w=1000" 
                             style="width: 100%; border-radius: var(--radius-lg); shadow: var(--shadow-lg);">
                        <div style="position: absolute; bottom: -20px; right: -20px; background: white; padding: var(--space-lg); border-radius: var(--radius-md); shadow: var(--shadow-xl);">
                             <h2 style="color: var(--accent);">99.9%</h2>
                             <p class="text-muted" style="font-size: 0.875rem;">Platform Uptime</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;

    // Initialize Animations
    if (window.gsap) {
        gsap.registerPlugin(ScrollTrigger);
        gsap.utils.toArray('.fade-in').forEach((el) => {
            gsap.from(el, {
                opacity: 0,
                y: 30,
                duration: 0.8,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 90%",
                }
            });
        });
    }
};
