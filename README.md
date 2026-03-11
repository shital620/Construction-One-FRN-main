This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Splash Screen Generation

To generate splash screen images for both Android and iOS, run the following command:

```sh
npx react-native-bootsplash generate src/assets/images/applogopng.png --platforms=android,ios --background=FFFFFF --logo-width=180 --assets-output=assets/bootsplash --flavor=main --html=public/index.htm
```

## Folder Structure

The project is organized using a modular architecture to ensure scalability and clean separation of concerns. All source code resides in the `src/` directory.

### `src/` Overview

- **`app/`**: Core application setup.
  - `App.js`: Top-level application wrapper, including providers (Redux, Theme, etc.).
  - `Navigator.js`: Root navigation configuration and container.
- **`modules/`**: Feature-based organization. Each folder represents a vertical slice of the application, containing its own logic to maintain encapsulation.
  - **Modular Structure**: Each module (e.g., `auth/`, `home/`) is self-contained and typically includes:
    - `screens/`: Functional components for the module's main views.
    - `components/`: UI components specific only to this module.
    - `store/`: State management logic for the module (e.g., `authSlice.js`).
    - `utils/`: Helper functions and logic specific to this module.
  - **`auth/`**: Authentication flow (Login, OTP, Signup).
  - **`home/`**: Main dashboard and primary app features.
  - **`profile/`**: User settings and profile management.
- **`shared/`**: Common code shared across multiple modules.
  - `components/`: Generic UI elements (Buttons, Inputs, Modals).
  - `constant/`: Global application constants, theme colors, and layout configurations.
  - `services/`: API configuration and external service integrations.
  - `utils/`: Helper functions and utility logic.
- **`store/`**: Global state management configuration (Redux store, slices, and middleware).
- **`navigation/`**: Specific navigation stacks and route definitions.
- **`assets/`**: Static media assets including images, icons, and fonts.

### Visual Representation

```text
src/
├── app/              # App entry & root navigation
├── modules/          # Feature-based modular slices
│   └── auth/         # Example module structure
│       ├── components/ # Module-specific UI
│       ├── screens/    # Module-specific screens
│       ├── store/      # Module-specific state (e.g., authSlice.js)
│       └── utils/      # Module-specific helpers
├── shared/           # Reusable components, utils, services
├── store/            # Global Redux store configuration
├── navigation/       # Navigation definitions
└── assets/           # Media files
```

---

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
