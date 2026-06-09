// DOM Elements
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const togglePasswordBtn = document.getElementById('togglePassword');
const rememberMeCheckbox = document.getElementById('rememberMe');
const usernameError = document.getElementById('usernameError');
const passwordError = document.getElementById('passwordError');
const successMessage = document.getElementById('successMessage');

// Toggle Password Visibility
togglePasswordBtn.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    
    // Change eye icon
    const eyeIcon = togglePasswordBtn.querySelector('.eye-icon');
    eyeIcon.textContent = type === 'password' ? '👁️' : '👁️‍🗨️';
});

// Validate Username/Email
function validateUsername(username) {
    const usernameRegex = /^[a-zA-Z0-9_.-]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (username.length === 0) {
        return { valid: false, message: 'Username atau email tidak boleh kosong' };
    }
    
    if (username.includes('@')) {
        if (!emailRegex.test(username)) {
            return { valid: false, message: 'Format email tidak valid' };
        }
    } else {
        if (username.length < 3) {
            return { valid: false, message: 'Username minimal 3 karakter' };
        }
        if (!usernameRegex.test(username)) {
            return { valid: false, message: 'Username hanya boleh berisi huruf, angka, titik, dan garis bawah' };
        }
    }
    
    return { valid: true, message: '' };
}

// Validate Password
function validatePassword(password) {
    if (password.length === 0) {
        return { valid: false, message: 'Password tidak boleh kosong' };
    }
    
    if (password.length < 6) {
        return { valid: false, message: 'Password minimal 6 karakter' };
    }
    
    return { valid: true, message: '' };
}

// Real-time Username Validation
usernameInput.addEventListener('blur', function() {
    const validation = validateUsername(this.value);
    if (!validation.valid && this.value.length > 0) {
        usernameError.textContent = validation.message;
        this.style.borderColor = '#ef4444';
    } else {
        usernameError.textContent = '';
        this.style.borderColor = '#e5e7eb';
    }
});

usernameInput.addEventListener('focus', function() {
    usernameError.textContent = '';
    if (!this.value) {
        this.style.borderColor = '#6366f1';
    }
});

// Real-time Password Validation
passwordInput.addEventListener('blur', function() {
    const validation = validatePassword(this.value);
    if (!validation.valid && this.value.length > 0) {
        passwordError.textContent = validation.message;
        this.style.borderColor = '#ef4444';
    } else {
        passwordError.textContent = '';
        this.style.borderColor = '#e5e7eb';
    }
});

passwordInput.addEventListener('focus', function() {
    passwordError.textContent = '';
    if (!this.value) {
        this.style.borderColor = '#6366f1';
    }
});

// Form Submit Handler
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    
    // Clear previous errors
    usernameError.textContent = '';
    passwordError.textContent = '';
    usernameInput.style.borderColor = '#e5e7eb';
    passwordInput.style.borderColor = '#e5e7eb';
    
    // Validate both fields
    const usernameValidation = validateUsername(username);
    const passwordValidation = validatePassword(password);
    
    let isValid = true;
    
    if (!usernameValidation.valid) {
        usernameError.textContent = usernameValidation.message;
        usernameInput.style.borderColor = '#ef4444';
        isValid = false;
    }
    
    if (!passwordValidation.valid) {
        passwordError.textContent = passwordValidation.message;
        passwordInput.style.borderColor = '#ef4444';
        isValid = false;
    }
    
    if (isValid) {
        // Simulate login process
        performLogin(username, password);
    }
});

// Perform Login
function performLogin(username, password) {
    // Disable button during login
    const loginBtn = document.querySelector('.login-btn');
    const originalText = loginBtn.textContent;
    loginBtn.disabled = true;
    loginBtn.textContent = 'Sedang Masuk...';
    
    // Simulate API call (2 second delay)
    setTimeout(() => {
        // Show success message
        successMessage.classList.add('show');
        
        // Save credentials if "Remember Me" is checked
        if (rememberMeCheckbox.checked) {
            localStorage.setItem('rememberedUsername', username);
        } else {
            localStorage.removeItem('rememberedUsername');
        }
        
        // Log success (in real app, this would be API response)
        console.log('Login berhasil untuk:', username);
        
        // Reset form after 2 seconds
        setTimeout(() => {
            loginForm.reset();
            successMessage.classList.remove('show');
            loginBtn.disabled = false;
            loginBtn.textContent = originalText;
            
            // In real application, redirect to dashboard
            // window.location.href = '/dashboard';
        }, 2000);
    }, 1500);
}

// Load remembered username on page load
window.addEventListener('DOMContentLoaded', function() {
    const rememberedUsername = localStorage.getItem('rememberedUsername');
    if (rememberedUsername) {
        usernameInput.value = rememberedUsername;
        rememberMeCheckbox.checked = true;
    }
});

// Clear success message when user starts typing
usernameInput.addEventListener('input', function() {
    if (successMessage.classList.contains('show')) {
        successMessage.classList.remove('show');
    }
});

passwordInput.addEventListener('input', function() {
    if (successMessage.classList.contains('show')) {
        successMessage.classList.remove('show');
    }
});