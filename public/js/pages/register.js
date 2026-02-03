import { auth } from '../api.js';

export const renderRegister = () => {
    const app = document.getElementById('app');
    app.innerHTML = `
        <section style="min-height: 100vh; display: grid; grid-template-columns: 1.2fr 1fr; background: white;">
            <!-- Left Side: Branding/Image -->
            <div style="background: var(--primary); position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; padding: var(--space-4xl);">
                <img src="https://images.unsplash.com/photo-1540575861501-7ad060e39fe5?auto=format&fit=crop&w=1200" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.5;">
                <div style="position: absolute; inset: 0; background: linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(139, 92, 246, 0.4) 100%);"></div>
                
                <div class="fade-in" style="position: relative; z-index: 10; color: white; max-width: 480px;">
                    <div style="margin-bottom: var(--space-2xl);">
                        <h2 style="font-size: 2.5rem; font-weight: 800; margin-bottom: var(--space-md); letter-spacing: -0.02em;">Host Your Next Great Event.</h2>
                        <p style="font-size: 1.125rem; opacity: 0.8; line-height: 1.6;">Join over 10,000+ organizers who trust EventVibe to power their experiences, from local meetups to global conferences.</p>
                    </div>
                    
                    <div style="display: flex; flex-direction: column; gap: var(--space-lg);">
                        <div style="display: flex; gap: var(--space-md); align-items: flex-start;">
                            <div style="width: 32px; height: 32px; border-radius: 50%; background: rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; font-size: 0.875rem;">✓</div>
                            <p style="margin: 0; font-size: 1rem; font-weight: 500;">Atomic Booking & QR Ticketing</p>
                        </div>
                        <div style="display: flex; gap: var(--space-md); align-items: flex-start;">
                            <div style="width: 32px; height: 32px; border-radius: 50%; background: rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; font-size: 0.875rem;">✓</div>
                            <p style="margin: 0; font-size: 1rem; font-weight: 500;">Real-time Analytics Dashboard</p>
                        </div>
                        <div style="display: flex; gap: var(--space-md); align-items: flex-start;">
                            <div style="width: 32px; height: 32px; border-radius: 50%; background: rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; font-size: 0.875rem;">✓</div>
                            <p style="margin: 0; font-size: 1rem; font-weight: 500;">Automated Attendee Engagement</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Side: Register Form -->
            <div style="display: flex; align-items: center; justify-content: center; padding: var(--space-4xl);">
                <div class="fade-in" style="width: 100%; max-width: 400px;">
                    <header style="margin-bottom: var(--space-3xl);">
                        <a href="#home" style="display: inline-block; margin-bottom: var(--space-2xl); font-size: 1.5rem; font-weight: 800; color: var(--primary); text-decoration: none; letter-spacing: -0.02em;">EventVibe</a>
                        <h1 style="font-size: 2.25rem; margin-bottom: var(--space-xs);">Create an account</h1>
                        <p class="text-muted">Start hosting and discovering events today.</p>
                    </header>

                    <form id="register-form">
                        <div class="form-group">
                            <label class="form-label">Full Name</label>
                            <input type="text" id="name" class="form-input" placeholder="e.g. John Doe" required autofocus>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Email Address</label>
                            <input type="email" id="email" class="form-input" placeholder="name@company.com" required>
                        </div>
                        <div class="form-group" style="margin-bottom: var(--space-2xl);">
                            <label class="form-label">Password</label>
                            <input type="password" id="password" class="form-input" placeholder="••••••••" required>
                            <p class="text-muted" style="font-size: 0.75rem; margin-top: 6px;">Must be at least 8 characters.</p>
                        </div>

                        <button type="submit" id="submit-btn" class="btn btn-primary" style="width: 100%; padding: 0.875rem; font-size: 1rem;">Create Account</button>
                    </form>

                    <div style="margin-top: var(--space-2xl); text-align: center;">
                        <p class="text-muted" style="font-size: 0.875rem;">
                            Already have an account? 
                            <a href="#login" style="color: var(--accent); font-weight: 700; text-decoration: none; margin-left: 4px;">Log in</a>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    `;

    // Animations
    if (window.gsap) {
        gsap.from('.fade-in', {
            opacity: 0,
            x: 20,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out"
        });
    }

    document.getElementById('register-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const btn = document.getElementById('submit-btn');

        try {
            btn.textContent = 'Creating Account...';
            btn.disabled = true;
            await auth.register({ name, email, password });
            showToast('Account created! Please log in.', 'success');
            setTimeout(() => {
                window.location.hash = '#login';
            }, 1500);
        } catch (err) {
            btn.textContent = 'Create Account';
            btn.disabled = false;
            showToast(err.message, 'error');
        }
    });
};
