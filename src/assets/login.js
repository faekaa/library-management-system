// Client-side validation for login form
(function () {
    const form = document.querySelector('.login-form');
    if (!form) return;
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');

    function isValidEmail(value) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(value);
    }

    function validateEmail() {
        const val = email.value.trim();
        if (!val) {
            emailError.textContent = 'Email is required.';
            return false;
        }
        if (!isValidEmail(val)) {
            emailError.textContent = 'Please enter a valid email address.';
            return false;
        }
        emailError.textContent = '';
        return true;
    }

    function validatePassword() {
        const val = password.value || '';
        if (!val) {
            passwordError.textContent = 'Password is required.';
            return false;
        }
        if (val.length < 8) {
            passwordError.textContent = 'Password must be at least 8 characters.';
            return false;
        }
        passwordError.textContent = '';
        return true;
    }

    email.addEventListener('input', validateEmail);
    password.addEventListener('input', validatePassword);

    form.addEventListener('submit', function (e) {
        const emailOk = validateEmail();
        const passOk = validatePassword();
        if (!emailOk || !passOk) {
            e.preventDefault();
            if (!emailOk) email.focus();
            else password.focus();
        }
    });
})();
