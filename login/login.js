document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('error-message');
    const passwordToggle = document.getElementById('password-toggle');
    const passwordInput = document.getElementById('password');
    
    // Password visibility toggle with animation
    passwordToggle.addEventListener('click', function() {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        passwordToggle.textContent = type === 'password' ? '👁️' : '👁️‍🗨️';
        passwordToggle.classList.add('animate__animated', 'animate__pulse');
        setTimeout(() => passwordToggle.classList.remove('animate__animated', 'animate__pulse'), 500);
    });

    loginForm.addEventListener('submit', async function(event) {
        event.preventDefault();
        
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;
        const button = loginForm.querySelector('button');
        const buttonText = button.querySelector('.button-text');
        
        // Validation with animation
        if (!username || !password) {
            showError('Please fill in all fields');
            return;
        }

        // Show loading state
        button.classList.add('loading');
        buttonText.textContent = 'Logging in...';
        errorMessage.classList.add('d-none');
        button.disabled = true;

        try {
            const regUsername = localStorage.getItem('registeredUsername');
            const regPassword = localStorage.getItem('registeredPassword');

            // Simulate network delay for better UX
            await new Promise(resolve => setTimeout(resolve, 800));

            if (username === regUsername && password === regPassword) {
                // Login successful
                localStorage.setItem('isLoggedIn', 'true');
                button.classList.remove('btn-primary');
                button.classList.add('btn-success');
                buttonText.textContent = 'Success!';
                
                // Success animation and redirect
                loginForm.classList.add('animate__animated', 'animate__fadeOutUp');
                setTimeout(() => {
                    window.location.href = '../web.html';
                }, 1000);
            } else {
                throw new Error('Invalid username or password');
            }
        } catch (error) {
            showError(error.message);
            button.classList.remove('loading');
            button.disabled = false;
            buttonText.textContent = 'Login';
        }
    });

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.remove('d-none');
        errorMessage.classList.add('animate__animated', 'animate__shakeX');
        
        // Highlight invalid fields
        const inputs = loginForm.querySelectorAll('input');
        inputs.forEach(input => {
            if (!input.value) {
                input.classList.add('is-invalid');
                input.parentElement.classList.add('animate__animated', 'animate__shakeX');
                setTimeout(() => {
                    input.parentElement.classList.remove('animate__animated', 'animate__shakeX');
                }, 1000);
            }
        });

        setTimeout(() => {
            errorMessage.classList.remove('animate__animated', 'animate__shakeX');
        }, 1000);

        // Remove invalid state on input
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                this.classList.remove('is-invalid');
            });
        });
    }
});