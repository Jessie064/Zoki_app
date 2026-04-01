# 💍 Zoki Kasal — Wedding Marketplace App

> **Plan Your Dream Wedding. Within Your Budget.**

Zoki Kasal is a mobile wedding planning marketplace built with **React Native (Expo)**. It connects engaged couples in Cebu, Philippines with local wedding vendors — from photographers and caterers to venues and entertainment.

---

## 📱 Overview

The app supports two distinct user roles:

| Role | Description |
|---|---|
| **Customer** | Engaged couples who browse vendors, manage their budget, chat, and book services |
| **Vendor** | Wedding businesses that list their services and receive booking inquiries |

---

## 🗂 Project Structure

```
wedding-app/
├── app/
│   ├── _layout.tsx              # Root layout (SafeAreaProvider + StatusBar + Stack)
│   ├── index.tsx                # Landing screen — role selection (Customer / Vendor)
│   ├── login.tsx                # Shared login screen for both roles
│   ├── theme.ts                 # Centralised design tokens (colors, radius, shadows)
│   │
│   ├── components/
│   │   ├── TopNav.tsx           # Back button + logo nav bar (used on registration flows)
│   │   ├── BottomNav.tsx        # Tab bar for Customer dashboard screens
│   │   ├── FormInput.tsx        # Reusable labelled text input
│   │   └── GradientButton.tsx   # Primary / outline gradient action button
│   │
│   ├── constants/
│   │   └── data.ts              # Vendor seed data + Cebu barangay list
│   │
│   ├── customer/
│   │   ├── signup.tsx           # Customer registration — name, email, date, password
│   │   ├── location.tsx         # Wedding location picker (barangay search)
│   │   ├── home.tsx             # Dashboard — budget card, quick actions, categories
│   │   ├── browse.tsx           # Vendor listing with search + category filters
│   │   ├── vendor-detail.tsx    # Individual vendor profile page
│   │   ├── chat.tsx             # Real-time-style messaging with vendors
│   │   ├── booked.tsx           # Confirmed bookings list
│   │   ├── checklist.tsx        # Wedding planning checklist + expense tracker
│   │   └── profile.tsx          # Customer account & settings
│   │
│   └── vendor/
│       ├── register.tsx         # Vendor registration — business name, email, password
│       ├── payment.tsx          # Subscription activation via GCash / PayMaya
│       ├── profile-setup.tsx    # Vendor profile — category, barangay, price, description
│       ├── upload.tsx           # Showcase video upload + service tags
│       ├── dashboard.tsx        # Vendor home — inquiry stats and recent activity
│       ├── inquiries.tsx        # Incoming booking inquiries management
│       ├── booking-detail.tsx   # Full detail view of a single inquiry/booking
│       └── payment.tsx          # Vendor subscription payment screen
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or newer)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Expo Go](https://expo.dev/client) app on your phone (iOS or Android)

### Installation

```bash
# 1. Navigate into the app directory
cd wedding-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

Then scan the QR code with **Expo Go** on your phone.

### Platform-specific starts

```bash
npm run android   # Open on Android emulator
npm run ios       # Open on iOS simulator (Mac only)
npm run web       # Open in browser
```

---

## 🎨 Design System

All design tokens live in `app/theme.ts` and are imported across every screen.

### Colour Palette

| Token | Hex | Use |
|---|---|---|
| `rose` | `#C85B7A` | Primary brand colour, buttons, highlights |
| `plum` | `#7B4FA8` | Gradient end, accents |
| `gold` | `#C9A84C` | Star ratings |
| `cream` | `#FBF8F4` | Screen backgrounds |
| `ink` | `#1E1B2E` | Primary text |
| `gradStart → gradEnd` | `#C85B7A → #7B4FA8` | All gradient elements |

### Shadows

| Token | Use |
|---|---|
| `SHADOWS.sm` | Cards, inputs, buttons |
| `SHADOWS.md` | Selected/active cards |
| `SHADOWS.lg` | Dropdowns, modals |
| `SHADOWS.glow` | Hero gradient elements (rose glow) |

---

## 🧩 Reusable Components

### `<TopNav onBack={fn} />`
Top navigation bar with a back button and centered Zoki Kasal logo. Automatically pads for the device status bar using `useSafeAreaInsets()`.

### `<BottomNav active="home" />`
Customer tab bar with icons for Home, Browse, Booked, Checklist, and Profile.

### `<FormInput label="..." placeholder="..." />`
Styled labelled text field. Accepts all standard `TextInput` props.

### `<GradientButton label="..." onPress={fn} outline? />`
Primary action button with rose→plum gradient. Pass `outline` prop for the secondary style.

---

## 👤 Customer Journey

```
Landing Screen
    └── Customer Sign Up (name, email, wedding date, password)
            └── Location Picker (barangay search across 80 Cebu City barangays)
                    └── Customer Home (budget card, quick actions, categories)
                            ├── Browse Vendors (search + filter by category)
                            │       └── Vendor Detail → Chat / Book / Add to Plan
                            ├── Chat (messaging with vendors)
                            ├── Booked (confirmed bookings)
                            ├── Checklist (tasks + expenses)
                            └── Profile (account settings)
```

---

## 🏪 Vendor Journey

```
Landing Screen
    └── Vendor Register (business name, owner name, email, password)
            └── Subscription Payment (GCash / PayMaya — ₱249/month)
                    └── Profile Setup (category, barangay, price, description, contact)
                            └── Upload Showcase (video + service tags)
                                    └── Vendor Dashboard
                                            ├── Inquiries (incoming bookings)
                                            └── Booking Detail
```

---

## 📦 Key Dependencies

| Package | Version | Purpose |
|---|---|---|
| `expo` | ~54 | Core Expo SDK |
| `expo-router` | ~6 | File-based routing |
| `expo-linear-gradient` | ~15 | Gradient backgrounds and buttons |
| `expo-status-bar` | ~3 | Translucent status bar |
| `react-native-safe-area-context` | ~5.6 | Status bar / notch insets |
| `react-native-screens` | ~4.16 | Native screen optimisation |
| `react-native-reanimated` | ~4.1 | Animation support |
| `@react-navigation/native` | ~7 | Navigation primitives |

---

## 🌏 Location Data

The app includes all **80 official barangays of Cebu City** in `app/constants/data.ts`, used in the customer location picker and the vendor profile setup.

---

## 📋 Scripts

| Command | Description |
|---|---|
| `npm start` | Start Expo dev server |
| `npm run android` | Run on Android |
| `npm run ios` | Run on iOS |
| `npm run web` | Run in browser |
| `npm run lint` | Run ESLint |

---

## 🛠 Tech Stack

- **Framework:** React Native 0.81 + Expo 54
- **Router:** Expo Router (file-based, similar to Next.js)
- **Language:** TypeScript
- **Styling:** React Native StyleSheet (no external CSS framework)
- **Gradients:** expo-linear-gradient
- **Safe Area:** react-native-safe-area-context

---

## 📸 App Screens Summary

| Screen | Route |
|---|---|
| Landing | `/` |
| Login | `/login` |
| Customer Sign Up | `/customer/signup` |
| Location Picker | `/customer/location` |
| Customer Home | `/customer/home` |
| Browse Vendors | `/customer/browse` |
| Vendor Detail | `/customer/vendor-detail` |
| Chat | `/customer/chat` |
| Booked | `/customer/booked` |
| Checklist | `/customer/checklist` |
| Customer Profile | `/customer/profile` |
| Vendor Register | `/vendor/register` |
| Vendor Payment | `/vendor/payment` |
| Vendor Profile Setup | `/vendor/profile-setup` |
| Vendor Upload | `/vendor/upload` |
| Vendor Dashboard | `/vendor/dashboard` |
| Vendor Inquiries | `/vendor/inquiries` |
| Booking Detail | `/vendor/booking-detail` |

---

*Zoki Kasal — Making wedding planning in Cebu beautiful, simple, and budget-friendly.* 💍
