# 📚 Boilerplate Cheatsheet - Panduan Cepat

## 🎨 CSS UTILITIES

### Layout & Container
```html
<div class="container">          <!-- Max-width 1200px, centered -->
<div class="container-sm">        <!-- Max-width 768px -->
<div class="container-lg">        <!-- Max-width 1400px -->
```

### Grid System
```html
<div class="grid grid-2">         <!-- 2 kolom -->
<div class="grid grid-3">         <!-- 3 kolom -->
<div class="grid grid-4">         <!-- 4 kolom -->
<div class="grid gap-lg">         <!-- Dengan gap besar -->
```

### Flexbox
```html
<div class="flex">                <!-- Display flex -->
<div class="flex-center">         <!-- Center horizontal & vertical -->
<div class="flex-between">        <!-- Space between -->
<div class="flex-col">            <!-- Flex direction column -->
```

### Spacing
```html
<!-- Margin -->
<div class="m-2">                 <!-- Margin semua sisi -->
<div class="mt-2">                <!-- Margin top -->
<div class="mb-3">                <!-- Margin bottom -->
<div class="mx-auto">             <!-- Margin horizontal auto (center) -->

<!-- Padding -->
<div class="p-2">                 <!-- Padding semua sisi -->
<div class="px-2">                <!-- Padding horizontal -->
<div class="py-2">                <!-- Padding vertical -->
```
**Ukuran:** 0, 1 (0.5rem), 2 (1rem), 3 (1.5rem), 4 (2rem)

### Typography
```html
<h1 class="text-3xl">             <!-- Font size 2rem -->
<p class="text-base">             <!-- Font size 1rem (default) -->
<span class="text-sm">            <!-- Font size 0.875rem -->

<h2 class="font-bold">            <!-- Font weight 700 -->
<p class="font-semibold">         <!-- Font weight 600 -->

<div class="text-center">         <!-- Text align center -->
<div class="text-left">           <!-- Text align left -->
```
**Sizes:** xs, sm, base, lg, xl, 2xl, 3xl, 4xl, 5xl

### Colors
```html
<!-- Background -->
<div class="bg-primary">          <!-- Background biru -->
<div class="bg-success">          <!-- Background hijau -->
<div class="bg-danger">           <!-- Background merah -->
<div class="bg-light">            <!-- Background abu terang -->

<!-- Text -->
<p class="text-primary">          <!-- Text biru -->
<p class="text-gray">             <!-- Text abu-abu -->
<p class="text-white">            <!-- Text putih -->
```

### Display & Visibility
```html
<div class="hidden">              <!-- Display none -->
<div class="block">               <!-- Display block -->
<div class="flex">                <!-- Display flex -->
```

### Border & Shadow
```html
<div class="rounded">             <!-- Border radius 0.5rem -->
<div class="rounded-full">        <!-- Border radius 9999px (bulat) -->
<div class="shadow">              <!-- Box shadow medium -->
<div class="shadow-lg">           <!-- Box shadow large -->
```

---

## 🎯 COMPONENTS

### Buttons
```html
<button class="btn btn-primary">Primary</button>
<button class="btn btn-success">Success</button>
<button class="btn btn-danger">Danger</button>
<button class="btn btn-outline">Outline</button>

<!-- Sizes -->
<button class="btn btn-primary btn-sm">Small</button>
<button class="btn btn-primary btn-lg">Large</button>
<button class="btn btn-primary btn-block">Full Width</button>
```

### Cards
```html
<div class="card">
  <div class="card-header">Judul Card</div>
  <div class="card-body">Konten card di sini</div>
  <div class="card-footer">Footer opsional</div>
</div>
```

### Forms
```html
<div class="form-group">
  <label class="form-label" for="email">Email</label>
  <input type="email" id="email" class="form-input" placeholder="Email">
  <div class="form-help">Teks bantuan</div>
  <div class="form-error">Pesan error</div>
</div>

<textarea class="form-textarea"></textarea>
<select class="form-select"></select>
```

### Alerts
```html
<div class="alert alert-success">Berhasil!</div>
<div class="alert alert-danger">Error!</div>
<div class="alert alert-warning">Peringatan!</div>
<div class="alert alert-info">Informasi</div>
```

### Badges
```html
<span class="badge badge-primary">New</span>
<span class="badge badge-success">Active</span>
<span class="badge badge-danger">Hot</span>
```

### Tables
```html
<table class="table">
  <thead>
    <tr>
      <th>Header 1</th>
      <th>Header 2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Data 1</td>
      <td>Data 2</td>
    </tr>
  </tbody>
</table>
```

---

## ⚡ JAVASCRIPT FUNCTIONS

### DOM Utilities
```javascript
// Query selector
const el = $('selector');              // querySelector
const els = $$('selector');            // querySelectorAll

// Create element
const div = createElement('div', {
  className: 'card',
  id: 'myCard'
}, 'Content here');

// Show/Hide
show(element);                         // Hapus class 'hidden'
hide(element);                         // Tambah class 'hidden'
toggle(element);                       // Toggle class 'hidden'
fadeIn(element, 300);                  // Fade in (300ms)
fadeOut(element, 300);                 // Fade out (300ms)
```

### AJAX/Fetch
```javascript
// GET request
const data = await fetchData('https://api.example.com/users');

// POST request
const result = await postData('https://api.example.com/users', {
  name: 'John',
  email: 'john@example.com'
});

// PUT request
await putData('https://api.example.com/users/1', { name: 'Jane' });

// DELETE request
await deleteData('https://api.example.com/users/1');
```

### Form Validation
```javascript
validateEmail('test@email.com')        // true/false
validateRequired('value')              // true jika tidak kosong
validateMinLength('text', 5)           // true jika >= 5 karakter
validateMaxLength('text', 100)         // true jika <= 100 karakter
validateNumber('123')                  // true jika angka
validatePhone('08123456789')           // true jika format valid
validateURL('https://example.com')     // true jika URL valid
```

### Alerts & Notifications
```javascript
// Show alert dalam container
showAlert('#container', 'Pesan berhasil', 'success', 3000);
showAlert('#container', 'Terjadi error', 'danger', 3000);

// Toast notification (pojok kanan atas)
toast('Berhasil disimpan!', 'success', 3000);
toast('Error!', 'danger', 3000);
toast('Peringatan!', 'warning', 3000);

// Create alert element
const alert = createAlert('Pesan', 'success');
container.appendChild(alert);
```

### Local Storage
```javascript
// Set data
setStorage('user', { name: 'John', age: 25 });

// Get data
const user = getStorage('user');       // { name: 'John', age: 25 }

// Remove data
removeStorage('user');

// Clear semua
clearStorage();
```

### String Utilities
```javascript
capitalize('hello world')              // "Hello world"
truncate('Long text...', 10)           // "Long text..."
slugify('Hello World!')                // "hello-world"
formatNumber(1500000)                  // "1.500.000"
formatCurrency(1500000)                // "Rp 1.500.000"
```

### Date Utilities
```javascript
// Format tanggal Indonesia
formatDate(new Date())                 // "29 September 2025"
formatDate(new Date(), true)           // "29 September 2025 14:30"

// Relative time
getRelativeTime(yesterday)             // "1 hari yang lalu"
getRelativeTime(lastWeek)              // "1 minggu yang lalu"
```

### Performance Utilities
```javascript
// Debounce - tunggu user selesai mengetik
const search = debounce((query) => {
  console.log('Searching:', query);
}, 300);

input.addEventListener('input', (e) => search(e.target.value));

// Throttle - batasi eksekusi
const handleScroll = throttle(() => {
  console.log('Scrolling...');
}, 300);

window.addEventListener('scroll', handleScroll);
```

### Array Utilities
```javascript
shuffleArray([1, 2, 3, 4, 5])         // Random order
uniqueArray([1, 2, 2, 3, 3])          // [1, 2, 3]

// Group by property
const users = [
  { name: 'John', role: 'admin' },
  { name: 'Jane', role: 'user' }
];
groupBy(users, 'role')                // { admin: [...], user: [...] }
```

### Event Utilities
```javascript
// Add event ke multiple elements
onAll('.btn', 'click', (e) => {
  console.log('Button clicked');
});

// Trigger custom event
triggerEvent(element, 'customEvent', { data: 'value' });
```

### Scroll Utilities
```javascript
// Smooth scroll ke element
scrollTo('#section', 80);              // Offset 80px dari top
scrollTo(element, 0);                  // Direct element

// Auto init smooth scroll untuk anchor links
initSmoothScroll();                    // Sudah auto dijalankan
```

---

## 🚀 QUICK START

### 1. Setup HTML
```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Project</title>
  
  <link rel="stylesheet" href="css/reset.css">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <div class="container">
    <!-- Your content here -->
  </div>
  
  <script src="js/main.js"></script>
</body>
</html>
```

### 2. Contoh Struktur Page
```html
<div class="container">
  <!-- Header -->
  <header class="py-2 mb-3">
    <div class="flex-between">
      <h1 class="text-3xl font-bold">My Site</h1>
      <nav class="flex gap-lg">
        <a href="#home">Home</a>
        <a href="#about">About</a>
      </nav>
    </div>
  </header>

  <!-- Content -->
  <main>
    <section class="py-4">
      <h2 class="text-2xl font-bold mb-2">Section Title</h2>
      <div class="grid grid-3 gap-lg">
        <div class="card">Content 1</div>
        <div class="card">Content 2</div>
        <div class="card">Content 3</div>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="text-center py-3 mt-4">
    <p class="text-gray">&copy; 2025 My Site</p>
  </footer>
</div>
```

### 3. Contoh Form dengan Validation
```html
<form id="myForm">
  <div class="form-group">
    <label class="form-label" for="email">Email</label>
    <input type="email" id="email" class="form-input">
    <div class="form-error hidden" id="email-error">
      Email tidak valid
    </div>
  </div>
  <button type="submit" class="btn btn-primary">Submit</button>
</form>

<script>
ready(() => {
  $('#myForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = $('#email').value;
    
    if (!validateEmail(email)) {
      show($('#email-error'));
      return;
    }
    
    toast('Form berhasil disubmit!', 'success');
  });
});
</script>
```

---

## 💡 TIPS & BEST PRACTICES

### 1. Responsive Design
```html
<!-- Grid otomatis jadi 1 kolom di mobile -->
<div class="grid grid-3">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

### 2. Kombinasi Classes
```html
<!-- Kombinasikan utility classes -->
<button class="btn btn-primary btn-lg shadow-lg rounded-full">
  Big Button
</button>

<div class="card p-3 shadow-lg bg-light">
  Custom Card
</div>
```

### 3. Custom Styles
```css
/* Override di file terpisah atau inline */
.my-custom-class {
  /* Gunakan CSS variables */
  color: var(--primary);
  padding: var(--space-lg);
  border-radius: var(--radius-md);
}
```

### 4. Error Handling
```javascript
// Selalu gunakan try-catch untuk async
try {
  const data = await fetchData('/api/users');
  toast('Data berhasil dimuat', 'success');
} catch (error) {
  toast('Gagal memuat data', 'danger');
  console.error(error);
}
```

### 5. Performance
```javascript
// Gunakan debounce untuk search
const searchInput = $('#search');
const performSearch = debounce((query) => {
  fetchData(`/api/search?q=${query}`);
}, 300);

searchInput.addEventListener('input', (e) => {
  performSearch(e.target.value);
});
```

---

## 🎨 CSS VARIABLES

Customize dengan mengganti CSS variables di `:root`:

```css
:root {
  /* Colors */
  --primary: #3b82f6;
  --success: #10b981;
  --danger: #ef4444;
  
  /* Spacing */
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 1.5rem;
  
  /* Typography */
  --text-base: 1rem;
  --text-lg: 1.125rem;
  
  /* Border Radius */
  --radius-md: 0.5rem;
  
  /* Shadows */
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
}
```

---

## 📦 FILE STRUCTURE

```
project/
├── css/
│   ├── reset.css          # CSS reset
│   └── style.css          # Main styles
├── js/
│   └── main.js            # JavaScript utilities
├── images/                # Images folder
└── index.html             # Main HTML
```

---

## 🔗 QUICK LINKS

- **Dokumentasi lengkap**: Lihat komentar di setiap file
- **Contoh lengkap**: Buka `index.html` di browser
- **Customization**: Edit CSS variables di `style.css`

---

**Made with ❤️ for Indonesian Developers**