# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

VNFoodScan is an Expo-based React Native application using Expo Router for file-based navigation. The app targets iOS, Android, and web platforms with support for both light and dark themes.

**Key Technologies:**
- Expo SDK ~54.0 with React Native 0.81.5
- React 19.1.0 with TypeScript 5.9
- Expo Router 6.0 for file-based navigation
- React Navigation for navigation components
- React Native Reanimated for animations
- Expo Camera for photo capture
- Expo Image Picker for gallery access

**Experimental Features Enabled:**
- Typed routes (`typedRoutes: true`)
- React Compiler (`reactCompiler: true`)
- New Architecture (`newArchEnabled: true`)

## Development Commands

### Running the App
```bash
# Start development server
npm start
# or
npx expo start

# Platform-specific launches
npm run android    # Run on Android emulator
npm run ios        # Run on iOS simulator
npm run web        # Run in web browser
```

### Code Quality
```bash
# Run ESLint
npm run lint
```

### Project Reset
```bash
# Move starter code to app-example/ and create blank app/
npm run reset-project
```

## Architecture & Code Organization

### File-Based Routing (Expo Router)

The app uses Expo Router's file-based routing system. Route structure is defined by the file system:

- **app/_layout.tsx**: Root layout with onboarding logic and navigation stack
- **app/onboarding/_layout.tsx**: Onboarding flow layout
- **app/onboarding/welcome1.tsx**: Gender selection screen
- **app/onboarding/welcome2.tsx**: Height/weight input screen
- **app/onboarding/welcome3.tsx**: Health goal selection screen
- **app/onboarding/welcome4.tsx**: Completion screen
- **app/(tabs)/_layout.tsx**: Tab navigator layout with 3 tabs: Home, Camera, Explore
- **app/(tabs)/index.tsx**: Home screen (default route)
- **app/(tabs)/camera.tsx**: Camera screen for food photo capture
- **app/(tabs)/explore.tsx**: Explore screen
- **app/food-result.tsx**: Food analysis result display screen
- **app/modal.tsx**: Modal presentation example

**Important Routing Concepts:**
- Folders in parentheses like `(tabs)` create route groups without adding path segments
- `_layout.tsx` files define layout components for that route level
- Root layout checks onboarding status and redirects accordingly
- First-time users are directed to `/onboarding/welcome1`

### Path Aliases

TypeScript paths are configured with `@/*` alias pointing to project root:

```typescript
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from '@/components/themed-text';
```

### Component Organization

**Core UI Components** (`components/`):
- **themed-text.tsx / themed-view.tsx**: Theme-aware wrappers that automatically adapt to light/dark mode
- **haptic-tab.tsx**: Tab bar button with haptic feedback
- **hello-wave.tsx**: Animated component example
- **parallax-scroll-view.tsx**: Scroll view with parallax header effect
- **external-link.tsx**: Link component for external URLs

**Specialized Components** (`components/ui/`):
- **icon-symbol.tsx / icon-symbol.ios.tsx**: Platform-specific icon rendering (uses SF Symbols on iOS)
- **collapsible.tsx**: Expandable/collapsible section component

### Custom Hooks

**hooks/use-color-scheme.ts** (with web variant):
- Returns current color scheme ('light' | 'dark')
- Has platform-specific implementations for native and web

**hooks/use-theme-color.ts**:
- Hook to get theme-specific colors from the Colors constant
- Automatically adapts based on current color scheme

### Services

**services/food-analysis.ts**:
- API integration for food image upload and analysis
- `uploadFoodImage(imageUri)`: Uploads image to server and returns food analysis
- `mockFoodAnalysis(imageUri)`: Mock function for testing without API
- Replace API_ENDPOINT constant with actual server URL

**services/onboarding.ts**:
- User onboarding data persistence with AsyncStorage
- `hasCompletedOnboarding()`: Check if user completed onboarding
- `setOnboardingCompleted()`: Mark onboarding as completed
- `saveUserProfile(profile)`: Save user profile data (gender, height, weight, health goal)
- `getUserProfile()`: Retrieve saved user profile
- `calculateBMI(height, weight)`: Calculate BMI from height and weight
- `calculateDailyCalories(profile)`: Calculate recommended daily calories based on profile
- `resetOnboarding()`: Clear onboarding data (for testing)

### Theme System

**constants/theme.ts** defines:
- **Colors**: Light and dark color palettes with semantic names (text, background, tint, icon, etc.)
- **Fonts**: Platform-specific font families (iOS system fonts, web font stacks, default fallbacks)

## Development Patterns

### Theme-Aware Components

Use themed components or hooks to ensure proper light/dark mode support:

```typescript
// Use themed components
<ThemedView style={styles.container}>
  <ThemedText type="title">Hello</ThemedText>
</ThemedView>

// Or use useThemeColor hook
const backgroundColor = useThemeColor('background');
```

### Platform-Specific Code

The app uses platform-specific file extensions:
- `.ios.tsx` - iOS-specific implementation
- `.web.tsx` - Web-specific implementation
- `.tsx` - Default/Android implementation

Example: `icon-symbol.ios.tsx` vs `icon-symbol.tsx`

### Navigation

Use Expo Router's navigation hooks and components:

```typescript
import { useRouter, Link } from 'expo-router';

// Programmatic navigation
const router = useRouter();
router.push('/modal');

// Declarative navigation
<Link href="/modal">Open Modal</Link>
```

### Assets

- Icons and images stored in `assets/images/`
- App uses adaptive icons for Android with foreground, background, and monochrome variants
- Icon assets configured in `app.json` under platform-specific sections

## Onboarding Flow

First-time users go through a 4-step onboarding process to personalize their experience:

**Onboarding Screens:**
1. **Welcome1 (Gender Selection)**: User selects gender (Male/Female)
2. **Welcome2 (Body Metrics)**: User inputs height (cm) and weight (kg)
3. **Welcome3 (Health Goal)**: User selects health goal (Lose/Maintain/Gain weight)
4. **Welcome4 (Completion)**: Success animation and entry to main app

**Data Persistence:**
- Uses AsyncStorage for local data storage
- Stores user profile: gender, height, weight, healthGoal, completedAt
- Root layout checks onboarding status on app start
- Redirects to appropriate screen based on completion status

**Key Implementation Files:**
- `app/onboarding/welcome*.tsx`: Individual onboarding screens
- `services/onboarding.ts`: Data persistence and profile management
- `app/_layout.tsx`: Onboarding routing logic

**Design Features:**
- Linear gradients with soft colors
- Smooth animations (Welcome4 checkmark)
- Pagination dots showing progress
- Responsive keyboard handling (Welcome2)
- Form validation with user-friendly alerts

**Health Calculations:**
- BMI calculation from height and weight
- Daily calorie recommendations using Mifflin-St Jeor Equation
- Goal-based adjustments: -500 cal (lose), +0 (maintain), +500 (gain)

**Testing Onboarding:**
```typescript
import { resetOnboarding } from '@/services/onboarding';
await resetOnboarding(); // Clear data to test flow again
```

## Food Scanning Feature

The app's main feature allows users to capture food images and receive nutritional analysis:

**Camera Flow:**
1. User navigates to Camera tab
2. Grants camera/photo permissions if needed
3. Can take photo with camera OR select from gallery
4. Preview captured image with "Retake" or "Analyze" options
5. Image uploaded to server for analysis
6. Results displayed with food name, ingredients, and calories

**Key Implementation Files:**
- `app/(tabs)/camera.tsx`: Camera UI with CameraView, image preview, and upload logic
- `app/food-result.tsx`: Analysis results display with ingredients list and nutrition info
- `services/food-analysis.ts`: API integration (currently uses mock data)

**Permissions Required:**
- Camera access (iOS/Android)
- Photo library access (iOS/Android)
- Configured in `app.json` plugins section

**API Integration:**
- Replace `API_ENDPOINT` in `services/food-analysis.ts` with actual server URL
- Server should accept multipart/form-data POST with 'image' field
- Expected response format: `{ name, ingredients[], calories, unit }`
- Currently uses `mockFoodAnalysis()` for testing

## Important Configuration Notes

- **URL Scheme**: `vnfoodscan://` for deep linking
- **Edge-to-Edge UI**: Enabled on Android (`edgeToEdgeEnabled: true`)
- **Web Output**: Static site generation (`"output": "static"`)
- **Strict TypeScript**: Enabled in tsconfig.json
- **Camera Permissions**: Configured via expo-camera and expo-image-picker plugins

## Testing

No test infrastructure is currently set up in this project. Consider adding Jest with React Native Testing Library if tests are needed.
