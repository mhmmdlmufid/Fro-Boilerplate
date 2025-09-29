/**
 * MAIN LITE - Minimal JavaScript Utilities
 * Hanya fungsi yang paling sering dipakai
 */

/* DOM Utilities */
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
}

/* Show/Hide */
const show = (el) => el.classList.remove('hidden');
const hide = (el) => el.classList.add('hidden');
const toggle = (el) => el.classList.toggle('hidden');

/* AJAX */
async function fetchData(url, options = {}) {
    try {
        const res = await fetch(url, options);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
    } catch (err) {
        console.error('Fetch error:', err);
        throw err;
    }
}

async function postData(url, data) {
    return fetchData(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
}

/* Validation */
const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const validateRequired = (val) => val.trim() !== '';

/* Alert */
function toast(msg, type = 'success', duration = 3000) {
    let container = $('#toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.style.cssText = 'position:fixed;top:20px;right:20px;z-index:9999';
        document.body.appendChild(container);
    }
    
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = msg;
    alert.style.cssText = 'min-width:250px;margin-bottom:10px';
    
    container.appendChild(alert);
    setTimeout(() => alert.remove(), duration);
}

/* Storage */
const setStorage = (key, val) => {
    try {
        localStorage.setItem(key, JSON.stringify(val));
        return true;
    } catch { return false; }
};

const getStorage = (key) => {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch { return null; }
};

/* String Utils */
const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
const formatNumber = (num) => num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const formatCurrency = (amount) => 'Rp ' + formatNumber(amount);

/* Debounce */
function debounce(fn, wait = 300) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => fn(...args), wait);
    };
}

/* Smooth Scroll */
function scrollTo(target, offset = 0) {
    const el = typeof target === 'string' ? $(target) : target;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
}

/* Auto init */
ready(() => {
    // Smooth scroll untuk anchor links
    $$('a[href^="#"]').forEach(a => {
        a.addEventListener('click', (e) => {
            e.preventDefault();
            const target = a.getAttribute('href');
            if (target !== '#') scrollTo(target, 80);
        });
    });
    
    console.log('✓ Main lite loaded');
});