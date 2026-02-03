export const renderContact = () => {
    const app = document.getElementById('app');
    app.innerHTML = `
        <section style="padding: 140px 0 100px; background: #F8FAFC;">
            <div class="container">
                <div style="display: grid; grid-template-columns: 1fr 1.2fr; gap: 80px; align-items: start;">
                    <!-- Left: Info -->
                    <div class="fade-in">
                        <span class="badge" style="background: var(--accent); color: white;">Get in Touch</span>
                        <h1 style="margin-top: var(--space-lg); font-size: 3.5rem; margin-bottom: var(--space-xl); color: var(--primary);">How can we <br><span style="color: var(--accent);">help you?</span></h1>
                        <p class="text-muted" style="font-size: 1.125rem; line-height: 1.6; margin-bottom: var(--space-3xl); max-width: 500px;">
                            Have questions about hosting? Need help with tickets? Our team is here to support you 24/7.
                        </p>

                        <div style="display: flex; flex-direction: column; gap: var(--space-2xl);">
                            <div style="display: flex; gap: var(--space-lg); align-items: center;">
                                <div style="width: 56px; height: 56px; background: rgba(99, 102, 241, 0.1); color: var(--accent); border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">📍</div>
                                <div>
                                    <h4 style="margin-bottom: 2px;">Visit Us</h4>
                                    <p class="text-muted" style="font-size: 0.9375rem;">123 Tech Square, Innovation Park, London</p>
                                </div>
                            </div>
                            <div style="display: flex; gap: var(--space-lg); align-items: center;">
                                <div style="width: 56px; height: 56px; background: rgba(5, 150, 105, 0.1); color: #059669; border-radius: var(--radius-lg); display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">📧</div>
                                <div>
                                    <h4 style="margin-bottom: 2px;">Email Support</h4>
                                    <p class="text-muted" style="font-size: 0.9375rem;">hello@eventvibe.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Right: Form -->
                    <div class="card fade-in" style="padding: var(--space-4xl); background: white;">
                        <form id="contact-form">
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-lg); margin-bottom: var(--space-lg);">
                                <div class="form-group" style="margin-bottom: 0;">
                                    <label class="form-label">Your Name</label>
                                    <input type="text" class="form-input" required placeholder="John Doe">
                                </div>
                                <div class="form-group" style="margin-bottom: 0;">
                                    <label class="form-label">Email Address</label>
                                    <input type="email" class="form-input" required placeholder="john@example.com">
                                </div>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Subject</label>
                                <select class="form-input">
                                    <option>General Inquiry</option>
                                    <option>Billing & Payments</option>
                                    <option>Technical Support</option>
                                </select>
                            </div>
                            <div class="form-group" style="margin-bottom: var(--space-2xl);">
                                <label class="form-label">Message</label>
                                <textarea class="form-input" rows="5" required placeholder="How can we help?"></textarea>
                            </div>

                            <button type="submit" class="btn btn-primary" style="width: 100%; padding: 1rem;">Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    `;

    if (window.gsap) {
        gsap.from('.fade-in', { opacity: 0, y: 20, duration: 0.6, stagger: 0.1 });
    }

    document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast("Message sent! We'll get back to you soon.", 'success');
        e.target.reset();
    });
};
