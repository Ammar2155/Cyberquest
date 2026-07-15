document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const togglePassword = document.querySelector('#togglePassword');
    const passwordField = document.querySelector('#password');

    // 1. Toggle Password Visibility
    if (togglePassword) {
        togglePassword.addEventListener('click', function () {
            const type = passwordField.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordField.setAttribute('type', type);
            this.classList.toggle('fa-eye-slash');
        });
    }

    // 2. Handle Login Redirection
    // In a real backend, you'd verify credentials here. 
    // For CA-1, we simulate a successful login.
    const loginBtn = document.querySelector('.button-link');
    if (loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            const user = document.getElementById('username').value;
            if (user) {
                localStorage.setItem('currentUser', user); // Store username for the dashboard
            }
        });
    }
});