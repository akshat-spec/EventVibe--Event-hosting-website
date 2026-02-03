import { events } from '../api.js';

export const renderHost = () => {
    const app = document.getElementById('app');
    let currentStep = 1;

    const render = () => {
        app.innerHTML = `
            <section style="padding: 120px 0 100px; background: #F8FAFC; min-height: 100vh;">
                <div class="container" style="max-width: 800px;">
                    <div style="text-align: center; margin-bottom: var(--space-3xl);">
                        <span class="badge badge-date">Organizer Dashboard</span>
                        <h1 class="mt-sm" style="font-size: 2.5rem;">Create Your Event</h1>
                        <p class="text-muted">Fill in the details to launch your high-impact experience.</p>
                    </div>

                    <!-- Stepper UI -->
                    <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-4xl); position: relative;">
                        <div style="position: absolute; top: 20px; left: 0; right: 0; height: 2px; background: var(--border); z-index: 1;"></div>
                        <div style="position: absolute; top: 20px; left: 0; height: 2px; background: var(--accent); z-index: 2; width: ${(currentStep - 1) * 33.3}%; transition: var(--transition);"></div>
                        
                        <div style="z-index: 3; text-align: center;">
                            <div style="width: 40px; height: 40px; border-radius: 50%; background: ${currentStep >= 1 ? 'var(--accent)' : 'var(--surface)'}; color: ${currentStep >= 1 ? 'white' : 'var(--text-muted)'}; display: flex; align-items: center; justify-content: center; font-weight: 700; border: 2px solid ${currentStep >= 1 ? 'var(--accent)' : 'var(--border)'}; margin: 0 auto 8px; transition: var(--transition);">1</div>
                            <span style="font-size: 0.75rem; font-weight: 600; color: ${currentStep >= 1 ? 'var(--text-main)' : 'var(--text-muted)'};">Basic Info</span>
                        </div>
                        <div style="z-index: 3; text-align: center;">
                            <div style="width: 40px; height: 40px; border-radius: 50%; background: ${currentStep >= 2 ? 'var(--accent)' : 'var(--surface)'}; color: ${currentStep >= 2 ? 'white' : 'var(--text-muted)'}; display: flex; align-items: center; justify-content: center; font-weight: 700; border: 2px solid ${currentStep >= 2 ? 'var(--accent)' : 'var(--border)'}; margin: 0 auto 8px; transition: var(--transition);">2</div>
                            <span style="font-size: 0.75rem; font-weight: 600; color: ${currentStep >= 2 ? 'var(--text-main)' : 'var(--text-muted)'};">Date & Location</span>
                        </div>
                        <div style="z-index: 3; text-align: center;">
                            <div style="width: 40px; height: 40px; border-radius: 50%; background: ${currentStep >= 3 ? 'var(--accent)' : 'var(--surface)'}; color: ${currentStep >= 3 ? 'white' : 'var(--text-muted)'}; display: flex; align-items: center; justify-content: center; font-weight: 700; border: 2px solid ${currentStep >= 3 ? 'var(--accent)' : 'var(--border)'}; margin: 0 auto 8px; transition: var(--transition);">3</div>
                            <span style="font-size: 0.75rem; font-weight: 600; color: ${currentStep >= 3 ? 'var(--text-main)' : 'var(--text-muted)'};">Tickets</span>
                        </div>
                        <div style="z-index: 3; text-align: center;">
                            <div style="width: 40px; height: 40px; border-radius: 50%; background: ${currentStep >= 4 ? 'var(--accent)' : 'var(--surface)'}; color: ${currentStep >= 4 ? 'white' : 'var(--text-muted)'}; display: flex; align-items: center; justify-content: center; font-weight: 700; border: 2px solid ${currentStep >= 4 ? 'var(--accent)' : 'var(--border)'}; margin: 0 auto 8px; transition: var(--transition);">4</div>
                            <span style="font-size: 0.75rem; font-weight: 600; color: ${currentStep >= 4 ? 'var(--text-main)' : 'var(--text-muted)'};">Publish</span>
                        </div>
                    </div>

                    <div class="card fade-in" style="padding: var(--space-3xl);">
                        <form id="host-event-form">
                            
                            <!-- Step 1: Basic Info -->
                            <div id="step-1" style="display: ${currentStep === 1 ? 'block' : 'none'};">
                                <h3 style="margin-bottom: var(--space-lg);">Event Fundamentals</h3>
                                <div class="form-group">
                                    <label class="form-label">Event Title</label>
                                    <input type="text" id="title" class="form-input" placeholder="e.g. Global Tech Summit 2026" required>
                                    <p class="text-muted" style="font-size: 0.75rem; margin-top: 4px;">A catchy title helps your event stand out.</p>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Category</label>
                                    <select id="category" class="form-input">
                                        <option>Technology</option>
                                        <option>Music & Arts</option>
                                        <option>Business & Networking</option>
                                        <option>Workshops & Education</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Description</label>
                                    <textarea id="description" class="form-input" rows="5" placeholder="What is this event about?" required></textarea>
                                </div>
                            </div>

                            <!-- Step 2: Date & Location -->
                            <div id="step-2" style="display: ${currentStep === 2 ? 'block' : 'none'};">
                                <h3 style="margin-bottom: var(--space-lg);">Where and When?</h3>
                                <div class="form-group">
                                    <label class="form-label">Date & Time</label>
                                    <input type="datetime-local" id="date" class="form-input" required>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Location</label>
                                    <input type="text" id="location" class="form-input" placeholder="e.g. Bangalore, Online, or Hybrid" required>
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Banner Image URL</label>
                                    <input type="url" id="image" class="form-input" placeholder="https://images.unsplash.com/...">
                                </div>
                            </div>

                            <!-- Step 3: Tickets & Pricing -->
                            <div id="step-3" style="display: ${currentStep === 3 ? 'block' : 'none'};">
                                <h3 style="margin-bottom: var(--space-lg);">Ticket Configuration</h3>
                                <div class="form-group">
                                    <label class="form-label">Ticket Price ($)</label>
                                    <input type="number" id="price" class="form-input" placeholder="0 for Free" required>
                                </div>
                                <div style="padding: var(--space-lg); background: var(--bg); border-radius: var(--radius-md); border: 1px dashed var(--border);">
                                    <h4 style="margin-bottom: var(--space-xs);">Pro Tip</h4>
                                    <p class="text-muted" style="font-size: 0.875rem;">Premium events often have higher perceived value when priced carefully. Consider your target audience.</p>
                                </div>
                            </div>

                            <!-- Step 4: Publish -->
                            <div id="step-4" style="display: ${currentStep === 4 ? 'block' : 'none'};">
                                <h3 style="margin-bottom: var(--space-lg);">Final Review</h3>
                                <p class="text-muted" style="margin-bottom: var(--space-xl);">Review all your details. Once published, your event will be live for the world to discover.</p>
                                
                                <div style="background: var(--bg); padding: var(--space-lg); border-radius: var(--radius-md); margin-bottom: var(--space-xl);">
                                    <div style="display: flex; flex-direction: column; gap: var(--space-sm);">
                                        <div style="display: flex; justify-content: space-between;"><span class="text-muted">Type:</span> <span id="summary-category" style="font-weight: 600;">-</span></div>
                                        <div style="display: flex; justify-content: space-between;"><span class="text-muted">Visibility:</span> <span style="color: #059669; font-weight: 600;">Public</span></div>
                                    </div>
                                </div>

                                <button type="submit" id="submit-btn" class="btn btn-primary" style="width: 100%; padding: 1rem; font-size: 1.125rem;">Publish My Event</button>
                            </div>

                            <!-- Navigation Controls -->
                            <div style="display: flex; justify-content: space-between; margin-top: var(--space-3xl); padding-top: var(--space-xl); border-top: 1px solid var(--border);">
                                <button type="button" id="prev-btn" class="btn btn-ghost" style="visibility: ${currentStep === 1 ? 'hidden' : 'visible'};">Back</button>
                                <button type="button" id="next-btn" class="btn btn-primary" style="display: ${currentStep === 4 ? 'none' : 'block'};">Continue</button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        `;

        // Event Listeners for controls
        document.getElementById('next-btn')?.addEventListener('click', () => {
            if (validateStep(currentStep)) {
                currentStep++;
                render();
                if (currentStep === 4) updateSummary();
            }
        });

        document.getElementById('prev-btn')?.addEventListener('click', () => {
            currentStep--;
            render();
        });

        document.getElementById('host-event-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const data = {
                title: document.getElementById('title').value,
                category: document.getElementById('category').value,
                date: document.getElementById('date').value,
                location: document.getElementById('location').value,
                description: document.getElementById('description').value,
                price: document.getElementById('price').value,
                image: document.getElementById('image').value || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=800'
            };

            const btn = document.getElementById('submit-btn');
            try {
                btn.textContent = 'Publishing...';
                btn.disabled = true;
                await events.create(data);
                showToast('Event published successfully!', 'success');
                setTimeout(() => window.location.hash = '#events', 1500);
            } catch (err) {
                btn.textContent = 'Publish My Event';
                btn.disabled = false;
                showToast(err.message, 'error');
            }
        });
    };

    const validateStep = (step) => {
        const fields = {
            1: ['title', 'description'],
            2: ['date', 'location'],
            3: ['price']
        };

        let isValid = true;
        fields[step]?.forEach(id => {
            const el = document.getElementById(id);
            if (el && !el.value) {
                el.style.borderColor = 'var(--cta)';
                isValid = false;
            } else if (el) {
                el.style.borderColor = 'var(--border)';
            }
        });

        if (!isValid) showToast('Please fill in all required fields.', 'error');
        return isValid;
    };

    const updateSummary = () => {
        const cat = document.getElementById('category').value;
        const summaryCat = document.getElementById('summary-category');
        if (summaryCat) summaryCat.textContent = cat;
    };

    render();
};
