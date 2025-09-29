/**
 * MAIN.JS - Universal JavaScript Utilities
 * Kumpulan fungsi helper yang siap pakai untuk berbagai project
 */

/* ============================================
   DOM UTILITIES
   ============================================ */

/**
 * DOM Ready - Jalankan kode setelah DOM siap
 * @param {Function} fn - Fungsi yang akan dijalankan
 */
function ready(fn) {
    if (document.readyState !== 'loading') {
        fn();
    } else {
        document.addEventListener('DOMContentLoaded', fn);
    }
}

/**
 * Query Selector - Shorthand untuk querySelector
 * @param {string} selector - CSS selector
 * @returns {Element} Element yang ditemukan
 */
const $ = (selector) => document.querySelector(selector);

/**
 * Query Selector All - Shorthand untuk querySelectorAll
 * @param {string} selector - CSS selector
 * @returns {NodeList} NodeList element yang ditemukan
 */
const $$ = (selector) => document.querySelectorAll(selector);

/**
 * Create Element dengan attributes
 * @param {string} tag - Tag name
 * @param {Object} attrs - Attributes object
 * @param {string} content - Inner content
 * @returns {Element} Element yang dibuat
 */
function createElement(tag, attrs = {}, content = '') {
    const element = document.createElement(tag);
    
    Object.entries(attrs).forEach(([key, value]) => {
        if (key === 'className') {
            element.className = value;
        } else if (key === 'dataset') {
            Object.entries(value).forEach(([dataKey, dataValue]) => {
                element.dataset[dataKey] = dataValue;
            });
        } else {
            element.setAttribute(key, value);
        }
    });
    
    if (content) {
        element.innerHTML = content;
    }
    
    return element;
}

/* ============================================
   SHOW/HIDE UTILITIES
   ============================================ */

/**
 * Show element
 * @param {Element} element - Element yang akan ditampilkan
 */
function show(element) {
    element.classList.remove('hidden');
}

/**
 * Hide element
 * @param {Element} element - Element yang akan disembunyikan
 */
function hide(element) {
    element.classList.add('hidden');
}

/**
 * Toggle visibility
 * @param {Element} element - Element yang akan di-toggle
 */
function toggle(element) {
    element.classList.toggle('hidden');
}

/**
 * Fade In element
 * @param {Element} element - Element yang akan fade in
 * @param {number} duration - Durasi animasi (ms)
 */
function fadeIn(element, duration = 300) {
    element.style.opacity = 0;
    element.classList.remove('hidden');
    
    let start = null;
    function animate(timestamp) {
        if (!start) start = timestamp;
        const progress = timestamp - start;
        element.style.opacity = Math.min(progress / duration, 1);
        
        if (progress < duration) {
            requestAnimationFrame(animate);
        }
    }
    
    requestAnimationFrame(animate);
}

/**
 * Fade Out element
 * @param {Element} element - Element yang akan fade out
 * @param {number} duration - Durasi animasi (ms)
 */
function fadeOut(element, duration = 300) {
    let start = null;
    function animate(timestamp) {
        if (!start) start = timestamp;
        const progress = timestamp - start;
        element.style.opacity = 1 - Math.min(progress / duration, 1);
        
        if (progress < duration) {
            requestAnimationFrame(animate);
        } else {
            element.classList.add('hidden');
        }
    }
    
    requestAnimationFrame(animate);
}

/* ============================================
   AJAX/FETCH UTILITIES
   ============================================ */

/**
 * Fetch data dari API
 * @param {string} url - URL endpoint
 * @param {Object} options - Fetch options
 * @returns {Promise} Promise dengan response data
 */
async function fetchData(url, options = {}) {
    try {
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Fetch error:', error);
        throw error;
    }
}

/**
 * POST request
 * @param {string} url - URL endpoint
 * @param {Object} data - Data yang akan dikirim
 * @returns {Promise} Promise dengan response data
 */
async function postData(url, data) {
    return fetchData(url, {
        method: 'POST',
        body: JSON.stringify(data)
    });
}

/**
 * PUT request
 * @param {string} url - URL endpoint
 * @param {Object} data - Data yang akan dikirim
 * @returns {Promise} Promise dengan response data
 */
async function putData(url, data) {
    return fetchData(url, {
        method: 'PUT',
        body: JSON.stringify(data)
    });
}

/**
 * DELETE request
 * @param {string} url - URL endpoint
 * @returns {Promise} Promise dengan response data
 */
async function deleteData(url) {
    return fetchData(url, {
        method: 'DELETE'
    });
}

/* ============================================
   FORM VALIDATION
   ============================================ */

/**
 * Validasi email
 * @param {string} email - Email yang akan divalidasi
 * @returns {boolean} True jika valid
 */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Validasi required field
 * @param {string} value - Value yang akan divalidasi
 * @returns {boolean} True jika tidak kosong
 */
function validateRequired(value) {
    return value.trim() !== '';
}

/**
 * Validasi minimal length
 * @param {string} value - Value yang akan divalidasi
 * @param {number} minLength - Panjang minimal
 * @returns {boolean} True jika memenuhi syarat
 */
function validateMinLength(value, minLength) {
    return value.trim().length >= minLength;
}

/**
 * Validasi maksimal length
 * @param {string} value - Value yang akan divalidasi
 * @param {number} maxLength - Panjang maksimal
 * @returns {boolean} True jika memenuhi syarat
 */
function validateMaxLength(value, maxLength) {
    return value.trim().length <= maxLength;
}

/**
 * Validasi angka
 * @param {string} value - Value yang akan divalidasi
 * @returns {boolean} True jika angka
 */
function validateNumber(value) {
    return !isNaN(value) && value.trim() !== '';
}

/**
 * Validasi phone number (Indonesia)
 * @param {string} phone - Nomor telepon
 * @returns {boolean} True jika valid
 */
function validatePhone(phone) {
    const re = /^(\+62|62|0)[0-9]{9,12}$/;
    return re.test(phone.replace(/[\s-]/g, ''));
}

/**
 * Validasi URL
 * @param {string} url - URL yang akan divalidasi
 * @returns {boolean} True jika valid
 */
function validateURL(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

/* ============================================
   ALERT/NOTIFICATION UTILITIES
   ============================================ */

/**
 * Create alert element
 * @param {string} message - Pesan alert
 * @param {string} type - Tipe alert (success, danger, warning, info)
 * @returns {Element} Alert element
 */
function createAlert(message, type = 'success') {
    const alert = createElement('div', {
        className: `alert alert-${type}`
    }, message);
    return alert;
}

/**
 * Show alert di container tertentu
 * @param {string} containerId - ID container
 * @param {string} message - Pesan alert
 * @param {string} type - Tipe alert
 * @param {number} duration - Durasi tampil (ms), 0 = permanent
 */
function showAlert(containerId, message, type = 'success', duration = 3000) {
    const container = $(containerId);
    if (!container) return;
    
    const alert = createAlert(message, type);
    container.appendChild(alert);
    
    if (duration > 0) {
        setTimeout(() => {
            fadeOut(alert, 300);
            setTimeout(() => alert.remove(), 300);
        }, duration);
    }
}

/**
 * Simple toast notification
 * @param {string} message - Pesan toast
 * @param {string} type - Tipe toast
 * @param {number} duration - Durasi tampil (ms)
 */
function toast(message, type = 'success', duration = 3000) {
    let toastContainer = $('#toast-container');
    
    if (!toastContainer) {
        toastContainer = createElement('div', {
            id: 'toast-container',
            style: 'position: fixed; top: 20px; right: 20px; z-index: 9999;'
        });
        document.body.appendChild(toastContainer);
    }
    
    const toast = createAlert(message, type);
    toast.style.minWidth = '250px';
    toast.style.marginBottom = '10px';
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        fadeOut(toast, 300);
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

/* ============================================
   LOCAL STORAGE UTILITIES
   ============================================ */

/**
 * Set item ke local storage
 * @param {string} key - Key
 * @param {*} value - Value (akan di-stringify)
 */
function setStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error('LocalStorage error:', error);
        return false;
    }
}

/**
 * Get item dari local storage
 * @param {string} key - Key
 * @returns {*} Value (sudah di-parse)
 */
function getStorage(key) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (error) {
        console.error('LocalStorage error:', error);
        return null;
    }
}

/**
 * Remove item dari local storage
 * @param {string} key - Key
 */
function removeStorage(key) {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error('LocalStorage error:', error);
        return false;
    }
}

/**
 * Clear semua local storage
 */
function clearStorage() {
    try {
        localStorage.clear();
        return true;
    } catch (error) {
        console.error('LocalStorage error:', error);
        return false;
    }
}

/* ============================================
   STRING UTILITIES
   ============================================ */

/**
 * Capitalize first letter
 * @param {string} str - String input
 * @returns {string} String dengan huruf pertama kapital
 */
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Truncate text
 * @param {string} str - String input
 * @param {number} length - Panjang maksimal
 * @returns {string} String yang sudah di-truncate
 */
function truncate(str, length = 100) {
    return str.length > length ? str.substring(0, length) + '...' : str;
}

/**
 * Slugify string (untuk URL)
 * @param {string} str - String input
 * @returns {string} Slugified string
 */
function slugify(str) {
    return str
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

/**
 * Format number dengan separator
 * @param {number} num - Number input
 * @returns {string} Formatted number
 */
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/**
 * Format currency (IDR)
 * @param {number} amount - Jumlah
 * @returns {string} Formatted currency
 */
function formatCurrency(amount) {
    return 'Rp ' + formatNumber(amount);
}

/* ============================================
   DATE UTILITIES
   ============================================ */

/**
 * Format tanggal Indonesia
 * @param {Date|string} date - Date object atau string
 * @param {boolean} includeTime - Include waktu atau tidak
 * @returns {string} Formatted date
 */
function formatDate(date, includeTime = false) {
    const d = new Date(date);
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 
                   'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    
    const day = d.getDate();
    const month = months[d.getMonth()];
    const year = d.getFullYear();
    
    let result = `${day} ${month} ${year}`;
    
    if (includeTime) {
        const hours = String(d.getHours()).padStart(2, '0');
        const minutes = String(d.getMinutes()).padStart(2, '0');
        result += ` ${hours}:${minutes}`;
    }
    
    return result;
}

/**
 * Get relative time (contoh: "2 hari yang lalu")
 * @param {Date|string} date - Date object atau string
 * @returns {string} Relative time
 */
function getRelativeTime(date) {
    const d = new Date(date);
    const now = new Date();
    const diffMs = now - d;
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);
    
    if (diffSec < 60) return 'Baru saja';
    if (diffMin < 60) return `${diffMin} menit yang lalu`;
    if (diffHour < 24) return `${diffHour} jam yang lalu`;
    if (diffDay < 7) return `${diffDay} hari yang lalu`;
    if (diffDay < 30) return `${Math.floor(diffDay / 7)} minggu yang lalu`;
    if (diffDay < 365) return `${Math.floor(diffDay / 30)} bulan yang lalu`;
    return `${Math.floor(diffDay / 365)} tahun yang lalu`;
}

/* ============================================
   PERFORMANCE UTILITIES
   ============================================ */

/**
 * Debounce function
 * @param {Function} func - Fungsi yang akan di-debounce
 * @param {number} wait - Waktu tunggu (ms)
 * @returns {Function} Debounced function
 */
function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle function
 * @param {Function} func - Fungsi yang akan di-throttle
 * @param {number} limit - Time limit (ms)
 * @returns {Function} Throttled function
 */
function throttle(func, limit = 300) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/* ============================================
   ARRAY UTILITIES
   ============================================ */

/**
 * Shuffle array (random)
 * @param {Array} array - Array yang akan di-shuffle
 * @returns {Array} Shuffled array
 */
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

/**
 * Remove duplicates dari array
 * @param {Array} array - Array input
 * @returns {Array} Array tanpa duplikat
 */
function uniqueArray(array) {
    return [...new Set(array)];
}

/**
 * Group array by property
 * @param {Array} array - Array of objects
 * @param {string} key - Property key untuk grouping
 * @returns {Object} Grouped object
 */
function groupBy(array, key) {
    return array.reduce((result, item) => {
        const group = item[key];
        if (!result[group]) {
            result[group] = [];
        }
        result[group].push(item);
        return result;
    }, {});
}

/* ============================================
   EVENT UTILITIES
   ============================================ */

/**
 * Add event listener ke multiple elements
 * @param {string} selector - CSS selector
 * @param {string} event - Event name
 * @param {Function} handler - Event handler
 */
function onAll(selector, event, handler) {
    $(selector).forEach(element => {
        element.addEventListener(event, handler);
    });
}

/**
 * Trigger custom event
 * @param {Element} element - Target element
 * @param {string} eventName - Event name
 * @param {*} detail - Event detail data
 */
function triggerEvent(element, eventName, detail = {}) {
    const event = new CustomEvent(eventName, { detail });
    element.dispatchEvent(event);
}

/* ============================================
   SMOOTH SCROLL
   ============================================ */

/**
 * Smooth scroll to element
 * @param {string|Element} target - Target selector atau element
 * @param {number} offset - Offset dari top (px)
 */
function scrollTo(target, offset = 0) {
    const element = typeof target === 'string' ? $(target) : target;
    if (!element) return;
    
    const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({
        top: top,
        behavior: 'smooth'
    });
}

/**
 * Init smooth scroll untuk semua anchor links
 */
function initSmoothScroll() {
    onAll('a[href^="#"]', 'click', function(e) {
        e.preventDefault();
        const target = this.getAttribute('href');
        if (target === '#') return;
        scrollTo(target, 80);
    });
}

/* ============================================
   INITIALIZATION
   ============================================ */

// Auto init saat DOM ready
ready(() => {
    // Init smooth scroll
    initSmoothScroll();
    
    // Tambahkan inisialisasi lain di sini jika diperlukan
    console.log('🚀 Main.js loaded successfully!');
});