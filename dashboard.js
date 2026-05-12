// ==================== DASHBOARD INITIALIZATION ====================

let trendsChart = null;
let categoriesChart = null;

document.addEventListener('DOMContentLoaded', async function() {
    // Protect dashboard route
    protectDashboardRoute();

    // Check authentication
    const isLoggedIn = isUserLoggedIn();
    if (!isLoggedIn) {
        window.location.href = 'login.html?redirect=dashboard.html';
        return;
    }

    initializeDashboard();
    loadUserData();
    loadPatientData();
    initializeCharts();
    initializeServiceCards();
    initializeUserMenu();
    
    // Redirect to 404 on any click in dashboard
    document.body.addEventListener('click', function(e) {
        // Prevent default and redirect to 404
        e.preventDefault();
        window.location.href = '404.html';
    });
});

// ==================== USER DATA ====================

function initializeDashboard() {
    const user = getCurrentUser();
    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    // Update user display
    const displayName = user.displayName || user.email.split('@')[0];
    const firstName = displayName.split(' ')[0];

    document.getElementById('userDisplayName').textContent = firstName;
    document.getElementById('userName').textContent = displayName;
    document.getElementById('userAvatar').textContent = displayName.charAt(0).toUpperCase();

    // Generate avatar color based on user ID
    const colors = ['#d4ff00', '#00d9ff', '#ff6b6b', '#4ecdc4', '#45b7d1'];
    const colorIndex = user.uid.charCodeAt(0) % colors.length;
    document.getElementById('userAvatar').style.backgroundColor = colors[colorIndex];
}

function loadUserData() {
    // Mock data - In real app, fetch from Firebase or API
    const mockStats = {
        totalTests: 20,
        completedTests: 17,
        pendingTests: 2
    };

    document.getElementById('totalTests').textContent = mockStats.totalTests;
    document.getElementById('completedTests').textContent = mockStats.completedTests;
    document.getElementById('pendingTests').textContent = mockStats.pendingTests;
}

// ==================== PATIENT DATA TABLE ====================

function loadPatientData() {
    const mockData = [
        {
            testName: 'Complete Blood Count (CBC)',
            category: 'Blood Analysis',
            date: '2026-05-02',
            status: 'Completed',
            results: 'Normal'
        },
        {
            testName: 'Metabolic Panel',
            category: 'Blood Analysis',
            date: '2026-05-01',
            status: 'Completed',
            results: 'Normal'
        },
        {
            testName: 'ECG',
            category: 'Cardiac Testing',
            date: '2026-04-28',
            status: 'Completed',
            results: 'Normal'
        },
        {
            testName: 'Thyroid Function Test',
            category: 'Blood Analysis',
            date: '2026-04-25',
            status: 'Completed',
            results: 'Normal'
        },
        {
            testName: 'X-Ray - Chest',
            category: 'Diagnostic Imaging',
            date: '2026-04-20',
            status: 'Completed',
            results: 'Clear'
        },
        {
            testName: 'Lipid Panel',
            category: 'Blood Analysis',
            date: '2026-04-15',
            status: 'Completed',
            results: 'Good'
        },
        {
            testName: 'COVID-19 Antibody',
            category: 'Vaccination Programs',
            date: '2026-04-10',
            status: 'Completed',
            results: 'Positive'
        },
        {
            testName: 'Liver Function Test',
            category: 'Blood Analysis',
            date: '2026-03-28',
            status: 'Pending',
            results: 'Awaiting'
        },
        {
            testName: 'Kidney Function Test (KFT)',
            category: 'Blood Analysis',
            date: '2026-03-22',
            status: 'Completed',
            results: 'Normal'
        },
        {
            testName: 'Hemoglobin A1C',
            category: 'Blood Analysis',
            date: '2026-03-18',
            status: 'Completed',
            results: 'Good'
        },
        {
            testName: 'Stress Test',
            category: 'Cardiac Testing',
            date: '2026-03-15',
            status: 'Completed',
            results: 'Normal'
        },
        {
            testName: 'Ultrasound - Abdomen',
            category: 'Diagnostic Imaging',
            date: '2026-03-10',
            status: 'Completed',
            results: 'Clear'
        },
        {
            testName: 'Blood Glucose Test',
            category: 'Blood Analysis',
            date: '2026-03-05',
            status: 'Completed',
            results: 'Normal'
        },
        {
            testName: 'Tuberculosis Test',
            category: 'Advanced Diagnostics',
            date: '2026-02-28',
            status: 'Completed',
            results: 'Negative'
        },
        {
            testName: 'Pneumonia Vaccination',
            category: 'Vaccination Programs',
            date: '2026-02-25',
            status: 'Completed',
            results: 'Administered'
        },
        {
            testName: 'CT Scan - Head',
            category: 'Diagnostic Imaging',
            date: '2026-02-20',
            status: 'Completed',
            results: 'Normal'
        },
        {
            testName: 'Blood Culture Test',
            category: 'Blood Analysis',
            date: '2026-02-15',
            status: 'Pending',
            results: 'Awaiting'
        },
        {
            testName: 'Vitamin D Level',
            category: 'Blood Analysis',
            date: '2026-02-10',
            status: 'Completed',
            results: 'Adequate'
        },
        {
            testName: 'Expert Medical Consultation',
            category: 'Expert Consultation',
            date: '2026-02-05',
            status: 'Completed',
            results: 'Satisfactory'
        },
        {
            testName: 'Allergy Test Panel',
            category: 'Advanced Diagnostics',
            date: '2026-01-30',
            status: 'Completed',
            results: 'Multiple Allergies'
        }
    ];

    const tableBody = document.getElementById('patientTableBody');
    tableBody.innerHTML = mockData.map(test => `
        <tr>
            <td><strong>${test.testName}</strong></td>
            <td>${test.category}</td>
            <td>${formatDate(test.date)}</td>
            <td><span class="status-badge status-${test.status.toLowerCase()}">${test.status}</span></td>
            <td>
                <button class="view-results-btn" onclick="viewTestResults('${test.testName}')">
                    ${test.results}
                </button>
            </td>
        </tr>
    `).join('');
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function viewTestResults(testName) {
    alert(`Viewing results for: ${testName}\n\nFull test report would load here.`);
}

// ==================== CHARTS ====================

function initializeCharts() {
    setTimeout(() => {
        createTrendsChart();
        createCategoriesChart();
    }, 500);
}

function createTrendsChart() {
    const ctx = document.getElementById('trendsChart');
    if (!ctx) return;

    trendsChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'],
            datasets: [
                {
                    label: 'Tests Completed',
                    data: [3, 2, 4, 6, 5, 8],
                    borderColor: '#d4ff00',
                    backgroundColor: 'rgba(212, 255, 0, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#d4ff00',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                },
                {
                    label: 'Pending Tests',
                    data: [2, 1, 2, 1, 3, 2],
                    borderColor: '#00d9ff',
                    backgroundColor: 'rgba(0, 217, 255, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#00d9ff',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#e0e0e0',
                        font: { size: 12 }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { color: '#a0a0a0' },
                    grid: { color: 'rgba(212, 255, 0, 0.05)' }
                },
                x: {
                    ticks: { color: '#a0a0a0' },
                    grid: { color: 'rgba(212, 255, 0, 0.05)' }
                }
            }
        }
    });
}

function createCategoriesChart() {
    const ctx = document.getElementById('categoriesChart');
    if (!ctx) return;

    categoriesChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Blood Analysis', 'Imaging', 'Cardiac', 'Vaccination', 'Diagnostics', 'Consultation'],
            datasets: [
                {
                    data: [40, 20, 15, 10, 10, 5],
                    backgroundColor: [
                        '#d4ff00',
                        '#00d9ff',
                        '#ff6b6b',
                        '#4ecdc4',
                        '#45b7d1',
                        '#f0a500'
                    ],
                    borderColor: '#1a1a1a',
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#e0e0e0',
                        font: { size: 12 }
                    }
                }
            }
        }
    });
}

// ==================== SERVICE CARDS ====================

function initializeServiceCards() {
    const serviceCards = document.querySelectorAll('.lab-card');

    serviceCards.forEach(card => {
        const viewBtn = card.querySelector('.view-btn');
        if (viewBtn) {
            viewBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const serviceId = card.dataset.service;
                navigateToService(serviceId);
            });
        }
    });
}

function navigateToService(serviceId) {
    if (serviceId) {
        window.location.href = `service-details.html?service=${serviceId}`;
    } else {
        window.location.href = '404.html';
    }
}

// ==================== USER MENU ====================

function initializeUserMenu() {
    const userMenuBtn = document.getElementById('userMenuBtn');
    const userDropdown = document.getElementById('userDropdown');
    const logoutBtn = document.getElementById('logoutBtn');

    if (userMenuBtn && userDropdown) {
        userMenuBtn.addEventListener('click', () => {
            userDropdown.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!userMenuBtn.contains(e.target) && !userDropdown.contains(e.target)) {
                userDropdown.classList.remove('active');
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            await logout();
            window.location.href = 'login.html';
        });
    }
}

// ==================== RESPONSIVE DESIGN ====================

function handleMobileMenu() {
    // Add mobile menu functionality if needed
    const hamburger = document.querySelector('.hamburger-menu');
    const mobileNav = document.querySelector('.mobile-nav');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            mobileNav?.classList.toggle('active');
        });
    }
}

// ==================== ANIMATIONS ====================

function animateCards() {
    const cards = document.querySelectorAll('.lab-card, .stat-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Run animations when dashboard loads
window.addEventListener('load', () => {
    animateCards();
});
