# CityRoosts - Security Setup

## Important Security Notes

### Firebase Service Account Key
This project requires a Firebase service account key for backend operations. **NEVER commit the actual service account key to version control.**

#### Setup Instructions:
1. Go to your Firebase Console
2. Navigate to Project Settings > Service Accounts
3. Click "Generate new private key"
4. Download the JSON file
5. Rename it to match the pattern in your code (e.g., `cityroosts-18e33-firebase-adminsdk-fbsvc-5e318935a3.json`)
6. Place it in `backend/functions/` directory
7. Make sure it's listed in `.gitignore` (it already is)

#### For Deployment:
- For Firebase Functions: Use Firebase CLI and environment configuration
- For Google Cloud Engine: Use Google Cloud Secret Manager or environment variables
- For local development: Store the file locally but never commit it

### Environment Variables
Create `.env` files for different environments:
- `.env.development`
- `.env.production`
- `.env.local`

These files should contain:
```
FIREBASE_PROJECT_ID=your-project-id
RAZORPAY_KEY_ID=your-razorpay-key
RAZORPAY_KEY_SECRET=your-razorpay-secret
```

## Deployment Security Checklist
- [ ] Service account keys are not in version control
- [ ] Environment variables are properly configured
- [ ] Firebase security rules are implemented
- [ ] API endpoints have proper authentication
- [ ] Rate limiting is implemented
- [ ] Input validation is in place
