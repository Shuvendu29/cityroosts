<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# CityRoosts Development Instructions

## Project Overview
This is a multi-platform house rental application with Flutter mobile app, React web app, and Firebase backend. The domain is cityroosts.com.

## Architecture Guidelines

### Mobile App (Flutter)
- Use Material Design 3
- Implement responsive layouts for different screen sizes
- Use Provider or Riverpod for state management
- Follow clean architecture principles
- Use Firebase SDK for Flutter

### Web App (React + TypeScript)
- Use Material-UI (MUI) for consistent design
- Implement responsive design with CSS Grid/Flexbox
- Use React Query for API state management
- Follow component composition patterns
- Use Firebase SDK for web

### Backend (Firebase)
- Use TypeScript for Cloud Functions
- Implement proper error handling and logging
- Use Firestore security rules
- Follow REST API conventions
- Implement proper authentication and authorization

## Code Standards

### General
- Use TypeScript whenever possible
- Implement proper error handling
- Add comprehensive logging
- Write unit and integration tests
- Use ESLint and Prettier for code formatting

### Naming Conventions
- Use camelCase for variables and functions
- Use PascalCase for components and classes
- Use kebab-case for file names
- Use UPPER_CASE for constants

### Security Best Practices
- Never commit API keys or secrets
- Use environment variables for configuration
- Implement proper input validation
- Use Firebase Security Rules
- Implement rate limiting

## Firebase Integration
- Use Firebase Authentication for user management
- Use Firestore for database operations
- Use Firebase Storage for file uploads
- Use Firebase Functions for backend logic
- Use Firebase Hosting for web deployment

## Payment Integration
- Integrate with Stripe for payment processing
- Implement proper payment flow
- Handle payment webhooks securely
- Store payment information securely

## User Roles and Permissions
- Property Owner: Can list properties, track payments, request services
- Tenant: Can search properties, make payments, book services
- Admin: Full access to manage all operations
- Service Provider: Can view and complete service requests

## Data Models
- User (with role-based permissions)
- Property (with details, images, availability)
- Booking (rental agreements)
- Payment (transaction records)
- Service (maintenance, cleaning, etc.)
- Notification (push notifications)

## Development Workflow
- Use feature branches for development
- Implement proper code reviews
- Run tests before merging
- Use CI/CD for automated deployment
- Monitor application performance

## Mobile-Specific Guidelines
- Implement offline capabilities where needed
- Use proper navigation patterns
- Implement push notifications
- Follow platform-specific design guidelines
- Optimize for performance and battery life

## Web-Specific Guidelines
- Implement proper SEO optimization
- Use server-side rendering where beneficial
- Implement proper accessibility (WCAG)
- Optimize for different browsers
- Implement proper caching strategies
