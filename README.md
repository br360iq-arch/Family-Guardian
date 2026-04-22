# 🛡️ Guardian AI Family Safety

A production-ready parental control mobile application built with **Expo + React Native + TypeScript**.

---

## 🚀 Quick Start (Replit / Local)

```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Clear cache and start
npx expo start --clear
```

---

## 📁 Project Structure

```
guardian-ai/
├── app/                     # Expo Router screens
│   ├── _layout.tsx          # Root navigation layout
│   ├── index.tsx            # Home screen
│   ├── login.tsx            # Login screen
│   ├── register.tsx         # Registration screen
│   ├── parentDashboard.tsx  # Parent monitoring dashboard
│   ├── childDevice.tsx      # Child device mode
│   ├── pairing.tsx          # Device pairing screen
│   ├── alerts.tsx           # Alert notifications
│   └── settings.tsx         # App settings
│
├── components/              # Reusable UI components
│   ├── DashboardHeader.tsx
│   ├── StatusCard.tsx
│   ├── InfoCard.tsx
│   ├── AlertCard.tsx
│   ├── DeviceCard.tsx
│   └── BigActionButton.tsx
│
├── services/                # Business logic & data services
│   ├── deviceService.ts     # Device pairing & management
│   ├── batteryService.ts    # Battery monitoring
│   ├── locationService.ts   # Location tracking
│   ├── usageService.ts      # Screen time & app usage
│   ├── alertService.ts      # Alert creation & management
│   └── notificationService.ts  # Push notifications
│
├── context/
│   └── AppContext.tsx       # Global state management
│
├── utils/
│   ├── logger.ts            # Logging system
│   └── constants.ts         # App constants & colors
│
└── types/
    ├── user.ts
    ├── device.ts
    └── alert.ts
```

---

## 🔐 Demo Credentials

| Field    | Value               |
|----------|---------------------|
| Email    | parent@demo.com     |
| Password | demo1234            |

---

## 🔗 Demo Pairing Code

```
847291
```

---

## 📱 Features

### ✅ Implemented
- **Home Screen** — App entry with navigation to all modes
- **Authentication** — Login & register with mock auth
- **Parent Dashboard** — Real-time device monitoring cards
- **Child Device Mode** — Monitoring status + SOS button
- **Device Pairing** — Generate / enter 6-digit pairing codes
- **Alerts Screen** — Categorized alerts (critical / warning / info)
- **Settings** — Notification toggles, screen time limits, profile
- **State Management** — React Context for all app state
- **Services** — Battery, location, usage, alerts (mock data)
- **Logging** — Console logging for all key events
- **Error Handling** — try/catch with fallback data in all services

### 🔜 Future Modules (Placeholder Architecture Ready)
- Real GPS tracking with live map
- App blocking & content filtering
- AI behavior analysis
- Cloud synchronization
- Push notifications (expo-notifications)
- Screen time enforcement

---

## 🎨 UI Design

| Token        | Value     |
|--------------|-----------|
| Background   | `#020617` |
| Card         | `#111827` |
| Primary Blue | `#3b82f6` |
| Success      | `#22c55e` |
| Alert Red    | `#ef4444` |
| Warning      | `#f59e0b` |

---

## 📋 Logging Events

All events logged via `utils/logger.ts`:

| Event                  | Trigger                   |
|------------------------|---------------------------|
| `APP_STARTED`          | App launch                |
| `NAVIGATION_LOADED`    | Root layout mounted       |
| `USER_LOGGED_IN`       | Successful login/register |
| `PAIRING_INITIATED`    | Pairing attempt started   |
| `PAIRING_SUCCESS`      | Device successfully paired |
| `DEVICE_CONNECTED`     | Device goes online        |
| `LOCATION_UPDATED`     | Location refresh          |
| `SCREEN_TIME_UPDATED`  | Usage stats refresh       |
| `ALERT_TRIGGERED`      | New alert created         |
| `SOS_TRIGGERED`        | Child presses SOS         |

---

## 🛠️ Tech Stack

- **Expo SDK 51**
- **Expo Router v3** (file-based navigation)
- **React Native 0.74**
- **TypeScript**
- **React Context API**
- **expo-location** (placeholder for real GPS)
- **expo-battery** (placeholder for real battery)
