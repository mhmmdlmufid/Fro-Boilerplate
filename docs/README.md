# 🚀 Web Boilerplate

Boilerplate siap pakai untuk semua project web.

---

## 📦 Isi Package

### File Wajib (Universal)
- `reset.css` - CSS reset untuk semua browser

### Pilih Salah Satu Versi:

**Versi Lite** (Untuk project sederhana)
- `style-lite.css` - 100 baris, fitur essensial
- `main-lite.js` - 15 fungsi paling sering dipakai
- `starter-template.html` - Template clean

**Versi Full** (Untuk project lengkap)
- `style.css` - 600 baris, 200+ utility classes
- `main.js` - 40+ helper functions
- `index.html` - Demo dengan semua fitur

### Dokumentasi
- `CHEATSHEET.md` - Panduan cepat (lihat ini dulu!)
- `README.md` - File ini

---

## 🎯 Kapan Pakai Yang Mana?

| Pakai **Lite** | Pakai **Full** |
|----------------|----------------|
| Landing page | Dashboard |
| Portfolio | Admin panel |
| Company profile | E-commerce |
| Blog sederhana | Web app |

---

## ⚡ Quick Start

### 1. Setup Folder
```bash
mkdir my-project
cd my-project
mkdir css js images
```

### 2. Copy Files

**Lite Version:**
```
my-project/
├── css/
│   ├── reset.css
│   └── style-lite.css
├── js/
│   └── main-lite.js
└── starter-template.html
```

**Full Version:**
```
my-project/
├── css/
│   ├── reset.css
│   └── style.css
├── js/
│   └── main.js
└── index.html
```

### 3. Buka & Edit
- Buka `starter-template.html` atau `index.html`
- Ganti teks & konten
- Done! 🎉

---

## 📚 Cara Pakai

### HTML Structure
```html
<!DOCTYPE html>
<html lang="id">
<head>
    <link rel="stylesheet" href="css/reset.css">
    <link rel="stylesheet" href="css/style-lite.css">
</head>
<body>
    <div class="container">
        <h1 class="text-xl font-bold">Hello World</h1>
        <button class="btn btn-primary">Click Me</button>
    </div>
    
    <script src="js/main-lite.js"></script>
</body>
</html>
```

### CSS Classes (Top 10)
```html
<div class="container">          <!-- Container centered -->
<div class="grid grid-3">        <!-- 3 columns -->
<div class="flex-between">       <!-- Flex space-between -->
<div class="card">               <!-- Card component -->
<button class="btn btn-primary"> <!-- Button primary -->
<div class="mb-2">               <!-- Margin bottom -->
<h1 class="text-xl font-bold">  <!-- Large bold text -->
<div class="text-center">        <!-- Center text -->
<div class="hidden">             <!-- Hide element -->
<div class="shadow">             <!-- Box shadow -->
```

### JavaScript (Top 10)
```javascript
// DOM
$('.selector')                    // Query selector
$$('.selector')                   // Query all

// Show/Hide
show(element)                     // Remove 'hidden'
hide(element)                     // Add 'hidden'

// AJAX
await fetchData('/api/users')     // GET request
await postData('/api', data)      // POST request

// Validation
validateEmail('test@mail.com')    // true/false
validateRequired(value)           // true/false

// Notification
toast('Success!', 'success')      // Toast popup

// Storage
setStorage('key', data)           // Save to localStorage
getStorage('key')                 // Get from localStorage

// String
formatCurrency(1500000)           // "Rp 1.500.000"

// Performance
debounce(fn, 300)                 // Debounce function
```

**Lihat CHEATSHEET.md untuk dokumentasi lengkap!**

---

## 💡 Contoh Lengkap

### Form dengan Validation
```html
<form id="myForm">
    <div class="form-group">
        <label class="form-label">Email</label>
        <input type="email" id="email" class="form-input">
    </div>
    <button type="submit" class="btn btn-primary">Submit</button>
</form>

<script>
ready(() => {
    $('#myForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = $('#email').value;
        
        if (!validateEmail(email)) {
            toast('Email tidak valid', 'danger');
            return;
        }
        
        toast('Berhasil!', 'success');
    });
});
</script>
```

### Fetch Data dari API
```javascript
ready(async () => {
    try {
        const users = await fetchData('/api/users');
        $('#container').innerHTML = users.map(u => `
            <div class="card mb-2">
                <h3>${u.name}</h3>
                <p>${u.email}</p>
            </div>
        `).join('');
    } catch (error) {
        toast('Error loading data', 'danger');
    }
});
```

---

## 🎨 Customization

### Ganti Warna
Edit di `style.css` atau `style-lite.css`:
```css
:root {
    --primary: #3b82f6;  /* Ganti dengan warna favorit */
    --success: #10b981;
    --danger: #ef4444;
}
```

### Tambah Custom CSS
```html
<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/custom.css"> <!-- Your custom CSS -->
```

---

## 🐛 Troubleshooting

**CSS tidak apply?**
- Cek urutan: `reset.css` harus sebelum `style.css`

**JavaScript error?**
- Pastikan script di akhir `</body>`
- Wrap code dalam `ready(() => { ... })`

**Class tidak work?**
- Lihat CHEATSHEET.md, mungkin typo di nama class

---

## 📖 Belajar Lebih Lanjut

1. Baca **CHEATSHEET.md** - Quick reference semua fitur
2. Buka **index.html** di browser - Lihat demo
3. Edit **starter-template.html** - Mulai project pertama

---

## 🎯 Tips

- ✅ Mulai dengan **Lite**, upgrade ke **Full** jika butuh
- ✅ Simpan boilerplate di **GitHub**, clone tiap mulai project
- ✅ Gunakan **debounce** untuk search/input yang trigger API
- ✅ Selalu **try-catch** untuk async operations
- ✅ Combine **multiple classes** untuk hasil maksimal

---

**Made with ❤️ for Indonesian Developers**

Happy Coding! 🚀