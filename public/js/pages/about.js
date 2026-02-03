export const renderAbout = () => {
    const app = document.getElementById('app');
    app.innerHTML = `
        <section style="padding: 140px 0 100px; background: white;">
            <div class="container" style="max-width: 1000px;">
                <div style="display: grid; grid-template-columns: 1fr 1.5fr; gap: 80px; align-items: start;">
                    
                    <!-- Sidebar: Profile Info -->
                    <aside class="fade-in">
                        <div style="position: sticky; top: 120px;">
                            <img src="https://i.pravatar.cc/400?u=akshat" style="width: 100%; border-radius: var(--radius-lg); box-shadow: var(--shadow-xl); margin-bottom: var(--space-xl); border: 1px solid var(--border);">
                            <h2 style="font-size: 2rem; margin-bottom: 4px;">Akshat Saraswat</h2>
                            <p style="color: var(--accent); font-weight: 700; margin-bottom: var(--space-xl);">Engineering Student | Software Development Enthusiast</p>
                            
                            <div style="display: flex; flex-direction: column; gap: var(--space-md);">
                                <a href="#" class="btn btn-outline" style="justify-content: flex-start; gap: 12px;">
                                    <span>🌐</span> Portfolio Website
                                </a>
                                <a href="https://github.com/akshat-spec" class="btn btn-outline" style="justify-content: flex-start; gap: 12px;">
                                    <span>💻</span> GitHub Profile
                                </a>
                                <a href="https://www.linkedin.com/in/akshat-saraswat-033056285/" class="btn btn-outline" style="justify-content: flex-start; gap: 12px;">
                                    <span>🔗</span> LinkedIn Connect
                                </a>
                            </div>
                        </div>
                    </aside>

                    <!-- Main Content: Bio & Project Intent -->
                    <div class="fade-in">
                        <span class="badge" style="background: rgba(99, 102, 241, 0.1); color: var(--accent); border: none; margin-bottom: var(--space-xl);">About the Platform</span>
                        <h1 style="font-size: 3.5rem; margin-bottom: var(--space-xl); letter-spacing: -0.04em;">Engineering <span style="color: var(--accent);">Excellence</span> through Design</h1>
                        
                        <div style="margin-bottom: var(--space-3xl);">
                            <h3 style="margin-bottom: var(--space-md); font-size: 1.25rem;">The Professional Background</h3>
                            <p class="text-muted" style="font-size: 1.125rem; line-height: 1.8; color: #475569;">
                                Akshat Saraswat is an engineering student with a strong interest in building scalable, user-centric web applications. This event hosting platform was designed and developed as a full-stack project to simulate real-world SaaS systems, focusing on performance, usability, and industry-standard UI/UX practices.
                            </p>
                        </div>

                        <div style="margin-bottom: var(--space-3xl);">
                            <h3 style="margin-bottom: var(--space-xl); font-size: 1.25rem;">Core Competencies</h3>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-xl);">
                                <div class="card" style="padding: var(--space-lg); background: #F8FAFC; border: none;">
                                    <h4 style="font-size: 0.875rem; margin-bottom: 12px;">Frontend Architecture</h4>
                                    <p style="font-size: 0.8125rem; color: var(--text-muted); line-height: 1.5;">HTML5, CSS3 (Vanilla), Modern ES6+ JavaScript, Component-driven design.</p>
                                </div>
                                <div class="card" style="padding: var(--space-lg); background: #F8FAFC; border: none;">
                                    <h4 style="font-size: 0.875rem; margin-bottom: 12px;">Backend & Integration</h4>
                                    <p style="font-size: 0.8125rem; color: var(--text-muted); line-height: 1.5;">Node.js, Express, PHP, RESTful APIs, and Database Management.</p>
                                </div>
                                <div class="card" style="padding: var(--space-lg); background: #F8FAFC; border: none;">
                                    <h4 style="font-size: 0.875rem; margin-bottom: 12px;">UI/UX Design</h4>
                                    <p style="font-size: 0.8125rem; color: var(--text-muted); line-height: 1.5;">Responsive Design, Visual Hierarchy, Accessibility, and Design Systems.</p>
                                </div>
                                <div class="card" style="padding: var(--space-lg); background: #F8FAFC; border: none;">
                                    <h4 style="font-size: 0.875rem; margin-bottom: 12px;">SaaS Thinking</h4>
                                    <p style="font-size: 0.8125rem; color: var(--text-muted); line-height: 1.5;">Full-flow ownership, from discovery to secure checkout and analytics.</p>
                                </div>
                            </div>
                        </div>

                        <div style="padding: var(--space-2xl); background: var(--primary); color: white; border-radius: var(--radius-lg); box-shadow: var(--shadow-xl);">
                            <h3 style="color: white; margin-bottom: var(--space-md); font-size: 1.25rem;">Project Intent</h3>
                            <p style="opacity: 0.8; font-size: 1rem; line-height: 1.7; margin-bottom: var(--space-lg);">
                                This platform was built to demonstrate real-world product thinking, scalable UI design, and end-to-end feature integration used in modern event technology companies.
                            </p>
                            <div style="display: flex; gap: var(--space-md); border-top: 1px solid rgba(255,255,255,0.1); padding-top: var(--space-md); font-size: 0.875rem; font-weight: 500;">
                                <span style="background: rgba(255,255,255,0.1); padding: 4px 12px; border-radius: var(--radius-full);">Full-Stack Execution</span>
                                <span style="background: rgba(255,255,255,0.1); padding: 4px 12px; border-radius: var(--radius-full);">Industry Ready</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `;

    if (window.gsap) {
        gsap.from('.fade-in', { opacity: 0, y: 20, duration: 0.6, stagger: 0.1 });
    }
};
