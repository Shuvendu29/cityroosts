# CityRoosts Logo Integration

## Logo Locations

Your CityRoosts logo has been integrated into the following locations:

### Web Application
- **Public folder**: `/web/public/logo.png` - Used for favicon and manifest
- **Assets folder**: `/web/src/assets/logo.png` - For component imports
- **Components**:
  - `Header.tsx` - Logo in navigation bar
  - `HomePage.tsx` - Logo in hero section
  - `CityRoostsLogo.tsx` - Reusable logo component

### Mobile Application (Flutter)
- **Assets**: `/mobile/assets/images/logo.png`
- **Screens**:
  - `SplashScreen` - Animated logo on app startup
  - `HomeScreen` - Logo in app bar and hero section
- **Components**:
  - `CityRoostsLogo` widget - Reusable logo widget

## Logo Variants

### Web (React)
```tsx
// Basic logo
<CityRoostsLogo height={40} />

// Logo with text
<CityRoostsLogo height={40} showText={true} />

// Light variant (for dark backgrounds)
<CityRoostsLogo height={40} variant="light" />

// Clickable logo
<CityRoostsLogo height={40} onClick={() => navigate('/')} />
```

### Mobile (Flutter)
```dart
// Basic logo
CityRoostsLogo(height: 40)

// Logo with text
CityRoostsLogo(height: 40, showText: true)

// Custom text color
CityRoostsLogo(height: 40, showText: true, textColor: Colors.white)
```

## Usage Guidelines

### Size Recommendations
- **Header/Navigation**: 32-40px height
- **Hero sections**: 60-80px height
- **Splash screen**: 100-120px height
- **Favicon**: 32x32px, 16x16px

### Color Variants
- **Primary**: Use original colors on light backgrounds
- **Light**: White/inverted for dark backgrounds (web only)
- **Monochrome**: For specific brand applications

### Responsive Behavior
- Logo scales automatically based on screen size
- Text labels can be hidden on smaller screens
- Maintains aspect ratio across all sizes

## File Structure

```
web/
├── public/
│   ├── logo.png              # Main logo for HTML head
│   └── manifest.json         # References logo for PWA
├── src/
│   ├── assets/
│   │   └── logo.png          # Logo for component imports
│   └── components/
│       └── CityRoostsLogo.tsx # Reusable logo component

mobile/
├── assets/
│   └── images/
│       └── logo.png          # Main logo for Flutter
└── lib/
    ├── widgets/
    │   └── cityroosts_logo.dart # Reusable logo widget
    └── screens/
        └── splash_screen.dart    # Splash screen with logo
```

## Implementation Details

### Web Implementation
- Uses Material-UI Box component for image rendering
- Supports filter properties for color variations
- Click handlers for navigation
- Responsive sizing with sx props

### Mobile Implementation
- Uses Flutter Image.asset widget
- Error fallback to material icon
- Animation support in splash screen
- Consistent sizing across screens

## Brand Consistency

### Do's
✅ Use provided logo components for consistency
✅ Maintain proper aspect ratios
✅ Use appropriate size for context
✅ Ensure sufficient contrast with background

### Don'ts
❌ Don't stretch or distort the logo
❌ Don't use low-resolution versions
❌ Don't modify logo colors without brand guidelines
❌ Don't place logo on busy backgrounds without proper contrast

## Future Enhancements

### Planned Features
- [ ] Dark mode logo variant
- [ ] Animated logo transitions
- [ ] Vector SVG version for better scaling
- [ ] Logo preloader component
- [ ] A/B testing for logo placement

### Performance Optimizations
- [ ] WebP format for web
- [ ] Compressed PNG versions
- [ ] Lazy loading for large logos
- [ ] CDN optimization

## Technical Notes

### Web Bundle
- Logo is included in build bundle
- Public assets served directly by web server
- Component-based approach for reusability

### Mobile Assets
- Logo included in app bundle
- Asset declaration in pubspec.yaml
- Platform-specific sizing handled automatically

### SEO & PWA
- Logo used as favicon for browser tabs
- PWA manifest includes logo for home screen
- Structured data markup includes logo reference
