# Assignment 2 – Sign Up & Login (React Native)

A React Native (Expo) app with two screens, **Sign Up** and **Login**, built from the reference designs.

## Features
- The app opens on the **Sign Up** screen.
- Screens switch with **conditional rendering** (`useState`), not a navigation library.
- **Register** saves the user (full name, email, password, phone, date of birth) in an **array of objects**. Many users can be stored. After signing up, the Login screen opens automatically.
- **Log In** checks the email and password against the saved users:
  - match → alert **"User login successfully"**
  - no match → alert **"User not found"**
- Reusable components: `CustomInput` and `CustomButton`. Label, placeholder, secure text, keyboard type and icons are passed as props.
- Core React Native components only. No Redux, no Context API and no UI libraries.

## Project structure
```
App.js                      state (currentScreen, users) + screen switching
components/CustomInput.js   reusable input (label, placeholder, password eye toggle, icons)
components/CustomButton.js  reusable button (primary / outline)
components/ScreenWrapper.js shared page layout (scroll + keyboard handling)
screens/SignUpScreen.js     Sign Up screen
screens/LoginScreen.js      Login screen
theme/colors.js             colours
utils/showAlert.js          Alert.alert on phone, window.alert on web
```

## Run it
```bash
npm install
npx expo start
```
Scan the QR code with the **Expo Go** app on your phone, or press `w` to open it in a browser.
