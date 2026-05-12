// ==================== SIGNUP PAGE INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', function() {
    initializeSignupForm();
    initializeSocialSignup();
});

// ==================== SIGNUP FORM ====================

function initializeSignupForm() {
    const signupForm = document.getElementById('signupForm');
    if (!signupForm) return;

    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const fullName = document.getElementById('fullName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const agreeTerms = document.getElementById('agreeTerms').checked;

        // Clear previous errors
        clearAllErrors();

        // Validation
        if (!fullName) {
            showError('nameError', 'Full name is required');
            return;
        }

        if (fullName.length < 3) {
            showError('nameError', 'Name must be at least 3 characters');
            return;
        }

        if (!email) {
            showError('signupEmailError', 'Email is required');
            return;
        }

        if (!isValidEmail(email)) {
            showError('signupEmailError', 'Please enter a valid email');
            return;
        }

        if (!password) {
            showError('signupPasswordError', 'Password is required');
            return;
        }

        if (password.length < 8) {
            showError('signupPasswordError', 'Password must be at least 8 characters');
            return;
        }

        // Check password strength
        if (!isStrongPassword(password)) {
            showError('signupPasswordError', 'Password must contain uppercase, lowercase, and numbers');
            return;
        }

        if (password !== confirmPassword) {
            showError('confirmPasswordError', 'Passwords do not match');
            return;
        }

        if (!agreeTerms) {
            showError('termsError', 'You must agree to the terms');
            return;
        }

        // Show loading state
        const submitBtn = signupForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Creating Account...';

        try {
            // Create account
            const result = await createAccount(fullName, email, password);

            if (result.success) {
                // Show success message
                const formError = document.getElementById('signupFormError');
                formError.textContent = 'Account created! Redirecting to dashboard...';
                formError.style.color = 'var(--accent)';

                // Save user email
                localStorage.setItem('userEmail', email);

                // Redirect to dashboard
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
            } else {
                showError('signupFormError', result.error || 'Signup failed. Please try again.');
            }
        } catch (error) {
            showError('signupFormError', 'An error occurred. Please try again.');
            console.error('Signup error:', error);
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });

    // Real-time validation
    document.getElementById('fullName').addEventListener('input', () => {
        clearError('nameError');
    });

    document.getElementById('signupEmail').addEventListener('blur', () => {
        const email = document.getElementById('signupEmail').value.trim();
        if (email && !isValidEmail(email)) {
            showError('signupEmailError', 'Invalid email format');
        }
    });

    document.getElementById('signupEmail').addEventListener('input', () => {
        clearError('signupEmailError');
    });

    document.getElementById('signupPassword').addEventListener('input', () => {
        clearError('signupPasswordError');
    });

    document.getElementById('confirmPassword').addEventListener('input', () => {
        clearError('confirmPasswordError');
    });

    document.getElementById('agreeTerms').addEventListener('change', () => {
        clearError('termsError');
    });
}

// ==================== CREATE ACCOUNT ====================

async function createAccount(fullName, email, password) {
    if (!firebaseInitialized || !auth) {
        // Demo mode: create account
        const userData = {
            uid: 'demo_' + Math.random().toString(36).substr(2, 9),
            email: email,
            displayName: fullName,
            photoURL: null,
            isDemo: true
        };
        localStorage.setItem('demoUser', JSON.stringify(userData));
        return { success: true, user: userData };
    }

    try {
        const result = await auth.createUserWithEmailAndPassword(email, password);
        
        // Update profile
        await result.user.updateProfile({
            displayName: fullName
        });

        return {
            success: true,
            user: {
                uid: result.user.uid,
                email: result.user.email,
                displayName: fullName
            }
        };
    } catch (error) {
        let errorMessage = 'Signup failed';
        
        if (error.code === 'auth/email-already-in-use') {
            errorMessage = 'Email is already in use';
        } else if (error.code === 'auth/weak-password') {
            errorMessage = 'Password is too weak';
        } else if (error.code === 'auth/invalid-email') {
            errorMessage = 'Invalid email format';
        }

        return {
            success: false,
            error: errorMessage
        };
    }
}

// ==================== SOCIAL SIGNUP ====================

function initializeSocialSignup() {
    const googleBtn = document.getElementById('googleSignupBtn');
    const githubBtn = document.getElementById('githubSignupBtn');

    if (googleBtn) {
        googleBtn.addEventListener('click', async () => {
            await handleSocialSignup(loginWithGoogle, 'Google');
        });
    }

    if (githubBtn) {
        githubBtn.addEventListener('click', () => {
            alert('GitHub signup can be implemented with OAuth. For demo, use email/password.');
        });
    }
}

async function handleSocialSignup(signupFn, provider) {
    const buttons = document.querySelectorAll('.social-btn');
    buttons.forEach(btn => {
        btn.disabled = true;
        btn.style.opacity = '0.6';
    });

    try {
        const result = await signupFn();

        if (result.success) {
            localStorage.setItem('userEmail', result.user.email);
            
            // Show success
            const formError = document.getElementById('signupFormError');
            formError.textContent = `${provider} signup successful! Redirecting...`;
            formError.style.color = 'var(--accent)';

            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        } else {
            alert(`${provider} signup failed: ${result.error}`);
        }
    } catch (error) {
        alert(`${provider} signup error: ${error.message}`);
    } finally {
        buttons.forEach(btn => {
            btn.disabled = false;
            btn.style.opacity = '1';
        });
    }
}

// ==================== UTILITY FUNCTIONS ====================

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isStrongPassword(password) {
    // At least one uppercase, one lowercase, one number
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    
    return hasUppercase && hasLowercase && hasNumber;
}

function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.style.display = 'block';
    }
}

function clearError(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = '';
        element.style.display = 'none';
    }
}

function clearAllErrors() {
    clearError('nameError');
    clearError('signupEmailError');
    clearError('signupPasswordError');
    clearError('confirmPasswordError');
    clearError('termsError');
    clearError('signupFormError');
}

// Add terms link handling
document.addEventListener('DOMContentLoaded', function() {
    const termsLinks = document.querySelectorAll('.terms-checkbox a');
    termsLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            alert('This would open the ' + link.textContent + '.\nFor demo purposes, this feature is disabled.');
        });
    });
});
