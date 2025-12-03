# BarberMatch UI Template

A modern, responsive UI template for a barber appointment booking application, built with **React Native** and **Expo SDK 54**.

## 🚀 Features

- **Authentication**: Secure Sign Up, Login, and Sign Out using Supabase Auth.
- **Role Management**: Seamless role selection (Customer/Barber) with database persistence.
- **Appointment CRUD**: Full Create, Read, Update, Delete functionality for appointments.
- **Responsive Design**: Works on Web, iOS, and Android.
- **Modern Styling**: Clean interface using `lucide-react-native` icons and custom fonts.
- **Architecture**: Structured using a robust 3-layer architecture (Presentation, Business Logic, Data Access).

## ⚙️ Configuration

Create a `.env` file in the root directory with your Supabase credentials:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 🏗 Project Structure

The project follows a clean 3-layer architecture to separate concerns and ensure scalability:

```
barbermatch_ui_template/
├── app/                  # 🎨 Presentation Layer (UI)
│   ├── (barber)/         # Barber-specific screens
│   ├── (customer)/       # Customer-specific screens
│   └── ...               # Shared screens & layouts
├── services/             # 🧠 Business Logic Layer (BLL)
│   ├── authService.ts    # Authentication logic
│   ├── bookingService.ts # Booking & appointment logic
│   └── barberService.ts  # Barber management logic
├── api/                  # 💾 Data Access Layer (DAL)
│   ├── supabaseClient.ts # Database connection
│   └── ...               # API wrappers for Users, Barbers, Appointments
├── components/           # Reusable UI Components
├── types/                # TypeScript Data Models
└── ...
```

## 🛠 Prerequisites

- [Node.js](https://nodejs.org/) (LTS version recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)

## 📦 Installation

1.  Clone the repository or download the source code.
2.  Navigate to the project directory:
    ```bash
    cd BarberMatch-UI-Template
    ```
3.  Install dependencies:
    ```bash
    npm install --legacy-peer-deps
    ```
    > **Note**: The `--legacy-peer-deps` flag is currently recommended to resolve peer dependency warnings with the latest Expo SDK.

## 🏃‍♂️ Running the Application

### Web
To run the application in your web browser:
```bash
npx expo start --web
```
This will start the development server and open the app in your default browser (usually at `http://localhost:8081`).

### Mobile (iOS/Android)
To run on a physical device or emulator:

1.  Start the development server:
    ```bash
    npx expo start
    ```
2.  **Physical Device**: Download the **Expo Go** app from the App Store (iOS) or Google Play (Android). Scan the QR code displayed in the terminal.
3.  **Emulator**: Press `i` to open in iOS Simulator or `a` to open in Android Emulator (requires setup).

## 🔧 Troubleshooting

- **Dependency Issues**: If you encounter errors during installation, try deleting `node_modules` and `package-lock.json`, then run `npm install --legacy-peer-deps`.
- **Web Bundling Failed**: Ensure `babel.config.js` exists and `tsconfig.json` is correctly configured.

## 📱 Building for Android (APK)

To generate an APK file for Android devices:

1.  **Install EAS CLI**: `npm install -g eas-cli`
2.  **Login to Expo**: `eas login`
3.  **Configure**: `eas build:configure` (Select `Android`)
4.  **Build APK**: `eas build -p android --profile preview`
