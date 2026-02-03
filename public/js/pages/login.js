import { auth } from '../api.js';

export const renderLogin = () => {
    const app = document.getElementById('app');
    app.innerHTML = `
        <section style="min-height: 100vh; display: grid; grid-template-columns: 1fr 1.2fr; background: white;">
            <!-- Left Side: Login Form -->
            <div style="display: flex; align-items: center; justify-content: center; padding: var(--space-4xl);">
                <div class="fade-in" style="width: 100%; max-width: 400px;">
                    <header style="margin-bottom: var(--space-3xl);">
                        <a href="#home" style="display: inline-block; margin-bottom: var(--space-2xl); font-size: 1.5rem; font-weight: 800; color: var(--primary); text-decoration: none; letter-spacing: -0.02em;">EventVibe</a>
                        <h1 style="font-size: 2.25rem; margin-bottom: var(--space-xs);">Log in to your account</h1>
                        <p class="text-muted">Welcome back! Please enter your details.</p>
                    </header>

                    <form id="login-form">
                        <div class="form-group">
                            <label class="form-label">Email Address</label>
                            <input type="email" id="email" class="form-input" placeholder="Enter your email" required autofocus>
                        </div>
                        <div class="form-group" style="margin-bottom: var(--space-lg);">
                            <label class="form-label">Password</label>
                            <input type="password" id="password" class="form-input" placeholder="••••••••" required>
                        </div>

                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-2xl);">
                            <div style="display: flex; align-items: center; gap: 8px;">
                                <input type="checkbox" id="remember" style="accent-color: var(--accent);">
                                <label for="remember" style="font-size: 0.875rem; color: var(--text-muted); cursor: pointer;">Remember for 30 days</label>
                            </div>
                            <a href="#" style="font-size: 0.875rem; color: var(--accent); font-weight: 600; text-decoration: none;">Forgot password?</a>
                        </div>

                        <button type="submit" id="submit-btn" class="btn btn-primary" style="width: 100%; padding: 0.875rem; font-size: 1rem;">Sign In</button>
                    </form>

                    <div style="margin-top: var(--space-2xl); text-align: center;">
                        <p class="text-muted" style="font-size: 0.875rem;">
                            Don't have an account? 
                            <a href="#register" style="color: var(--accent); font-weight: 700; text-decoration: none; margin-left: 4px;">Sign up</a>
                        </p>
                    </div>
                </div>
            </div>

            <!-- Right Side: Branding/Image -->
            <div style="background: var(--primary); position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center; padding: var(--space-4xl);">
                <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.5;">
                <div style="position: absolute; inset: 0; background: linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(99, 102, 241, 0.4) 100%);"></div>
                
                <div class="fade-in" style="position: relative; z-index: 10; color: white; max-width: 480px;">
                    <div style="margin-bottom: var(--space-2xl);">
                        <span style="font-size: 3rem; color: var(--accent);">"</span>
                        <p style="font-size: 1.75rem; font-weight: 600; line-height: 1.4; margin-bottom: var(--space-xl);">EventVibe has completely transformed how we manage our corporate summits. The platform is seamless and premium.</p>
                        <div style="display: flex; align-items: center; gap: var(--space-md);">
                            <div style="width: 48px; height: 48px; border-radius: 50%; background: #CBD5E1;"></div>
                            <div>
                                <h4 style="margin: 0; font-size: 1rem;">Elena Rodriguez</h4>
                                <p style="margin: 0; font-size: 0.875rem; opacity: 0.7;">Director of Events, Meta</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;

    // Animations
    if (window.gsap) {
        gsap.from('.fade-in', {
            opacity: 0,
            x: -20,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out"
        });
    }

    document.getElementById('login-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const btn = document.getElementById('submit-btn');

        try {
            btn.textContent = 'Verifying...';
            btn.disabled = true;
            const res = await auth.login({ email, password });
            localStorage.setItem('user', JSON.stringify(res.user));
            showToast('Login successful! Redirecting...', 'success');
            setTimeout(() => {
                window.location.hash = '#home';
                location.reload();
            }, 1000);
        } catch (err) {
            btn.textContent = 'Sign In';
            btn.disabled = false;
            showToast(err.message, 'error');
        }
    });
};
