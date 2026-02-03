export const renderUserDashboard = async () => {
    const app = document.getElementById('app');

    // Mock user ticket data
    const myTickets = [
        { id: 'EV-8821', name: 'Applied AI & ML Summit 2026', date: 'May 10, 2026', type: 'VIP Experience', status: 'Active', image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=400' },
        { id: 'EV-3310', name: 'TechNexus Hackathon', date: 'June 05, 2026', type: 'General Admission', status: 'Pending', image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400' },
        { id: 'EV-1029', name: 'Design Conf 2025', date: 'Oct 15, 2025', type: 'General Admission', status: 'Completed', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400' }
    ];

    app.innerHTML = `
        <section style="padding: 140px 0 100px; background: #F8FAFC; min-height: 100vh;">
            <div class="container">
                <header style="margin-bottom: var(--space-3xl); display: flex; justify-content: space-between; align-items: flex-end;">
                    <div>
                        <h1 style="font-size: 2.5rem; margin-bottom: var(--space-xs);">My Tickets</h1>
                        <p class="text-muted">Manage your event registrations and upcoming experiences.</p>
                    </div>
                    <div style="display: flex; gap: var(--space-md);">
                        <button class="btn btn-outline" style="padding: 0.75rem 1.25rem;">Past Events</button>
                        <button class="btn btn-primary" style="padding: 0.75rem 1.25rem;">Discover More</button>
                    </div>
                </header>

                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: var(--space-xl);">
                    ${myTickets.map(ticket => `
                        <div class="card fade-in" style="background: white; overflow: hidden; display: flex; flex-direction: column;">
                            <div style="height: 140px; position: relative;">
                                <img src="${ticket.image}" style="width: 100%; height: 100%; object-fit: cover;">
                                <div style="position: absolute; top: 12px; right: 12px;">
                                    <span style="padding: 4px 12px; border-radius: var(--radius-full); font-size: 0.7rem; font-weight: 800; text-transform: uppercase; background: ${ticket.status === 'Active' ? '#D1FAE5' : ticket.status === 'Pending' ? '#FEF3C7' : '#F1F5F9'}; color: ${ticket.status === 'Active' ? '#065F46' : ticket.status === 'Pending' ? '#92400E' : '#64748B'};">
                                        ${ticket.status}
                                    </span>
                                </div>
                            </div>
                            <div style="padding: var(--space-xl); flex: 1; display: flex; flex-direction: column;">
                                <h3 style="font-size: 1.125rem; margin-bottom: 4px; line-height: 1.4;">${ticket.name}</h3>
                                <p class="text-muted" style="font-size: 0.875rem; margin-bottom: var(--space-lg);">📅 ${ticket.date}</p>
                                
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-top: auto; padding-top: var(--space-lg); border-top: 1px solid var(--border);">
                                    <span style="font-size: 0.8125rem; font-weight: 600; color: var(--text-muted);">${ticket.type}</span>
                                    <a href="#ticket/${ticket.id}" class="btn btn-ghost" style="padding: 0.5rem; font-weight: 700; color: var(--accent);">View Ticket →</a>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                ${myTickets.length === 0 ? `
                    <div style="text-align: center; padding: 100px 0;">
                        <span style="font-size: 4rem;">🎟️</span>
                        <h2 style="margin-top: var(--space-lg);">No tickets found</h2>
                        <p class="text-muted">You haven't booked any events yet.</p>
                        <a href="#events" class="btn btn-primary" style="margin-top: var(--space-xl);">Browse Events</a>
                    </div>
                ` : ''}
            </div>
        </section>
    `;

    if (window.gsap) {
        gsap.from('.fade-in', { opacity: 0, y: 20, duration: 0.6, stagger: 0.1 });
    }
};
