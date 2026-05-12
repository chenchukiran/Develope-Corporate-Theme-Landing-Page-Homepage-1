// Firebase Configuration (Replace with your credentials)
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase (with demo mode as fallback)
let firebaseInitialized = false;
let auth = null;

try {
    if (firebaseConfig.apiKey !== "YOUR_API_KEY") {
        firebase.initializeApp(firebaseConfig);
        auth = firebase.auth();
        firebaseInitialized = true;
    }
} catch (error) {
    console.log("Firebase not initialized - running in demo mode");
}

// ==================== AUTH STATE MANAGEMENT ====================

// Check if user is logged in (with demo mode support)
function isUserLoggedIn() {
    if (firebaseInitialized && auth) {
        return auth.currentUser !== null;
    }
    // Demo mode: check localStorage
    return localStorage.getItem('demoUser') !== null;
}

// Get current user
function getCurrentUser() {
    if (firebaseInitialized && auth && auth.currentUser) {
        return {
            uid: auth.currentUser.uid,
            email: auth.currentUser.email,
            displayName: auth.currentUser.displayName || auth.currentUser.email,
            photoURL: auth.currentUser.photoURL
        };
    }
    // Demo mode
    const demoUser = localStorage.getItem('demoUser');
    if (demoUser) {
        return JSON.parse(demoUser);
    }
    return null;
}

// Set user data in localStorage (demo mode)
function setDemoUser(email) {
    const userData = {
        uid: 'demo_' + Math.random().toString(36).substr(2, 9),
        email: email,
        displayName: email.split('@')[0],
        photoURL: null,
        isDemo: true
    };
    localStorage.setItem('demoUser', JSON.stringify(userData));
    return userData;
}

// Clear demo user
function clearDemoUser() {
    localStorage.removeItem('demoUser');
}

// ==================== FIREBASE LOGIN ====================

async function loginWithEmail(email, password) {
    if (!firebaseInitialized || !auth) {
        // Demo mode login
        if (email && password) {
            setDemoUser(email);
            return { success: true, user: getCurrentUser(), demo: true };
        }
        return { success: false, error: "Invalid credentials" };
    }

    try {
        const result = await auth.signInWithEmailAndPassword(email, password);
        return {
            success: true,
            user: {
                uid: result.user.uid,
                email: result.user.email,
                displayName: result.user.displayName || result.user.email
            }
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}

async function loginWithGoogle() {
    if (!firebaseInitialized || !auth) {
        // Demo mode: simulate Google login
        const demoEmail = 'user_' + Math.random().toString(36).substr(2, 9) + '@gmail.com';
        setDemoUser(demoEmail);
        return { success: true, user: getCurrentUser(), demo: true };
    }

    try {
        const provider = new firebase.auth.GoogleAuthProvider();
        const result = await auth.signInWithPopup(provider);
        return {
            success: true,
            user: {
                uid: result.user.uid,
                email: result.user.email,
                displayName: result.user.displayName,
                photoURL: result.user.photoURL
            }
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}

async function logout() {
    if (firebaseInitialized && auth) {
        try {
            await auth.signOut();
        } catch (error) {
            console.error("Logout error:", error);
        }
    }
    // Demo mode logout
    clearDemoUser();
    localStorage.removeItem('userEmail');
}

// ==================== PROTECTED ROUTE HANDLER ====================

function protectDashboardRoute() {
    // Check if user is on a protected page (dashboard, service-details)
    const currentPage = window.location.pathname;
    const isProtectedPage = currentPage.includes('dashboard.html') || 
                           currentPage.includes('service-details.html');

    if (isProtectedPage && !isUserLoggedIn()) {
        // Redirect to login
        window.location.href = 'login.html?redirect=' + encodeURIComponent(currentPage);
    }
}

// ==================== LISTENER FOR AUTH STATE CHANGES ====================

function setupAuthStateListener(callback) {
    if (firebaseInitialized && auth) {
        auth.onAuthStateChanged(user => {
            callback(user);
        });
    } else {
        // Demo mode: check localStorage periodically
        const checkInterval = setInterval(() => {
            const user = getCurrentUser();
            if (user) {
                callback(user);
            }
        }, 1000);
    }
}

// ==================== PROFILE MANAGEMENT ====================

function getUserAvatar() {
    const user = getCurrentUser();
    if (!user) return '';
    
    if (user.photoURL) {
        return user.photoURL;
    }
    
    // Generate avatar from first letter
    return user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U';
}

function formatUserEmail(email) {
    const user = getCurrentUser();
    if (user && user.displayName) {
        return user.displayName.split('@')[0]; // Remove domain for display
    }
    return email.split('@')[0];
}

// ==================== UTILITY FUNCTIONS ====================

// Check authentication and redirect if needed
function checkAuth() {
    return new Promise((resolve) => {
        if (firebaseInitialized && auth) {
            auth.onAuthStateChanged(user => {
                resolve(!!user);
            });
        } else {
            // Demo mode
            resolve(isUserLoggedIn());
        }
    });
}

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        isUserLoggedIn,
        getCurrentUser,
        loginWithEmail,
        loginWithGoogle,
        logout,
        protectDashboardRoute,
        getUserAvatar,
        formatUserEmail,
        checkAuth
    };
}
