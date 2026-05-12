// ==================== SERVICE DETAILS PAGE INITIALIZATION ====================

const serviceData = {
    'blood-analysis': {
        title: 'Blood Analysis',
        description: 'Comprehensive blood testing services including CBC, metabolic panels, and specialized pathology',
        icon: '🩸',
        about: 'Our comprehensive blood analysis services cover a wide range of tests to assess your overall health. Using state-of-the-art laboratory equipment and certified technicians, we provide accurate and timely results.',
        cost: '$50-200',
        processingTime: '24-48 hours',
        tests: [
            { name: 'Complete Blood Count (CBC)', description: 'Evaluates red cells, white cells, and platelets' },
            { name: 'Metabolic Panel', description: 'Checks kidney, liver, and glucose function' },
            { name: 'Lipid Panel', description: 'Measures cholesterol and triglyceride levels' },
            { name: 'Thyroid Function Tests', description: 'Evaluates thyroid hormone levels' },
            { name: 'Liver Function Tests', description: 'Assesses liver health and function' }
        ],
        benefits: [
            'Early disease detection',
            'Regular health monitoring',
            'Accurate and reliable results',
            'Quick turnaround time',
            'Affordable pricing',
            'Home collection available'
        ]
    },
    'diagnostic-imaging': {
        title: 'Diagnostic Imaging',
        description: 'Modern ultrasound, X-ray, and CT scan services with expert radiologists',
        icon: '🖥️',
        about: 'Our diagnostic imaging department is equipped with the latest imaging technology. Our experienced radiologists provide detailed analysis and professional reports for accurate diagnosis.',
        cost: '$100-500',
        processingTime: '24 hours',
        tests: [
            { name: 'Ultrasound Scan', description: 'Safe, non-invasive imaging without radiation' },
            { name: 'X-Ray Services', description: 'Quick diagnosis of bone and chest conditions' },
            { name: 'CT Scan', description: 'Detailed cross-sectional imaging for complex cases' },
            { name: 'Doppler Ultrasound', description: 'Blood flow imaging for vascular conditions' }
        ],
        benefits: [
            'No radiation (ultrasound)',
            'Expert radiologist reports',
            'Fast results delivery',
            'State-of-the-art equipment',
            'Professional interpretation',
            'Secure digital records'
        ]
    },
    'cardiac-testing': {
        title: 'Cardiac Testing',
        description: 'ECG and comprehensive cardiac assessment with experienced cardiologists',
        icon: '❤️',
        about: 'Our cardiac testing services include routine ECGs and comprehensive cardiac assessments. Our cardiologists provide expert interpretation and recommendations for heart health.',
        cost: '$75-300',
        processingTime: '24-48 hours',
        tests: [
            { name: 'Electrocardiogram (ECG)', description: 'Records heart electrical activity' },
            { name: 'Stress Test', description: 'Evaluates heart function during exercise' },
            { name: 'Echocardiogram', description: 'Ultrasound imaging of the heart' },
            { name: 'Holter Monitoring', description: '24-48 hour heart activity recording' }
        ],
        benefits: [
            'Early cardiac disease detection',
            'Preventive heart health screening',
            'Expert cardiologist review',
            'Multiple test options',
            'Risk assessment',
            'Personalized recommendations'
        ]
    },
    'advanced-diagnostics': {
        title: 'Advanced Diagnostics',
        description: 'State-of-the-art diagnostic testing with cutting-edge equipment',
        icon: '🔬',
        about: 'Our advanced diagnostics lab is equipped with the latest technology for specialized and complex testing. We provide comprehensive diagnostic solutions for various health conditions.',
        cost: '$150-400',
        processingTime: '48-72 hours',
        tests: [
            { name: 'Genetic Testing', description: 'DNA analysis for hereditary conditions' },
            { name: 'Hormone Level Testing', description: 'Comprehensive endocrine assessment' },
            { name: 'Allergy Testing', description: 'Identification of allergen sensitivities' },
            { name: 'Autoimmune Panel', description: 'Antibody testing for autoimmune diseases' },
            { name: 'Pathology Services', description: 'Microscopic tissue analysis' },
            { name: 'Microbiology Tests', description: 'Bacterial and fungal identification' },
            { name: 'Coagulation Studies', description: 'Blood clotting assessment' },
            { name: 'Tumor Markers', description: 'Cancer screening and monitoring' }
        ],
        benefits: [
            'Specialized testing capabilities',
            'Accurate disease diagnosis',
            'Genetic counseling available',
            'Comprehensive analysis',
            'Research-grade testing',
            'Expert interpretation'
        ]
    },
    'vaccination-programs': {
        title: 'Vaccination Programs',
        description: 'Complete immunization services with professional vaccine administration',
        icon: '💉',
        about: 'Our vaccination programs provide comprehensive immunization services for all ages. Our trained nurses ensure safe administration and maintain complete vaccination records.',
        cost: '$20-100 per vaccine',
        processingTime: 'Same day',
        tests: [
            { name: 'COVID-19 Vaccination', description: 'Latest COVID vaccines and boosters' },
            { name: 'Flu Vaccination', description: 'Annual influenza immunization' },
            { name: 'Childhood Vaccines', description: 'Complete immunization schedule' },
            { name: 'Travel Vaccines', description: 'Vaccinations for international travel' },
            { name: 'Adult Vaccines', description: 'Pneumonia, shingles, tetanus boosters' },
            { name: 'Hepatitis Vaccines', description: 'Hepatitis A and B immunization' }
        ],
        benefits: [
            'Disease prevention',
            'Expert administration',
            'Complete record keeping',
            'Vaccination cards issued',
            'Safe injection practices',
            'Post-vaccination guidance'
        ]
    },
    'expert-consultation': {
        title: 'Expert Consultation',
        description: 'Professional medical consultations with experienced healthcare experts',
        icon: '👨‍⚕️',
        about: 'Our team of experienced healthcare professionals provides expert medical consultations. Whether you have health concerns or need preventive advice, our experts are available 24/7.',
        cost: '$50-150',
        processingTime: 'Immediate to 24 hours',
        tests: [
            { name: 'General Health Consultation', description: 'Overall health assessment and advice' },
            { name: 'Specialist Consultation', description: 'Consultation with specialists' },
            { name: 'Test Result Interpretation', description: 'Explanation of your lab results' },
            { name: 'Health Counseling', description: 'Lifestyle and wellness guidance' },
            { name: 'Medication Review', description: 'Assessment of current medications' },
            { name: 'Preventive Health Planning', description: 'Personalized health maintenance plan' }
        ],
        benefits: [
            'Expert medical guidance',
            'Personalized health plans',
            'Test result explanation',
            '24/7 availability',
            'Follow-up support',
            'Prescription issuance'
        ]
    }
};

const relatedServices = {
    'blood-analysis': ['advanced-diagnostics', 'expert-consultation'],
    'diagnostic-imaging': ['cardiac-testing', 'advanced-diagnostics'],
    'cardiac-testing': ['blood-analysis', 'expert-consultation'],
    'advanced-diagnostics': ['blood-analysis', 'expert-consultation'],
    'vaccination-programs': ['blood-analysis', 'expert-consultation'],
    'expert-consultation': ['blood-analysis', 'advanced-diagnostics']
};

// ==================== PAGE INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', function() {
    protectDashboardRoute();
    loadServiceDetails();
    initializeImageSlider();
    initializePageInteractions();
});

// ==================== LOAD SERVICE DETAILS ====================

function loadServiceDetails() {
    const params = new URLSearchParams(window.location.search);
    const serviceId = params.get('service');

    if (!serviceId || !serviceData[serviceId]) {
        window.location.href = '404.html';
        return;
    }

    const service = serviceData[serviceId];

    // Update page title
    document.title = `LabCare - ${service.title}`;

    // Update header
    document.getElementById('serviceName').textContent = service.title;
    document.getElementById('serviceIcon').textContent = service.icon;
    document.getElementById('serviceTitle').textContent = service.title;
    document.getElementById('serviceDescription').textContent = service.description;

    // Update about section
    document.getElementById('serviceAbout').textContent = service.about;

    // Load tests
    loadTestsGrid(service.tests);

    // Load benefits
    loadBenefitsList(service.benefits);

    // Load FAQ
    loadFAQList(serviceId);

    // Update sidebar stats
    document.getElementById('costValue').textContent = service.cost;
    document.getElementById('processingTime').textContent = service.processingTime;

    // Load related services
    loadRelatedServices(serviceId);

    // Add animations
    animatePageLoad();
}

function loadTestsGrid(tests) {
    const grid = document.getElementById('testsGrid');
    grid.innerHTML = tests.map((test, index) => `
        <div class="test-item" style="animation-delay: ${index * 0.1}s">
            <div class="test-icon">✓</div>
            <h4>${test.name}</h4>
            <p>${test.description}</p>
        </div>
    `).join('');
}

function loadBenefitsList(benefits) {
    const list = document.getElementById('benefitsList');
    list.innerHTML = benefits.map((benefit, index) => `
        <li style="animation-delay: ${index * 0.1}s">
            <span class="benefit-icon">✓</span>
            ${benefit}
        </li>
    `).join('');
}

function loadFAQList(serviceId) {
    const faqData = {
        'blood-analysis': [
            { q: 'Do I need fasting for blood tests?', a: 'Some tests require fasting. We\'ll provide instructions when you book.' },
            { q: 'How long until I get results?', a: 'Most results are available within 24-48 hours.' },
            { q: 'Is the blood test painful?', a: 'Our trained phlebotomists minimize discomfort.' }
        ],
        'diagnostic-imaging': [
            { q: 'Is ultrasound safe?', a: 'Yes, ultrasound uses no radiation and is completely safe.' },
            { q: 'Do I need preparation?', a: 'Preparation depends on the type of imaging. We\'ll provide details.' },
            { q: 'How long does imaging take?', a: 'Usually 15-30 minutes depending on the type.' }
        ],
        'cardiac-testing': [
            { q: 'Is ECG painful?', a: 'No, ECG is completely painless. Just electrode placement.' },
            { q: 'What should I wear?', a: 'Wear comfortable, easily removable clothing.' },
            { q: 'Can I eat before cardiac testing?', a: 'Yes, but avoid heavy meals before stress tests.' }
        ],
        'advanced-diagnostics': [
            { q: 'What is genetic testing?', a: 'Genetic testing analyzes your DNA to identify hereditary conditions.' },
            { q: 'Is my data private?', a: 'Yes, all genetic data is confidential and secure.' },
            { q: 'How accurate are the results?', a: 'Our tests have 99%+ accuracy rates.' }
        ],
        'vaccination-programs': [
            { q: 'Are vaccines safe?', a: 'All vaccines are approved and safe. We follow strict protocols.' },
            { q: 'Can I get multiple vaccines together?', a: 'Yes, most vaccines can be administered together.' },
            { q: 'Do you provide vaccine records?', a: 'Yes, vaccination cards and records are provided immediately.' }
        ],
        'expert-consultation': [
            { q: 'Can I consult a specialist?', a: 'Yes, we have specialists in various fields.' },
            { q: 'How do I schedule a consultation?', a: 'Call us or book through our website.' },
            { q: 'Is consultation available online?', a: 'Yes, we offer virtual consultations.' }
        ]
    };

    const faqList = document.getElementById('faqList');
    const faqs = faqData[serviceId] || [];

    faqList.innerHTML = faqs.map((item, index) => `
        <div class="faq-item" style="animation-delay: ${index * 0.1}s">
            <div class="faq-question" onclick="toggleFAQ(this)">
                <strong>${item.q}</strong>
                <span class="faq-toggle">+</span>
            </div>
            <div class="faq-answer">
                <p>${item.a}</p>
            </div>
        </div>
    `).join('');
}

function loadRelatedServices(currentServiceId) {
    const relatedList = document.getElementById('relatedServices');
    const related = relatedServices[currentServiceId] || [];

    relatedList.innerHTML = related.map(serviceId => {
        const service = serviceData[serviceId];
        return `
            <li>
                <a href="service-details.html?service=${serviceId}">
                    ${service.icon} ${service.title}
                </a>
            </li>
        `;
    }).join('');
}

function toggleFAQ(element) {
    const answer = element.nextElementSibling;
    const toggle = element.querySelector('.faq-toggle');

    answer.classList.toggle('active');
    toggle.textContent = answer.classList.contains('active') ? '−' : '+';
}

// ==================== IMAGE SLIDER (FIXED) ====================

let currentSlide = 0;

function initializeImageSlider() {
    const prevBtn = document.getElementById('sliderPrev');
    const nextBtn = document.getElementById('sliderNext');
    const sliderTrack = document.getElementById('sliderTrack');
    const sliderDots = document.getElementById('sliderDots');

    if (!sliderTrack) return;

    const slides = sliderTrack.querySelectorAll('.slider-slide');
    const totalSlides = slides.length;

    if (totalSlides === 0) return;

    // Create dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToSlide(i));
        sliderDots.appendChild(dot);
    }

    // Navigation
    if (prevBtn) {
        prevBtn.addEventListener('click', () => previousSlide());
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => nextSlide());
    }

    // Auto-update slides
    updateSlider();

    // Auto-slide every 5 seconds
    setInterval(() => {
        nextSlide();
    }, 5000);
}

function updateSlider() {
    const sliderTrack = document.getElementById('sliderTrack');
    const slides = sliderTrack.querySelectorAll('.slider-slide');
    const dots = document.querySelectorAll('.slider-dot');

    // Update track position
    const offset = -currentSlide * 100;
    sliderTrack.style.transform = `translateX(${offset}%)`;

    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

function nextSlide() {
    const slides = document.querySelectorAll('.slider-slide');
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlider();
}

function previousSlide() {
    const slides = document.querySelectorAll('.slider-slide');
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSlider();
}

function goToSlide(index) {
    currentSlide = index;
    updateSlider();
}

// ==================== PAGE INTERACTIONS ====================

function initializePageInteractions() {
    const bookBtn = document.querySelector('.book-test-btn');
    if (bookBtn) {
        bookBtn.addEventListener('click', () => {
            alert('Test booking functionality would be integrated with your booking system.');
        });
    }

    const contactLinks = document.querySelectorAll('.contact-link');
    contactLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (!link.href.includes('@')) {
                e.preventDefault();
                alert('Calling functionality would be integrated with your communication system.');
            }
        });
    });
}

// ==================== ANIMATIONS ====================

function animatePageLoad() {
    const items = document.querySelectorAll('.test-item, .benefit-list li, .faq-item');
    items.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';

        setTimeout(() => {
            item.style.transition = 'all 0.5s ease-out';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 50);
    });
}
