export const renderDetails = async () => {
    const hash = window.location.hash.split('/');
    const eventId = hash[1] || 'ai-summit';
    const app = document.getElementById('app');

    // Content mapping for different event IDs (simulating dynamic data)
    const eventsData = {
        'ai-summit': {
            title: 'Applied AI & ML Summit 2026',
            description: 'The Applied AI & ML Summit is the premier gathering for innovators, researchers, and industry leaders shaping the future of artificial intelligence. Engage in high-level discussions, attend hands-on workshops, and network with the minds behind the latest breakthroughs.',
            date: 'May 10, 2026',
            time: '09:00 AM – 06:00 PM',
            location: 'Bangalore Tech Park, Innovation Hall',
            speakers: [
                { name: 'Dr. Sarah Chen', role: 'Head of AI, DeepMind', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?fit=crop&w=150&h=150' },
                { name: 'Marcus Thorne', role: 'Chief Scientist, OpenAI', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=150&h=150' }
            ],
            agenda: [
                { time: '09:00 AM', activity: 'Opening Keynote: The Future of AGI' },
                { time: '11:00 AM', activity: 'Panel: Ethics in Generative AI' },
                { time: '01:00 PM', activity: 'Networking Lunch' },
                { time: '02:30 PM', activity: 'Workshop: Scaling LLMs in Production' }
            ],
            tickets: [
                { id: 't1', type: 'General Admission', price: 1200, balance: 45, perks: ['Full Access', 'Digital Certificate'] },
                { id: 't2', type: 'VIP Experience', price: 2500, balance: 12, perks: ['Front Row Seating', 'VIP Lounge', 'Networking Dinner'] },
                { id: 't3', type: 'Student Pass', price: 600, balance: 0, perks: ['Access to Keynotes', 'Digital Materials'] }
            ],
            image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1400',
            attendees: '1,240+ Registered'
        }
    };

    const event = eventsData[eventId] || eventsData['ai-summit'];

    app.innerHTML = `
        <article style="background: #F8FAFC; min-height: 100vh;">
            <!-- Event Hero Banner -->
            <div style="position: relative; height: 450px; overflow: hidden; background: var(--primary);">
                <img src="${event.image}" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.5;">
                <div style="position: absolute; inset: 0; background: linear-gradient(to top, var(--primary) 10%, transparent 100%);"></div>
                
                <div class="container" style="position: absolute; bottom: var(--space-3xl); left: 0; right: 0;">
                    <div class="fade-in" style="max-width: 800px;">
                        <span class="badge" style="background: var(--accent); color: white; margin-bottom: var(--space-md); border: none;">${event.attendees}</span>
                        <h1 style="color: white; font-size: 3.5rem; margin-bottom: var(--space-md); letter-spacing: -0.04em;">${event.title}</h1>
                        <div style="display: flex; gap: var(--space-xl); color: rgba(255,255,255,0.8); font-weight: 500; font-size: 1rem;">
                            <span>📅 ${event.date}</span>
                            <span>⏰ ${event.time}</span>
                            <span>📍 ${event.location}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Main Content Container -->
            <div class="container" style="padding: var(--space-4xl) 0;">
                <div style="display: grid; grid-template-columns: 1.5fr 1fr; gap: var(--space-4xl); align-items: start;">
                    
                    <!-- Content Area -->
                    <div class="fade-in">
                        <div class="card" style="padding: var(--space-3xl); background: white; margin-bottom: var(--space-3xl);">
                            <h2 style="margin-bottom: var(--space-lg);">About Event</h2>
                            <p class="text-muted" style="font-size: 1.125rem; line-height: 1.8; color: #475569;">${event.description}</p>
                        </div>

                        <div class="card" style="padding: var(--space-3xl); background: white; margin-bottom: var(--space-3xl);">
                            <h2 style="margin-bottom: var(--space-xl);">Event Agenda</h2>
                            <div style="display: flex; flex-direction: column; gap: var(--space-md);">
                                ${event.agenda.map(item => `
                                    <div style="display: flex; padding: var(--space-lg); background: #F8FAFC; border-radius: var(--radius-md); border-left: 4px solid var(--accent);">
                                        <div style="width: 120px; font-weight: 700; color: var(--accent);">${item.time}</div>
                                        <div style="font-weight: 600; color: var(--primary);">${item.activity}</div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>

                        <div class="card" style="padding: var(--space-3xl); background: white;">
                            <h2 style="margin-bottom: var(--space-xl);">Featured Speakers</h2>
                            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: var(--space-xl);">
                                ${event.speakers.map(speaker => `
                                    <div class="text-center">
                                        <img src="${speaker.image}" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; margin-bottom: var(--space-md); border: 4px solid #F1F5F9;">
                                        <h4 style="margin-bottom: 2px;">${speaker.name}</h4>
                                        <p class="text-muted" style="font-size: 0.8125rem;">${speaker.role}</p>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>

                    <!-- Sidebar: Ticketing System -->
                    <aside class="fade-in" style="position: sticky; top: 120px;">
                        <div class="card" style="padding: var(--space-3xl); background: white; box-shadow: var(--shadow-xl);">
                            <h3 style="margin-bottom: var(--space-xl); font-size: 1.5rem;">Select Tickets</h3>
                            
                            <div id="ticket-list" style="display: flex; flex-direction: column; gap: var(--space-lg);">
                                ${event.tickets.map(ticket => `
                                    <div id="tier-${ticket.id}" class="ticket-tier ${ticket.balance === 0 ? 'sold-out' : ''}" 
                                         style="padding: var(--space-lg); border: 1px solid var(--border); border-radius: var(--radius-lg); transition: var(--transition); ${ticket.balance === 0 ? 'opacity: 0.6; pointer-events: none;' : ''}">
                                        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: var(--space-xs);">
                                            <h4 style="font-size: 1.125rem; margin: 0; font-weight: 700;">${ticket.type}</h4>
                                            <span style="font-weight: 800; font-size: 1.35rem; color: var(--primary);">$${ticket.price}</span>
                                        </div>
                                        <div style="font-size: 0.8125rem; color: var(--text-muted); margin-bottom: var(--space-lg);">
                                            ${ticket.perks.map(p => `• ${p}`).join(' ')}
                                        </div>
                                        
                                        <div style="display: flex; justify-content: space-between; align-items: center;">
                                            <div>
                                                ${ticket.balance > 0 && ticket.balance < 20 ?
            `<span style="color: var(--cta); font-size: 0.75rem; font-weight: 800; background: rgba(239, 68, 68, 0.1); padding: 4px 8px; border-radius: 4px;">🔥 Only ${ticket.balance} Left</span>` :
            ticket.balance === 0 ? `<span class="badge" style="background: #F1F5F9; color: #64748B; border: none;">Sold Out</span>` : '<span style="color: #059669; font-size: 0.75rem; font-weight: 700;">● Available</span>'}
                                            </div>
                                            
                                            ${ticket.balance > 0 ? `
                                                <div style="display: flex; align-items: center; gap: var(--space-md); background: #F8FAFC; padding: 6px; border-radius: var(--radius-md); border: 1px solid var(--border);">
                                                    <button class="qty-btn" onclick="updateQty('${ticket.id}', -1)" style="width: 32px; height: 32px; border: none; background: white; border-radius: 6px; cursor: pointer; font-weight: 800; color: var(--primary); box-shadow: var(--shadow-sm);">-</button>
                                                    <span id="qty-${ticket.id}" style="font-weight: 800; min-width: 24px; text-align: center; font-size: 1rem;">0</span>
                                                    <button class="qty-btn" onclick="updateQty('${ticket.id}', 1)" style="width: 32px; height: 32px; border: none; background: white; border-radius: 6px; cursor: pointer; font-weight: 800; color: var(--primary); box-shadow: var(--shadow-sm);">+</button>
                                                </div>
                                            ` : ''}
                                        </div>
                                    </div>
                                `).join('')}
                            </div>

                            <div style="margin-top: var(--space-3xl); padding-top: var(--space-2xl); border-top: 1px solid var(--border);">
                                <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-lg); align-items: baseline;">
                                    <span style="font-weight: 600; color: var(--text-muted); font-size: 0.875rem;">Total Amount</span>
                                    <span id="total-price" style="font-size: 2rem; font-weight: 900; color: var(--primary); letter-spacing: -0.02em;">$0</span>
                                </div>
                                <button id="booking-cta" class="btn btn-primary" onclick="proceedToCheckout()" style="width: 100%; padding: 1.125rem; font-size: 1.125rem; opacity: 0.5; cursor: not-allowed; border-radius: var(--radius-lg);" disabled>Proceed to Checkout</button>
                                <p style="text-align: center; margin-top: var(--space-md); font-size: 0.75rem; color: var(--text-muted);">Secure payment processed by EventVibe</p>
                            </div>
                        </div>

                        <div style="margin-top: var(--space-xl); padding: var(--space-xl); background: white; border-radius: var(--radius-lg); border: 1px solid var(--border); display: flex; align-items: center; gap: var(--space-md);">
                             <div style="font-size: 1.5rem;">🏢</div>
                             <div>
                                 <h4 style="font-size: 0.875rem; margin: 0;">Group Bookings?</h4>
                                 <p class="text-muted" style="font-size: 0.75rem; margin: 0;">Save 20% on groups of 10+ people.</p>
                             </div>
                             <a href="#contact" style="margin-left: auto; color: var(--accent); font-weight: 700; font-size: 0.8125rem; text-decoration: none;">Contact →</a>
                        </div>
                    </aside>
                </div>
            </div>
        </article>
    `;

    // Internal state management for tickets
    let selection = {};
    window.updateQty = (id, delta) => {
        const qtyEl = document.getElementById(`qty-${id}`);
        const tierEl = document.getElementById(`tier-${id}`);
        const ticket = event.tickets.find(t => t.id === id);
        let current = parseInt(qtyEl.textContent);
        let next = Math.max(0, current + delta);

        if (next > 10) {
            showToast('Max 10 tickets per transaction', 'info');
            return;
        }

        qtyEl.textContent = next;
        selection[id] = next;

        if (next > 0) {
            tierEl.style.borderColor = 'var(--accent)';
            tierEl.style.background = 'rgba(99, 102, 241, 0.02)';
        } else {
            tierEl.style.borderColor = 'var(--border)';
            tierEl.style.background = 'transparent';
        }

        calculateTotal();
    };

    const calculateTotal = () => {
        let total = 0;
        let count = 0;
        event.tickets.forEach(t => {
            const qty = selection[t.id] || 0;
            total += qty * t.price;
            count += qty;
        });

        document.getElementById('total-price').textContent = `$${total.toLocaleString()}`;
        const cta = document.getElementById('booking-cta');
        if (count > 0) {
            cta.style.opacity = '1';
            cta.style.cursor = 'pointer';
            cta.disabled = false;
            cta.classList.add('pulse'); // Visual feedback
        } else {
            cta.style.opacity = '0.5';
            cta.style.cursor = 'not-allowed';
            cta.disabled = true;
            cta.classList.remove('pulse');
        }
    };

    window.proceedToCheckout = () => {
        const orderData = {
            eventId: eventId,
            eventTitle: event.title,
            tickets: selection,
            totalPrice: document.getElementById('total-price').textContent
        };
        localStorage.setItem('pendingOrder', JSON.stringify(orderData));
        window.location.hash = '#checkout';
    };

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
