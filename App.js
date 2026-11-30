import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import SignUpScreen from './screens/SignUpScreen';
import LoginScreen from './screens/LoginScreen';
import showAlert from './utils/showAlert';

export default function App() {
  // Which screen is shown. The app starts on Sign Up.
  const [currentScreen, setCurrentScreen] = useState('signup');

  // Every registered user is stored here as an object:
  // { fullName, email, password, phone, dob }
  const [users, setUsers] = useState([]);

  const handleRegister = (newUser) => {
    const alreadyExists = users.some((user) => user.email === newUser.email);
    if (alreadyExists) {
      showAlert('Email already registered', 'Please log in or use a different email.');
      return;
    }

    setUsers([...users, newUser]); // keeps the earlier users and adds the new one
    showAlert('Account created', 'You can now log in.');
    setCurrentScreen('login');
  };

  const handleLogin = (email, password) => {
    const match = users.find(
      (user) => user.email === email && user.password === password
    );

    if (match) {
      showAlert('User login successfully');
    } else {
      showAlert('User not found');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Conditional rendering instead of a navigation library */}
      {currentScreen === 'signup' ? (
        <SignUpScreen
          onRegister={handleRegister}
          onGoToLogin={() => setCurrentScreen('login')}
        />
      ) : (
        <LoginScreen
          onLogin={handleLogin}
          onGoToSignUp={() => setCurrentScreen('signup')}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
