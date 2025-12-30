// src/lib/constants.ts
const API_URL = `${import.meta.env.VITE_API_URL}/api/v1` || 'https://api.example.com';
const TIMEOUT = 5000;
const MAX_RETRIES = 3;

export { API_URL, TIMEOUT, MAX_RETRIES };