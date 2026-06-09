# Modern Login Webpage

Sebuah webpage login yang modern dan responsif yang dibuat dengan HTML, CSS, dan JavaScript vanilla.

## 🎨 Fitur

- **Modern Design**: Interface yang sleek dengan gradient backgrounds dan animasi smooth
- **Form Validation**: Validasi real-time untuk username/email dan password
- **Password Toggle**: Tombol untuk menampilkan/menyembunyikan password
- **Remember Me**: Opsi untuk mengingat username dengan localStorage
- **Responsive Design**: Dioptimalkan untuk desktop dan mobile
- **Animasi**: Animasi smooth untuk elemen-elemen UI
- **User Feedback**: Pesan error dan success yang informatif

## 📁 Struktur File

```
login-webpage/
├── index.html      # Struktur halaman login
├── style.css       # Styling dan animasi
├── script.js       # Validasi dan interaktivitas
└── README.md       # Dokumentasi
```

## 🚀 Cara Menggunakan

1. **Clone repository ini:**
   ```bash
   git clone https://github.com/fredyqaz/login-webpage.git
   ```

2. **Buka file `index.html` di browser:**
   - Cukup buka file `index.html` dengan double-click, atau
   - Gunakan Live Server di VS Code

3. **Mulai gunakan:**
   - Masukkan username atau email
   - Masukkan password
   - Klik tombol "Masuk"

## ✅ Validasi Form

### Username/Email:
- Tidak boleh kosong
- Jika menggunakan email, harus format valid (nama@domain.com)
- Jika menggunakan username, minimal 3 karakter
- Username hanya boleh berisi huruf, angka, titik, dan garis bawah

### Password:
- Tidak boleh kosong
- Minimal 6 karakter

## 🎯 Fitur Interaktif

### Toggle Password
Klik ikon mata untuk menampilkan/menyembunyikan password.

### Remember Me
Centang "Ingat saya" untuk menyimpan username Anda. Username akan dimuat otomatis saat Anda kembali ke halaman ini.

### Real-time Validation
Validasi dilakukan saat input blur (ketika field kehilangan focus) untuk memberikan feedback yang cepat.

## 🔧 Kustomisasi

### Mengubah Warna
Edit variabel CSS di `style.css`:

```css
:root {
    --primary-color: #6366f1;      /* Warna utama */
    --primary-dark: #4f46e5;       /* Warna gelap */
    --danger-color: #ef4444;       /* Warna error */
    --success-color: #10b981;      /* Warna sukses */
    /* ... lebih banyak variabel */
}
```

### Mengubah Pesan
Edit pesan validasi di `script.js` di dalam fungsi `validateUsername()` dan `validatePassword()`.

### Mengintegrasikan Backend
Di `script.js`, fungsi `performLogin()` bisa dimodifikasi untuk melakukan API call ke backend Anda:

```javascript
// Ganti setTimeout dengan fetch API
fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
})
.then(response => response.json())
.then(data => {
    if (data.success) {
        // Tampilkan success message
        // Redirect ke dashboard
    }
})
```

## 📱 Responsive

Webpage ini fully responsive dan dapat digunakan di:
- Desktop (1920px dan lebih besar)
- Tablet (768px - 1024px)
- Mobile (360px - 767px)

## 🎬 Animasi

- **Slide Up**: Form login muncul dengan animasi slide from bottom
- **Float**: Dekorasi background circles bergerak smooth
- **Hover Effects**: Tombol dan link memiliki hover animation
- **Focus States**: Input fields menampilkan visual feedback saat fokus

## 📝 Lisensi

Free to use untuk keperluan personal dan komersial.

## 👨‍💻 Author

Dibuat dengan ❤️ oleh Fredy Qaz

---

**Catatan:** Ini adalah contoh frontend only. Untuk production, tambahkan:
- Backend authentication
- HTTPS
- Password hashing
- Rate limiting
- CSRF protection
