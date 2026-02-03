export const renderTicket = async () => {
    const app = document.getElementById('app');
    const ticketId = window.location.hash.split('/')[1] || 'EVV-2026-XKY42';

    app.innerHTML = `
        <section style="padding: 140px 0 100px; background: #F8FAFC; min-height: 100vh; display: flex; justify-content: center; align-items: center;">
            <div class="fade-in" style="width: 100%; max-width: 450px;">
                <div class="card" style="background: white; overflow: hidden; position: relative; box-shadow: var(--shadow-xl); border: none;">
                    <!-- Top Section -->
                    <div style="background: var(--primary); padding: var(--space-2xl); color: white; text-align: center; position: relative;">
                         <div style="font-size: 2.5rem; margin-bottom: var(--space-sm);">🎟️</div>
                         <h2 style="font-size: 1.5rem; color: white; margin-bottom: 4px;">Entry Pass</h2>
                         <p style="opacity: 0.6; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Ticket ID: ${ticketId}</p>
                         
                         <!-- Half Circles for Ticket Effect -->
                         <div style="position: absolute; bottom: -12px; left: -12px; width: 24px; height: 24px; background: #F8FAFC; border-radius: 50%;"></div>
                         <div style="position: absolute; bottom: -12px; right: -12px; width: 24px; height: 24px; background: #F8FAFC; border-radius: 50%;"></div>
                    </div>

                    <!-- Main Ticket Body -->
                    <div style="padding: var(--space-2xl); border-top: 2px dashed #E2E8F0;">
                        <div style="text-align: center; margin-bottom: var(--space-2xl);">
                            <!-- QR Code Styling -->
                            <div style="width: 160px; height: 160px; background: white; margin: 0 auto; padding: 12px; border: 1px solid var(--border); border-radius: var(--radius-lg); position: relative;">
                                <div style="width: 100%; height: 100%; background: repeating-conic-gradient(#0F172A 0% 25%, transparent 0% 50%) 50% / 15px 15px; opacity: 0.8;"></div>
                                <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;">
                                    <div style="width: 40px; height: 40px; background: white; border-radius: 8px; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-md);">
                                        <span style="font-size: 1.25rem;">✨</span>
                                    </div>
                                </div>
                            </div>
                            <p style="margin-top: var(--space-lg); font-size: 0.75rem; color: var(--text-muted); font-weight: 600;">SCAN FOR ENTRY</p>
                        </div>

                        <div style="display: flex; flex-direction: column; gap: var(--space-lg); padding: 0 var(--space-md);">
                            <div>
                                <label style="display: block; font-size: 0.625rem; font-weight: 800; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 4px;">Attendee</label>
                                <span style="font-weight: 700; font-size: 1.125rem; color: var(--primary);">Akshat Saraswat</span>
                            </div>
                            <div>
                                <label style="display: block; font-size: 0.625rem; font-weight: 800; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 4px;">Event Name</label>
                                <span style="font-weight: 700; font-size: 1.125rem; color: var(--primary);">Applied AI & ML Summit 2026</span>
                            </div>
                            <div style="display: grid; grid-template-columns: 1fr 1.2fr; gap: var(--space-lg);">
                                <div>
                                    <label style="display: block; font-size: 0.625rem; font-weight: 800; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 4px;">Date</label>
                                    <span style="font-weight: 700; color: var(--primary);">May 10, 2026</span>
                                </div>
                                <div>
                                    <label style="display: block; font-size: 0.625rem; font-weight: 800; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 4px;">Location</label>
                                    <span style="font-weight: 700; color: var(--primary);">Bangalore Tech Park</span>
                                </div>
                            </div>
                        </div>

                        <div style="margin-top: var(--space-2xl); padding: var(--space-lg); background: #F8FAFC; border-radius: var(--radius-md); border-left: 3px solid #059669;">
                            <p style="font-size: 0.75rem; color: #065F46; font-weight: 600; line-height: 1.6; margin: 0;">
                                Verified & Confirmed. Please bring a valid ID along with this ticket.
                            </p>
                        </div>
                    </div>
                </div>

                <!-- Actions -->
                <div style="margin-top: var(--space-xl); display: flex; gap: var(--space-md);">
                    <button class="btn btn-outline" style="flex: 1; padding: 0.75rem;" onclick="window.print()">
                        📥 Download PDF
                    </button>
                    <button class="btn btn-primary" style="flex: 1; padding: 0.75rem;">
                        📅 Add to Calendar
                    </button>
                </div>
                
                <div style="text-align: center; margin-top: var(--space-xl);">
                    <a href="#home" style="color: var(--text-muted); font-weight: 600; text-decoration: none; font-size: 0.875rem;">← Back to Home</a>
                </div>
            </div>
        </section>
    `;

    if (window.gsap) {
        gsap.from('.fade-in', { opacity: 0, y: 20, duration: 0.6, ease: "power2.out" });
    }
};
