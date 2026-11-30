import axios from 'axios';

const base = axios.create({
    baseURL: 'https://vuyovfgqdjitpjkwnyoj.supabase.com',
    headers: {
        'apiKey': 'sb_publishable_zapESYs4EJ8Rk-4WG76UpQ_C1d-MZqX',
        'Content-Type': 'application/json',
    },
});

const api = base.create({
    ...base.defaults,
    baseURL: `${base.defaults.baseURL}/rest/v1`,
});

export default api;