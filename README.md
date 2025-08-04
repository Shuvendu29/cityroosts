# CityRoosts - Multi-Platform House Rental Application

![CityRoosts Logo](./logo.png)

CityRoosts is a comprehensive house rental platform that connects property owners with tenants, offering property renovation services and seamless rental management.

## 🏠 Features

### For Property Owners
- Property onboarding and listing
- Monthly payment tracking
- Property renovation coordination
- Service request management
- Analytics dashboard

### For Tenants
- Property search and booking
- Monthly rent payments via app
- Service booking (maintenance, cleaning, etc.)
- Lease management
- Communication with property managers

### For Admin/CityRoosts Team
- Property renovation management
- Payment processing
- Service provider coordination
- Analytics and reporting

## 🛠 Tech Stack

### Frontend
- **Mobile**: Flutter (Android & iOS)
- **Web**: React.js with TypeScript
- **UI Library**: Material-UI / Flutter Material Design

### Backend
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **Cloud Functions**: Firebase Functions
- **Storage**: Firebase Storage
- **Analytics**: Google Analytics
- **Payment**: Stripe/Razorpay

### Infrastructure
- **Hosting**: Firebase Hosting (Web), Google Play Store & App Store (Mobile)
- **Domain**: cityroosts.com
- **CI/CD**: GitHub Actions

## 📁 Project Structure

```
cityroosts/
├── mobile/          # Flutter mobile app (Android & iOS)
├── web/            # React web application
├── backend/        # Firebase Cloud Functions
├── shared/         # Shared types and utilities
├── docs/           # Documentation
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- Flutter SDK
- Firebase CLI
- Git

### Setup
1. Clone the repository
2. Install dependencies: `npm run setup`
3. Configure Firebase: `firebase login && firebase init`
4. Set up Flutter: `npm run flutter:setup`

### Development
- Web development: `npm run dev:web`
- Mobile development: `npm run flutter:run`
- Backend development: `npm run dev:backend`

### Deployment
- Deploy web: `npm run deploy:web`
- Deploy backend: `npm run deploy:backend`
- Build mobile: `npm run flutter:build:android` or `npm run flutter:build:ios`

## 🔧 Configuration

### Environment Variables
Create `.env` files in respective directories:
- `web/.env`
- `backend/.env`

### Firebase Configuration
1. Create a Firebase project
2. Enable Authentication, Firestore, Storage, and Functions
3. Download configuration files
4. Configure domain and hosting

## 📱 Mobile App Features
- Cross-platform (Android & iOS)
- Offline capabilities
- Push notifications
- Biometric authentication
- Payment integration

## 🌐 Web Application Features
- Responsive design
- Admin dashboard
- Property management
- Analytics and reporting
- Payment processing

## 🔐 Security
- Firebase Authentication
- Role-based access control
- Secure payment processing
- Data encryption
- GDPR compliance

## 📊 Analytics & Monitoring
- Google Analytics
- Firebase Analytics
- Error tracking
- Performance monitoring

## 🤝 Contributing
1. Fork the repository
2. Create a feature branch
3. Make changes
4. Submit a pull request

## 📄 License
This project is licensed under the MIT License.

## 📞 Support
For support, email support@cityroosts.com or visit our help center.

---
© 2025 CityRoosts. All rights reserved.
