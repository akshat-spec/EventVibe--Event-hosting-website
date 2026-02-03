export const renderEvents = async () => {
    const app = document.getElementById('app');

    const dummyEvents = [
        {
            id: 'ai-summit',
            title: 'Applied AI & ML Summit',
            location: 'Bangalore Tech Park',
            date: '2026-05-10',
            category: 'Tech',
            price: '1,200',
            description: 'Explore the frontiers of artificial intelligence with practical workshops and keynotes.',
            image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800'
        },
        {
            id: 'edm-night',
            title: 'Neon Pulse: EDM Live',
            location: 'Pune Skyline Arena',
            date: '2026-06-02',
            category: 'Music',
            price: '850',
            description: 'An immersive audio-visual journey through the best of electronic dance music.',
            image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800'
        },
        {
            id: 'leadership-meet',
            title: 'Executive Leadership Meet',
            location: 'Gurgaon Business District',
            date: '2026-07-18',
            category: 'Corporate',
            price: '2,500',
            description: 'High-level networking and strategic sessions for modern business leaders.',
            image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800'
        },
        {
            id: 'creative-workshop',
            title: 'Digital Arts Workshop',
            location: 'Online',
            date: '2026-08-05',
            category: 'Creative',
            price: 'Free',
            description: 'Master the tools of digital creation in this intensive 3-day online workshop.',
            image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800'
        }
    ];

    app.innerHTML = `
        <section style="padding: 140px 0 100px;">
            <div class="container">
                <!-- Header -->
                <div style="margin-bottom: var(--space-3xl);">
                    <span class="badge badge-date">Discovery</span>
                    <h1 class="mt-sm" style="font-size: 3rem;">Find Your Next Experience</h1>
                    <p class="text-muted" style="font-size: 1.125rem; max-width: 600px;">Browse through handpicked events from industry-leading organizers.</p>
                </div>

                <!-- Search & Filters Container -->
                <div style="display: flex; flex-direction: column; gap: var(--space-xl); margin-bottom: var(--space-4xl);">
                    
                    <!-- Search Bar -->
                    <div style="position: relative; max-width: 800px;">
                        <input type="text" class="form-input" style="padding: 1.25rem 1.5rem 1.25rem 3.5rem; border-radius: var(--radius-lg); font-size: 1.1rem;" placeholder="Search by name, location, or keyword...">
                        <div style="position: absolute; left: 1.25rem; top: 50%; transform: translateY(-50%); color: var(--text-muted); font-size: 1.5rem;">🔍</div>
                    </div>

                    <!-- Filter Bar -->
                    <div style="display: flex; gap: var(--space-md); flex-wrap: wrap; align-items: center;">
                        <span style="font-weight: 600; color: var(--text-main); font-size: 0.875rem;">Filters:</span>
                        <button class="btn btn-outline active" style="padding: 0.5rem 1.25rem; border-radius: var(--radius-full); font-size: 0.875rem;">All</button>
                        <button class="btn btn-ghost" style="padding: 0.5rem 1.25rem; border-radius: var(--radius-full); font-size: 0.875rem;">Tech</button>
                        <button class="btn btn-ghost" style="padding: 0.5rem 1.25rem; border-radius: var(--radius-full); font-size: 0.875rem;">Music</button>
                        <button class="btn btn-ghost" style="padding: 0.5rem 1.25rem; border-radius: var(--radius-full); font-size: 0.875rem;">Corporate</button>
                        <button class="btn btn-ghost" style="padding: 0.5rem 1.25rem; border-radius: var(--radius-full); font-size: 0.875rem;">Creative</button>
                        
                        <div style="margin-left: auto;">
                            <select class="form-input" style="padding: 0.5rem 1rem; border-radius: var(--radius-md); font-size: 0.875rem;">
                                <option>Sort by: Newest</option>
                                <option>Sort by: Date</option>
                                <option>Sort by: Price (Low to High)</option>
                                <option>Sort by: Price (High to Low)</option>
                            </select>
                        </div>
                    </div>
                </div>

                <!-- Events Grid -->
                <div class="event-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: var(--space-xl);">
                    ${dummyEvents.map(event => `
                        <div class="card fade-in">
                            <div style="position: relative;">
                                <img src="${event.image}" class="card-img" alt="${event.title}" style="height: 220px;">
                                <div style="position: absolute; top: var(--space-md); right: var(--space-md);">
                                    <span class="badge" style="background: rgba(15, 23, 42, 0.8); color: white; backdrop-filter: blur(4px);">${event.category}</span>
                                </div>
                            </div>
                            <div class="card-content">
                                <div style="display: flex; gap: var(--space-sm); margin-bottom: var(--space-md);">
                                    <span class="badge badge-date">${new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                </div>
                                <h3 style="font-size: 1.35rem; margin-bottom: var(--space-sm);">${event.title}</h3>
                                <p class="text-muted" style="font-size: 0.9375rem; margin-bottom: var(--space-lg); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${event.description}</p>
                                
                                <div style="display: flex; align-items: center; gap: var(--space-sm); color: var(--text-muted); font-size: 0.875rem; margin-bottom: var(--space-lg);">
                                    <span>📍 ${event.location}</span>
                                </div>

                                <div style="display: flex; justify-content: space-between; align-items: center; padding-top: var(--space-lg); border-top: 1px solid var(--border);">
                                    <span style="font-weight: 700; font-size: 1.125rem;">${event.price === 'Free' ? 'Free' : '$' + event.price}</span>
                                    <a href="#event/${event.id}" class="btn btn-primary" style="padding: 0.5rem 1.25rem; font-size: 0.875rem;">View Event</a>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <!-- Pagination -->
                <div style="margin-top: var(--space-4xl); display: flex; justify-content: center; gap: var(--space-sm);">
                    <button class="btn btn-outline" disabled>Previous</button>
                    <button class="btn btn-primary" style="width: 40px; height: 40px; padding: 0;">1</button>
                    <button class="btn btn-outline" style="width: 40px; height: 40px; padding: 0;">2</button>
                    <button class="btn btn-outline" style="width: 40px; height: 40px; padding: 0;">3</button>
                    <button class="btn btn-outline">Next</button>
                </div>
            </div>
        </section>
    `;

    // Initialize Animations
    if (window.gsap) {
        gsap.from('.fade-in', {
            opacity: 0,
            y: 20,
            duration: 0.5,
            stagger: 0.1,
            ease: "power2.out"
        });
    }
};
