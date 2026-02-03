import { renderHome } from './pages/home.js';
import { renderLogin } from './pages/login.js';
import { renderRegister } from './pages/register.js';
import { renderHost } from './pages/host.js';
import { renderAbout } from './pages/about.js';
import { renderContact } from './pages/contact.js';
import { renderEvents } from './pages/events.js';
import { renderDetails } from './pages/details.js';
import { renderCheckout } from './pages/checkout.js';
import { renderTicket } from './pages/ticket.js';
import { renderAdmin } from './pages/admin.js';
import { renderUserDashboard } from './pages/user-dashboard.js';
import { auth } from './api.js';

const routes = {
    '': renderHome,
    'home': renderHome,
    'login': renderLogin,
    'register': renderRegister,
    'host': renderHost,
    'events': renderEvents,
    'event': renderDetails,
    'checkout': renderCheckout,
    'ticket': renderTicket,
    'admin': renderAdmin,
    'dashboard': renderUserDashboard,
    'about': renderAbout,
    'contact': renderContact,
};

const handleRouting = async () => {
    const app = document.getElementById('app');

    try {
        const hash = window.location.hash.replace('#', '') || '';
        const parts = hash.split('/');
        const route = parts[0];

        // Fade out current content
        if (window.gsap) {
            await gsap.to(app, { opacity: 0, y: 10, duration: 0.2, ease: "power2.in" });
        }

        if (routes[route]) {
            await routes[route]();
        } else {
            await renderHome();
        }

        // Scroll to top
        window.scrollTo(0, 0);

        // Fade in new content
        if (window.gsap) {
            gsap.fromTo(app, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
        }

    } catch (err) {
        console.error('Routing error:', err);
        app.innerHTML = `
            <div class="container" style="text-align: center; margin-top: 100px;">
                <h1 style="color: var(--accent);">Application Error</h1>
                <p>${err.message}</p>
                <button onclick="window.location.reload()" class="btn btn-primary" style="margin-top: 20px;">Retry</button>
            </div>
        `;
        gsap.to(app, { opacity: 1, y: 0, duration: 0.4 });
    }
};

window.addEventListener('hashchange', handleRouting);
window.addEventListener('load', handleRouting);

// Theme Management - Removed as we use a unified premium theme
/*
window.setTheme = (theme) => { ... }
*/

// Sticky Header
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (header) {
        if (window.scrollY > 20) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    }
});

// Global Toast System
window.showToast = (message, type = 'info') => {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    // Simple icon mapping
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ'
    };

    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || icons.info}</span>
        <span class="toast-message">${message}</span>
    `;

    container.appendChild(toast);

    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

// Global Logout
window.logoutUser = async () => {
    try {
        localStorage.removeItem('user');
        window.location.hash = '#login';
        location.reload();
    } catch (err) {
        console.error('Logout failed:', err);
        showToast('Logout failed', 'error');
    }
};

const init = async () => {
    // Default theme is already handled by style.css variables
    // setTheme(savedTheme); 

    try {
        const renderNav = () => {
            const nav = document.getElementById('main-nav');
            const user = JSON.parse(localStorage.getItem('user') || 'null');
            nav.innerHTML = `
                <a href="#home" class="nav-link">Home</a>
                <a href="#events" class="nav-link">Events</a>
                <a href="#host" class="nav-link">Host Event</a>
                ${user ? `<a href="#dashboard" class="nav-link">My Tickets</a>` : ''}
                <a href="#admin" class="nav-link">Admin</a>
                ${user ? `
                    <div style="display: flex; align-items: center; gap: var(--space-md);">
                        <span style="font-weight: 600; color: var(--accent);">Hi, ${user.name.split(' ')[0]}</span>
                        <a href="javascript:void(0)" onclick="logoutUser()" class="btn btn-outline" style="padding: 0.5rem 1rem;">Logout</a>
                    </div>
                ` : `
                    <div style="display: flex; gap: var(--space-md);">
                        <a href="#login" class="btn btn-ghost">Login</a>
                        <a href="#register" class="btn btn-primary">Sign Up</a>
                    </div>
                `}
            `;
        };
        renderNav();
        await handleRouting();
    } catch (err) {
        console.error('Initialization error:', err);
    }
};

init();
