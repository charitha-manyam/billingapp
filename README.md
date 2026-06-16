# Smart Billing & Quotation App

A React Native mobile app for small businesses to manage quotations, invoices, purchases, customers, credit notes, and debit notes — all offline with local data persistence.

## Features

- **Dashboard** — business overview with quick-action shortcuts
- **Quotations** — create, view, and manage quotations; convert to invoices
- **Invoices** — full invoice lifecycle with PDF generation and sharing
- **Purchases** — track purchase orders from vendors
- **Credit & Debit Notes** — issue adjustments against invoices
- **Customers** — customer directory with contact and GST details
- **Company Setup** — configure your business profile and branding
- **Dark Mode** — system-aware theme with manual toggle
- **Offline-first** — all data persisted locally via AsyncStorage

## Tech Stack

| Layer | Library |
|---|---|
| Framework | React Native 0.85.3 + Expo ~56.0.12 |
| Navigation | React Navigation 7 (native-stack + bottom-tabs) |
| UI | React Native Paper (Material Design 3) |
| Icons | @expo/vector-icons (Ionicons) |
| State | React Context + useReducer |
| Storage | @react-native-async-storage/async-storage |
| PDF | expo-print + expo-sharing |
| Language | TypeScript 6 |
| Linting | ESLint 8 + Prettier 3 |

## Project Structure

```
src/
├── components/
│   ├── shared/          # Atomic UI components (AvatarCircle, StatusBadge, etc.)
│   └── *.tsx            # Feature components (CustomerCard, DocumentCard, etc.)
├── constants/           # Spacing, FontSize, BorderRadius, Shadow tokens
├── context/
│   └── AppContext.tsx   # Global state + AsyncStorage hydration
├── navigation/
│   ├── AppNavigator.tsx
│   ├── TabNavigator.tsx
│   └── types.ts         # AppScreenProps<T> helper type
├── screens/
│   ├── auth/
│   ├── company/
│   ├── customers/
│   ├── dashboard/
│   ├── invoices/
│   ├── more/
│   ├── purchases/
│   ├── quotations/
│   ├── creditNotes/
│   ├── debitNotes/
│   ├── reports/
│   └── sales/
├── services/
│   ├── pdf.ts           # PDF generation
│   └── storage.ts       # AsyncStorage helpers
├── types/
│   └── index.ts         # Shared TypeScript types
└── utils/               # Formatting, calculations, status helpers
```

## Getting Started

### Prerequisites

- Node.js 18+
- Android Studio (for Android builds) or Xcode (for iOS builds)
- Expo CLI

### Install dependencies

```bash
npm install
```

### Run on device/emulator

```bash
# Start Expo dev server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

### Lint & Format

```bash
npm run lint          # Check for ESLint errors
npm run lint:fix      # Auto-fix ESLint issues
npm run format        # Format all src files with Prettier
npm run format:check  # Check formatting without writing
```

## Android Release Build

1. Place your keystore file at `android/app/release.keystore`
2. Create `android/keystore.properties`:
   ```
   storeFile=release.keystore
   storePassword=YOUR_STORE_PASSWORD
   keyAlias=YOUR_KEY_ALIAS
   keyPassword=YOUR_KEY_PASSWORD
   ```
3. Build the release APK/AAB:
   ```bash
   cd android
   ./gradlew bundleRelease
   ```

## Environment

- Package: `com.smartbilling.app`
- Version: `1.0.0` (versionCode 1)
- Orientation: Portrait only
- Min Android: API 24+

## License

Private — all rights reserved.
