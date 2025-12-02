# BarberMatch UI Template

A modern, responsive UI template for a barber appointment booking application, built with React Native and Expo.

## Features

- **Role-based UI**: Distinct views for Customers and Barbers.
- **Appointment Management**: View pending, confirmed, and completed appointments.
- **Responsive Design**: Works on Web, iOS, and Android.
- **Modern Styling**: Clean interface using `lucide-react-native` icons and custom fonts.

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS version recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)

## Installation

1.  Clone the repository or download the source code.
2.  Navigate to the project directory:
    ```bash
    cd BarberMatch-UI-Template
    ```
3.  Install dependencies:
    ```bash
    npm install --legacy-peer-deps
    ```
    > **Note**: The `--legacy-peer-deps` flag is currently required to resolve dependency conflicts.

## Running the Application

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

## Project Structure

- `app/`: Main application screens and routing (Expo Router).
- `components/`: Reusable UI components (e.g., `AppointmentCard`, `BarberCard`).
- `data/`: Mock data for development.
- `assets/`: Images and fonts.

## Troubleshooting

- **Web Bundling Failed**: If you encounter alias resolution errors (e.g., `Unable to resolve "@/components/..."`), ensure `babel.config.js` exists and `tsconfig.json` is correctly configured with paths.

## Building for Android (APK)

To generate an APK file for Android devices:

1.  **Install EAS CLI**:
    ```bash
    npm install -g eas-cli
    ```

2.  **Login to Expo**:
    ```bash
    eas login
    ```

3.  **Configure the Project**:
    ```bash
    eas build:configure
    ```
    Select `Android` when prompted.

4.  **Build the APK**:
    To build a preview APK (installable on device):
    ```bash
    eas build -p android --profile preview
    ```
    
    > **Note**: You may need to configure `eas.json` to specify `buildType: "apk"` for the preview profile if you want a direct APK download instead of an AAB (App Bundle).

    Example `eas.json` for APK:
    ```json
    {
      "build": {
        "preview": {
          "android": {
            "buildType": "apk"
          }
        },
        "production": {}
      }
    }
    ```

