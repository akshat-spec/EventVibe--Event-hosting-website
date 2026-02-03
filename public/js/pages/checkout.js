export const renderCheckout = async () => {
    const app = document.getElementById('app');
    const orderData = JSON.parse(localStorage.getItem('pendingOrder') || '{}');

    if (!orderData.tickets) {
        window.location.hash = '#events';
        return;
    }

    let currentStep = 1;
    const steps = [
        { id: 1, title: 'Attendee info' },
        { id: 2, title: 'Review Order' },
        { id: 3, title: 'Payment' },
        { id: 4, title: 'Success' }
    ];

    const render = () => {
        app.innerHTML = `
            <section style="padding: 140px 0 100px; background: #F8FAFC; min-height: 100vh;">
                <div class="container" style="max-width: 900px;">
                    <!-- Stepper -->
                    <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-4xl); position: relative;">
                        <div style="position: absolute; top: 20px; left: 0; right: 0; height: 2px; background: var(--border); z-index: 1;"></div>
                        <div id="step-progress" style="position: absolute; top: 20px; left: 0; height: 2px; background: var(--accent); z-index: 1; transition: width 0.4s ease; width: ${((currentStep - 1) / (steps.length - 1)) * 100}%;"></div>
                        
                        ${steps.map(step => `
                            <div style="position: relative; z-index: 2; text-align: center; width: 100px;">
                                <div style="width: 40px; height: 40px; border-radius: 50%; background: ${currentStep >= step.id ? 'var(--accent)' : 'white'}; color: ${currentStep >= step.id ? 'white' : 'var(--text-muted)'}; border: 2px solid ${currentStep >= step.id ? 'var(--accent)' : 'var(--border)'}; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; font-weight: 700; transition: all 0.3s ease;">
                                    ${currentStep > step.id ? '✓' : step.id}
                                </div>
                                <span style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: ${currentStep >= step.id ? 'var(--primary)' : 'var(--text-muted)'}">${step.title}</span>
                            </div>
                        `).join('')}
                    </div>

                    <div style="display: grid; grid-template-columns: 1.5fr 1fr; gap: var(--space-3xl); align-items: start;">
                        <!-- Step Content -->
                        <div class="card" style="padding: var(--space-4xl); background: white; box-shadow: var(--shadow-xl);">
                            ${renderStepContent()}
                        </div>

                        <!-- Sidebar Summary -->
                        <div class="fade-in">
                            <div class="card" style="padding: var(--space-2xl); background: white;">
                                <h4 style="margin-bottom: var(--space-xl); font-size: 1.125rem;">Order Summary</h4>
                                <p style="font-weight: 700; color: var(--primary); margin-bottom: var(--space-lg);">${orderData.eventTitle}</p>
                                
                                <div style="display: flex; flex-direction: column; gap: var(--space-sm); margin-bottom: var(--space-xl);">
                                    ${Object.entries(orderData.tickets).map(([id, qty]) => qty > 0 ? `
                                        <div style="display: flex; justify-content: space-between; font-size: 0.875rem;">
                                            <span class="text-muted">${qty}x ${id === 't1' ? 'General Admission' : id === 't2' ? 'VIP Experience' : 'Student Pass'}</span>
                                            <span style="font-weight: 600;">$${orderData.totalPrice}</span>
                                        </div>
                                    ` : '').join('')}
                                </div>

                                <div style="border-top: 1px solid var(--border); padding-top: var(--space-lg); margin-top: var(--space-lg);">
                                    <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-md);">
                                        <span class="text-muted">Booking Fee</span>
                                        <span style="font-weight: 600;">$0.00</span>
                                    </div>
                                    <div style="display: flex; justify-content: space-between; align-items: baseline;">
                                        <span style="font-weight: 700;">Total</span>
                                        <span style="font-size: 1.5rem; font-weight: 900; color: var(--accent);">${orderData.totalPrice}</span>
                                    </div>
                                </div>
                            </div>

                            <div style="margin-top: var(--space-xl); text-align: center;">
                                <div style="display: flex; justify-content: center; gap: var(--space-md); opacity: 0.5;">
                                    <span style="font-size: 0.7rem; font-weight: 700;">🔒 SSL SECURE</span>
                                    <span style="font-size: 0.7rem; font-weight: 700;">💳 PCI COMPLIANT</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
        attachEvents();
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return `
                    <h3 style="margin-bottom: var(--space-2xl);">Attendee Information</h3>
                    <form id="step-1-form">
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-lg); margin-bottom: var(--space-lg);">
                            <div class="form-group" style="margin-bottom: 0;">
                                <label class="form-label">First Name</label>
                                <input type="text" class="form-input" required placeholder="John">
                            </div>
                            <div class="form-group" style="margin-bottom: 0;">
                                <label class="form-label">Last Name</label>
                                <input type="text" class="form-input" required placeholder="Doe">
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Email Address</label>
                            <input type="email" class="form-input" required placeholder="john@example.com">
                        </div>
                        <div class="form-group" style="margin-bottom: var(--space-2xl);">
                            <label class="form-label">Phone Number</label>
                            <input type="tel" class="form-input" required placeholder="+1 (555) 000-0000">
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%; padding: 1rem;">Continue to Review</button>
                    </form>
                `;
            case 2:
                return `
                    <h3 style="margin-bottom: var(--space-lg);">Review Your Order</h3>
                    <p class="text-muted" style="margin-bottom: var(--space-2xl);">Please review your details before proceeding to payment.</p>
                    
                    <div style="background: #F8FAFC; padding: var(--space-xl); border-radius: var(--radius-md); margin-bottom: var(--space-2xl);">
                        <div style="margin-bottom: var(--space-lg);">
                            <label style="font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Attendee</label>
                            <p style="font-weight: 600; margin: 4px 0 0;">John Doe</p>
                            <p class="text-muted" style="font-size: 0.875rem;">john@example.com</p>
                        </div>
                        <div>
                            <label style="font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">Billing Address</label>
                            <p style="font-weight: 600; margin: 4px 0 0;">Default Billing Address (Logged in)</p>
                        </div>
                    </div>

                    <div class="form-group" style="margin-bottom: var(--space-2xl);">
                        <label class="form-label">Promo Code</label>
                        <div style="display: flex; gap: var(--space-md);">
                            <input type="text" class="form-input" placeholder="ENTER CODE">
                            <button class="btn btn-outline" style="padding: 0 1.5rem;">Apply</button>
                        </div>
                    </div>

                    <div style="display: flex; gap: var(--space-md);">
                        <button onclick="changeStep(1)" class="btn btn-ghost" style="flex: 1;">Back</button>
                        <button onclick="changeStep(3)" class="btn btn-primary" style="flex: 2;">Confirm & Pay</button>
                    </div>
                `;
            case 3:
                return `
                    <h3 style="margin-bottom: var(--space-xl);">Secure Payment</h3>
                    <div style="display: flex; gap: var(--space-md); margin-bottom: var(--space-2xl);">
                        <button class="btn btn-outline" style="flex: 1; border-color: var(--accent); background: rgba(99, 102, 241, 0.05);">
                            <span style="font-size: 1.25rem; margin-right: 8px;">💳</span> Card
                        </button>
                        <button class="btn btn-outline" style="flex: 1; opacity: 0.6;">
                            <span style="font-size: 1.25rem; margin-right: 8px;">📱</span> UPI
                        </button>
                    </div>

                    <form id="payment-form">
                        <div class="form-group">
                            <label class="form-label">Card Number</label>
                            <input type="text" class="form-input" required placeholder="0000 0000 0000 0000">
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-lg); margin-bottom: var(--space-2xl);">
                            <div class="form-group" style="margin-bottom: 0;">
                                <label class="form-label">Expiry Date</label>
                                <input type="text" class="form-input" required placeholder="MM/YY">
                            </div>
                            <div class="form-group" style="margin-bottom: 0;">
                                <label class="form-label">CVV</label>
                                <input type="password" class="form-input" required placeholder="***">
                            </div>
                        </div>
                        <button type="submit" id="pay-button" class="btn btn-primary" style="width: 100%; padding: 1.125rem;">
                            <span id="pay-text">Pay ${orderData.totalPrice}</span>
                        </button>
                    </form>
                `;
            case 4:
                return `
                    <div style="text-align: center; padding: var(--space-2xl) 0;">
                        <div style="width: 80px; height: 80px; background: #D1FAE5; color: #059669; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2.5rem; margin: 0 auto var(--space-xl);">✓</div>
                        <h2 style="font-size: 2.25rem; margin-bottom: var(--space-md);">Booking Confirmed!</h2>
                        <p class="text-muted" style="margin-bottom: var(--space-3xl); max-width: 400px; margin-left: auto; margin-right: auto;">
                            Your order has been processed successfully. A confirmation email with your ticket has been sent to john@example.com.
                        </p>
                        
                        <div style="display: flex; flex-direction: column; gap: var(--space-md);">
                            <a href="#ticket/TXN-123456" class="btn btn-primary" style="padding: 1rem;">View Your Ticket</a>
                            <a href="#home" class="btn btn-ghost">Back to Home</a>
                        </div>
                    </div>
                `;
        }
    };

    const attachEvents = () => {
        const form1 = document.getElementById('step-1-form');
        if (form1) {
            form1.addEventListener('submit', (e) => {
                e.preventDefault();
                changeStep(2);
            });
        }

        const payForm = document.getElementById('payment-form');
        if (payForm) {
            payForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const btn = document.getElementById('pay-button');
                const text = document.getElementById('pay-text');
                btn.disabled = true;
                text.innerHTML = '<span class="skeleton-text" style="width: 60px; display: inline-block;"></span> Processing...';

                setTimeout(() => {
                    changeStep(4);
                    showToast('Payment Successful!', 'success');
                }, 2000);
            });
        }
    };

    window.changeStep = (step) => {
        currentStep = step;
        render();
        window.scrollTo(0, 0);

        if (window.gsap) {
            gsap.from('.card', { opacity: 0, x: 20, duration: 0.4, ease: "power2.out" });
        }
    };

    render();
};
