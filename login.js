// // ==================== LOGIN PAGE INITIALIZATION ====================

// document.addEventListener('DOMContentLoaded', function () {
//     initializeLoginForm();
//     initializePasswordToggle();
// });

// // ==================== LOGIN FORM ====================

// function initializeLoginForm() {

//     const loginForm = document.getElementById('loginForm');

//     if (!loginForm) return;

//     loginForm.addEventListener('submit', async (e) => {

//         e.preventDefault();

//         clearError('formError');

//         const email =
//             document.getElementById('email').value.trim();

//         const password =
//             document.getElementById('password').value;

//         // ==================== VALIDATION ====================

//         if (!email) {

//             showError(
//                 'formError',
//                 'Email is required'
//             );

//             return;
//         }

//         if (!isValidEmail(email)) {

//             showError(
//                 'formError',
//                 'Please enter a valid email address'
//             );

//             return;
//         }

//         if (!password) {

//             showError(
//                 'formError',
//                 'Password is required'
//             );

//             return;
//         }

//         if (password.length < 6) {

//             showError(
//                 'formError',
//                 'Password must be at least 6 characters'
//             );

//             return;
//         }

//         // ==================== BUTTON LOADING ====================

//         const submitBtn =
//             loginForm.querySelector(
//                 'button[type="submit"]'
//             );

//         const originalHTML =
//             submitBtn.innerHTML;

//         submitBtn.disabled = true;

//         submitBtn.innerHTML =
//             `<i class="fas fa-spinner fa-spin"></i> Signing In...`;

//         try {

//             // ==================== DEMO LOGIN ====================

//             await fakeLogin();

//             // SAVE USER EMAIL

//             localStorage.setItem(
//                 'userEmail',
//                 email
//             );

//             // SUCCESS MESSAGE

//             const formError =
//                 document.getElementById(
//                     'formError'
//                 );

//             formError.style.display = 'block';

//             formError.style.color =
//                 '#facc15';

//             formError.textContent =
//                 'Login successful! Redirecting...';

//             // REDIRECT

//             setTimeout(() => {

//                 window.location.href =
//                     'dashboard.html';

//             }, 1500);

//         }

//         catch (error) {

//             console.error(error);

//             showError(
//                 'formError',
//                 'Login failed. Please try again.'
//             );

//         }

//         finally {

//             submitBtn.disabled = false;

//             submitBtn.innerHTML =
//                 originalHTML;

//         }

//     });

//     // ==================== ENTER KEY SUPPORT ====================

//     const emailInput =
//         document.getElementById('email');

//     const passwordInput =
//         document.getElementById('password');

//     if (emailInput && passwordInput) {

//         emailInput.addEventListener(
//             'keypress',
//             (e) => {

//                 if (e.key === 'Enter') {

//                     e.preventDefault();

//                     passwordInput.focus();

//                 }

//             }
//         );

//         passwordInput.addEventListener(
//             'keypress',
//             (e) => {

//                 if (e.key === 'Enter') {

//                     e.preventDefault();

//                     loginForm.dispatchEvent(
//                         new Event('submit')
//                     );

//                 }

//             }
//         );

//     }

// }

// // ==================== PASSWORD TOGGLE ====================

// function initializePasswordToggle() {

//     const toggleBtn =
//         document.getElementById(
//             'passwordToggle'
//         );

//     const passwordInput =
//         document.getElementById(
//             'password'
//         );

//     if (!toggleBtn || !passwordInput) return;

//     toggleBtn.addEventListener('click', () => {

//         const icon =
//             toggleBtn.querySelector('i');

//         if (passwordInput.type === 'password') {

//             passwordInput.type = 'text';

//             icon.classList.remove('fa-eye');

//             icon.classList.add('fa-eye-slash');

//         }

//         else {

//             passwordInput.type = 'password';

//             icon.classList.remove(
//                 'fa-eye-slash'
//             );

//             icon.classList.add('fa-eye');

//         }

//     });

// }

// // ==================== DEMO LOGIN FUNCTION ====================

// function fakeLogin() {

//     return new Promise((resolve) => {

//         setTimeout(() => {

//             resolve({
//                 success: true
//             });

//         }, 1500);

//     });

// }

// // ==================== VALID EMAIL ====================

// function isValidEmail(email) {

//     const emailRegex =
//         /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     return emailRegex.test(email);

// }

// // ==================== SHOW ERROR ====================

// function showError(elementId, message) {

//     const element =
//         document.getElementById(elementId);

//     if (!element) return;

//     element.style.display = 'block';

//     element.style.color = '#ff4d4f';

//     element.textContent = message;

// }

// // ==================== CLEAR ERROR ====================

// function clearError(elementId) {

//     const element =
//         document.getElementById(elementId);

//     if (!element) return;

//     element.textContent = '';

//     element.style.display = 'none';

// }