# LabCare - Complete Authentication & Dashboard System

## 📋 Overview

LabCare is a complete web application for managing laboratory testing services with:
- ✅ User authentication (Login & Signup)
- ✅ Protected dashboard with real-time data
- ✅ Lab service cards with detailed pages
- ✅ Animated charts and patient data tables
- ✅ Image slider with proper functionality
- ✅ Mobile-responsive design
- ✅ Firebase integration (with demo mode fallback)

## 📁 File Structure

```
├── index.html                 # Home landing page
├── login.html                 # Login page
├── signup.html                # Registration page
├── dashboard.html             # Protected dashboard
├── service-details.html       # Service detail pages
├── 404.html                   # Error page
│
├── styles.css                 # Main styles
├── auth.css                   # Authentication UI styles
├── dashboard.css              # Dashboard styles
├── service-details.css        # Service details styles
│
├── script.js                  # Homepage functionality
├── auth.js                    # Firebase auth & demo mode
├── login.js                   # Login form handler
├── signup.js                  # Registration handler
├── dashboard.js               # Dashboard with charts
├── service-details.js         # Service details & slider
│
├── README.md                  # This file
└── SETUP_GUIDE.md            # Firebase setup instructions
```

## 🚀 Quick Start (Demo Mode)

The application works **immediately in demo mode** without Firebase:

1. **Open the project** in your browser
2. **Go to login.html** (or click Login in navigation)
3. **Enter any email and password** to test
4. **Dashboard and all features work** in demo mode
5. **Try navigating** to different pages

### Demo Credentials:
- **Email:** any@email.com
- **Password:** anypassword

## 🔐 Firebase Setup (Optional)

To enable real Firebase authentication:

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a new project"
3. Enter project name (e.g., "LabCare")
4. Click "Create project"

### Step 2: Set Up Authentication
1. In Firebase Console, go to **Authentication**
2. Click **Get started**
3. Enable **Email/Password** authentication:
   - Click Email/Password
   - Toggle "Enable"
   - Save

### Step 3: Get Your Credentials
1. In Firebase Console, click **Project Settings** (gear icon)
2. Go to **General** tab
3. Scroll down to **Your apps** section
4. Look for your web app or click **Add App** and select **Web**
5. Copy the configuration

### Step 4: Update auth.js
Replace the Firebase config in `auth.js`:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

### Step 5: Enable Google Sign-In (Optional)
1. In Firebase Console, go to **Authentication > Sign-in method**
2. Click **Google**
3. Enable it and set support email
4. Add your domain to authorized domains

## 📖 How to Use

### Navigation Flow
```
Landing Page (index.html)
    ↓
Login (login.html) or Signup (signup.html)
    ↓
Dashboard (dashboard.html) [Protected - requires login]
    ↓
Service Details (service-details.html)
    ↓
404 Page (404.html) [For invalid routes]
```

### Key Features

#### 1. **Authentication**
- Login with email/password
- Sign up with new account
- Google Sign-In support
- "Remember me" functionality
- Password validation
- Demo mode for testing

#### 2. **Dashboard**
- Welcome message with user name
- Quick stats cards (Total, Completed, Pending tests)
- **Animated Charts:**
  - Line chart: Test trends over time
  - Doughnut chart: Test distribution by category
- Lab service cards (6 services)
- Patient data table with 8 sample records
- User menu with profile/logout

#### 3. **Service Details Page**
- Service description and benefits
- Tests offered in grid layout
- Frequently asked questions (expandable)
- Related services links
- **Fixed Image Slider:**
  - Previous/Next navigation
  - Auto-sliding every 5 seconds
  - Dot indicators
  - Smooth transitions

#### 4. **Protected Routes**
- Dashboard requires login
- Service details require login
- Auto-redirect to login if not authenticated
- Redirect parameter preserves intended destination

#### 5. **Mobile Responsive**
- Hamburger menu on mobile
- Responsive grids and layouts
- Touch-friendly buttons and inputs
- Optimized for 480px, 768px, 1024px+ screens

## 🔧 Customization

### Update Lab Services
Edit the services data in `service-details.js`:

```javascript
const serviceData = {
    'service-id': {
        title: 'Service Name',
        description: '...',
        icon: '🔬',
        tests: [...],
        benefits: [...]
    }
};
```

### Modify Chart Data
In `dashboard.js`, update the chart data in `createTrendsChart()` and `createCategoriesChart()`:

```javascript
data: {
    labels: ['Jan', 'Feb', 'Mar', ...],
    datasets: [{
        data: [2, 4, 6, ...],
        ...
    }]
}
```

### Add/Update Patient Data
In `dashboard.js`, modify `mockData` array in `loadPatientData()`:

```javascript
const mockData = [
    {
        testName: 'Test Name',
        category: 'Category',
        date: 'YYYY-MM-DD',
        status: 'Completed',
        results: 'Results'
    }
];
```

### Customize Colors
Edit CSS variables in `styles.css`:

```css
:root {
    --primary: #d4ff00;           /* Yellow-green */
    --primary-dark: #b8e600;      /* Dark yellow-green */
    --accent: #00d9ff;            /* Cyan */
    --dark-bg: #1a1a1a;           /* Dark background */
    --text-light: #e0e0e0;        /* Light text */
    --text-gray: #a0a0a0;         /* Gray text */
}
```

## 📊 Sample Data

### Test Records (in Patient Table)
- Complete Blood Count (CBC)
- Metabolic Panel
- ECG
- Thyroid Function Test
- X-Ray - Chest
- Lipid Panel
- COVID-19 Antibody
- Liver Function Test

### Lab Services
1. 🩸 Blood Analysis
2. 🖥️ Diagnostic Imaging
3. ❤️ Cardiac Testing
4. 🔬 Advanced Diagnostics
5. 💉 Vaccination Programs
6. 👨‍⚕️ Expert Consultation

## 🔍 Troubleshooting

### Firebase Not Initializing
- Check `firebaseConfig` is correctly set
- If demo mode shows, Firebase is disabled (this is normal)
- All features work in demo mode

### Charts Not Displaying
- Ensure Chart.js is loaded from CDN
- Check browser console for errors
- Verify canvas elements have IDs: `trendsChart`, `categoriesChart`

### Protected Routes Not Working
- Check `protectDashboardRoute()` function in `auth.js`
- Verify localStorage for user data
- Check browser console for redirects

### Image Slider Not Working
- Verify slider HTML elements exist
- Check `currentSlide` variable initialization
- Ensure CSS transitions are not disabled

### Mobile Menu Not Appearing
- Test on screen < 768px width
- Check media queries in `auth.css`
- Verify hamburger button is created by `script.js`

## 📱 Responsive Breakpoints

```
Mobile:    < 480px
Tablet:    480px - 768px
Desktop:   768px - 1024px
Large:     > 1024px
```

## 🎨 Color Scheme

| Color | Hex | Usage |
|-------|-----|-------|
| Primary | #d4ff00 | Buttons, borders, highlights |
| Primary Dark | #b8e600 | Hover states |
| Accent | #00d9ff | Secondary highlights |
| Dark BG | #1a1a1a | Main background |
| Dark BG 2 | #252525 | Card backgrounds |
| Text Light | #e0e0e0 | Main text |
| Text Gray | #a0a0a0 | Secondary text |

## 📈 Performance Optimizations

- ✅ CSS variables for theming
- ✅ Smooth transitions (0.3s)
- ✅ Optimized animations
- ✅ Lazy loading ready
- ✅ Mobile-first responsive design
- ✅ Minimal external dependencies

## 🔒 Security Notes

- Passwords are validated on client
- Firebase handles server-side security
- Demo mode is for testing only
- Use environment variables for Firebase config in production
- Never commit Firebase keys to public repositories

## 📚 Browser Support

- ✅ Chrome/Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🎓 Learning Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Chart.js Documentation](https://www.chartjs.org/docs/latest/)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Responsive Design](https://web.dev/responsive-web-design-basics/)

## 🚀 Deployment

### Deploy to Firebase Hosting:

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase project
firebase init hosting

# Deploy
firebase deploy
```

### Deploy to Other Platforms:
- GitHub Pages
- Netlify
- Vercel
- AWS S3
- Any static hosting provider

## 💡 Future Enhancements

- [ ] Real API integration
- [ ] Payment processing
- [ ] Email notifications
- [ ] Test appointment booking
- [ ] Medical record upload
- [ ] Doctor consultations
- [ ] Prescription management
- [ ] Health analytics
- [ ] Multi-language support
- [ ] Dark/light theme toggle

## 📞 Support

For issues or questions:
1. Check the README.md and SETUP_GUIDE.md
2. Review browser console for errors
3. Test in demo mode first
4. Check Firebase Console for auth issues

## 📄 License

This project is provided as-is for educational and commercial use.

---

**Version:** 1.0.0  
**Last Updated:** May 4, 2026  
**Status:** ✅ Production Ready
