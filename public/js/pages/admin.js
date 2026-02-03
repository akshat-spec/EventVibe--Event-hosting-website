export const renderAdmin = async () => {
    const app = document.getElementById('app');

    // Dummy data for the management table
    const managedEvents = [
        { id: 1, name: 'AI Summit 2026', category: 'Tech', date: 'May 10, 2026', status: 'Active', revenue: '$12,400' },
        { id: 2, name: 'EDM Pulse', category: 'Music', date: 'June 02, 2026', status: 'Draft', revenue: '$0' },
        { id: 3, name: 'BizConnect Meet', category: 'Corporate', date: 'July 18, 2026', status: 'Completed', revenue: '$8,200' },
        { id: 4, name: 'Design Workshop', category: 'Creative', date: 'Aug 05, 2026', status: 'Active', revenue: '$3,100' }
    ];

    app.innerHTML = `
        <div style="display: flex; min-height: 100vh; background: #F8FAFC; padding-top: 80px;">
            <!-- Sidebar -->
            <aside style="width: 260px; background: white; border-right: 1px solid var(--border); padding: var(--space-xl) var(--space-md); position: sticky; top: 80px; height: calc(100vh - 80px);">
                <div style="margin-bottom: var(--space-2xl); padding: 0 var(--space-md);">
                    <h4 style="color: var(--text-muted); text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.1em; margin-bottom: var(--space-md);">Menu</h4>
                    <nav style="display: flex; flex-direction: column; gap: var(--space-xs);">
                        <a href="#admin" class="btn btn-ghost" style="justify-content: flex-start; background: rgba(99, 102, 241, 0.08); color: var(--accent);">
                            <span style="margin-right: 12px;">📊</span> Dashboard
                        </a>
                        <a href="#admin/events" class="btn btn-ghost" style="justify-content: flex-start; color: var(--text-muted);">
                            <span style="margin-right: 12px;">📅</span> My Events
                        </a>
                        <a href="#admin/tickets" class="btn btn-ghost" style="justify-content: flex-start; color: var(--text-muted);">
                            <span style="margin-right: 12px;">🎫</span> Tickets Sold
                        </a>
                        <a href="#admin/finance" class="btn btn-ghost" style="justify-content: flex-start; color: var(--text-muted);">
                            <span style="margin-right: 12px;">💰</span> Revenue
                        </a>
                    </nav>
                </div>
                
                <div style="padding: 0 var(--space-md);">
                    <h4 style="color: var(--text-muted); text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.1em; margin-bottom: var(--space-md);">Settings</h4>
                    <nav style="display: flex; flex-direction: column; gap: var(--space-xs);">
                        <a href="#admin/profile" class="btn btn-ghost" style="justify-content: flex-start; color: var(--text-muted);">
                            <span style="margin-right: 12px;">👤</span> Profile
                        </a>
                        <button onclick="logoutUser()" class="btn btn-ghost" style="justify-content: flex-start; color: var(--cta);">
                            <span style="margin-right: 12px;">🚪</span> Logout
                        </button>
                    </nav>
                </div>
            </aside>

            <!-- Main Content -->
            <main style="flex: 1; padding: var(--space-3xl);">
                <header style="margin-bottom: var(--space-4xl); display: flex; justify-content: space-between; align-items: flex-end;">
                    <div>
                        <h1 style="font-size: 2rem; margin-bottom: var(--space-xs);">Control Center</h1>
                        <p class="text-muted">Welcome back, Sarah. Here's what's happening today.</p>
                    </div>
                    <a href="#host" class="btn btn-primary" style="padding: 0.75rem 1.5rem;">+ Create New Event</a>
                </header>

                <!-- Stats Grid -->
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-xl); margin-bottom: var(--space-4xl);">
                    <div class="card fade-in" style="padding: var(--space-xl);">
                        <span class="text-muted" style="font-size: 0.875rem; font-weight: 600;">Active Events</span>
                        <div style="display: flex; align-items: baseline; gap: var(--space-sm); margin-top: var(--space-sm);">
                            <h2 style="font-size: 2.5rem; margin-bottom: 0;">12</h2>
                            <span style="color: #059669; font-size: 0.875rem; font-weight: 700;">+2 this week</span>
                        </div>
                    </div>
                    <div class="card fade-in" style="padding: var(--space-xl);">
                        <span class="text-muted" style="font-size: 0.875rem; font-weight: 600;">Total Attendees</span>
                        <div style="display: flex; align-items: baseline; gap: var(--space-sm); margin-top: var(--space-sm);">
                            <h2 style="font-size: 2.5rem; margin-bottom: 0;">2,840</h2>
                            <span style="color: #059669; font-size: 0.875rem; font-weight: 700;">+15% ↑</span>
                        </div>
                    </div>
                    <div class="card fade-in" style="padding: var(--space-xl);">
                        <span class="text-muted" style="font-size: 0.875rem; font-weight: 600;">Gross Revenue</span>
                        <div style="display: flex; align-items: baseline; gap: var(--space-sm); margin-top: var(--space-sm);">
                            <h2 style="font-size: 2.5rem; margin-bottom: 0;">$42.8k</h2>
                            <span style="color: #059669; font-size: 0.875rem; font-weight: 700;">+22% ↑</span>
                        </div>
                    </div>
                </div>

                <!-- Recent Activity Table -->
                <div class="card fade-in" style="overflow: hidden;">
                    <div style="padding: var(--space-lg) var(--space-xl); border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
                        <h3 style="font-size: 1.25rem;">Managed Events</h3>
                        <button class="btn btn-ghost" style="font-size: 0.875rem;">View All →</button>
                    </div>
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; text-align: left;">
                            <thead>
                                <tr style="background: rgba(0,0,0,0.02); color: var(--text-muted); font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.05em;">
                                    <th style="padding: 1.25rem var(--space-xl); font-weight: 600;">Event Name</th>
                                    <th style="padding: 1.25rem var(--space-xl); font-weight: 600;">Category</th>
                                    <th style="padding: 1.25rem var(--space-xl); font-weight: 600;">Date</th>
                                    <th style="padding: 1.25rem var(--space-xl); font-weight: 600;">Status</th>
                                    <th style="padding: 1.25rem var(--space-xl); font-weight: 600;">Revenue</th>
                                    <th style="padding: 1.25rem var(--space-xl); font-weight: 600;">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${managedEvents.map(event => `
                                    <tr style="border-bottom: 1px solid var(--border); transition: background 0.2s;" onmouseover="this.style.background='rgba(99, 102, 241, 0.02)'" onmouseout="this.style.background='transparent'">
                                        <td style="padding: 1.25rem var(--space-xl); font-weight: 600;">${event.name}</td>
                                        <td style="padding: 1.25rem var(--space-xl); color: var(--text-muted);">${event.category}</td>
                                        <td style="padding: 1.25rem var(--space-xl);">${event.date}</td>
                                        <td style="padding: 1.25rem var(--space-xl);">
                                            <span style="padding: 0.25rem 0.75rem; border-radius: var(--radius-full); font-size: 0.75rem; font-weight: 700; background: ${event.status === 'Active' ? '#D1FAE5' : event.status === 'Draft' ? '#F3F4F6' : '#E0E7FF'
        }; color: ${event.status === 'Active' ? '#065F46' : event.status === 'Draft' ? '#374151' : '#3730A3'
        };">
                                                ${event.status}
                                            </span>
                                        </td>
                                        <td style="padding: 1.25rem var(--space-xl); font-weight: 700;">${event.revenue}</td>
                                        <td style="padding: 1.25rem var(--space-xl);">
                                            <button class="btn btn-ghost" style="padding: 0.5rem; font-size: 1.2rem;">⚙️</button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    `;

    // Initialize Animations
    if (window.gsap) {
        gsap.from('.fade-in', {
            opacity: 0,
            y: 20,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out"
        });
    }
};
