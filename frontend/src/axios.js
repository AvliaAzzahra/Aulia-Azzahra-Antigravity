import axios from 'axios';

const instance = axios.create({
    baseURL: 'http://localhost:8000',
    withCredentials: true,
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    }
});

// CSRF handling for Laravel Sanctum
instance.interceptors.request.use(async (config) => {
    if (config.method !== 'get' && config.method !== 'options') {
        // You would typically ensure CSRF cookie is present before state-changing requests
        // e.g., await axios.get('http://localhost:8000/sanctum/csrf-cookie', { withCredentials: true });
    }
    return config;
});

export default instance;
