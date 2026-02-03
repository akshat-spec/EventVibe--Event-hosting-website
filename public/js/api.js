const API_BASE = '/api';

export const fetchData = async (endpoint, options = {}) => {
    try {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            }
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Request failed');
        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};

export const auth = {
    login: (credentials) => fetchData('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
    register: (userData) => fetchData('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
    logout: () => fetchData('/auth/logout', { method: 'POST' }),
    updateRole: (role) => fetchData('/auth/role', { method: 'PATCH', body: JSON.stringify({ role }) })
};

export const events = {
    getAll: (search = '') => fetchData(`/events?search=${search}`),
    getOne: (id) => fetchData(`/events/${id}`),
    create: (data) => fetchData('/events', { method: 'POST', body: JSON.stringify(data) })
};
