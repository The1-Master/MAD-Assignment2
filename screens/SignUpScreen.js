import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import ScreenWrapper from '../components/ScreenWrapper';
import showAlert from '../utils/showAlert';
import colors from '../theme/colors';

// Turns typed digits into DD/MM/YYYY as the user types.
function formatDate(text) {
  const digits = text.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

// Small flag + dropdown arrow shown at the start of the phone number field.
function CountryPicker() {
  return (
    <View style={styles.country}>
      <View style={styles.flag}>
        <View style={styles.flagBarVertical} />
        <View style={styles.flagBarHorizontal} />
      </View>
      <Ionicons name="chevron-down" size={14} color={colors.label} />
      <View style={styles.countryDivider} />
    </View>
  );
}

// onRegister(user) is given by App.js. It returns true when the user was saved.
// onGoToLogin() switches to the Login screen.
export default function SignUpScreen({ onRegister, onGoToLogin }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    if (!fullName.trim() || !email.trim() || !password) {
      showAlert('Missing details', 'Please enter your full name, email and password.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      showAlert('Invalid email', 'Please enter a valid email address.');
      return;
    }

    onRegister({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      password,
      phone: phone.trim(),
      dob,
    });
  };

  return (
    <ScreenWrapper>
      <Pressable onPress={onGoToLogin} hitSlop={12} style={styles.back} accessibilityLabel="Back">
        <Ionicons name="arrow-back" size={22} color={colors.text} />
      </Pressable>

      <Text style={styles.title}>Sign up</Text>
      <Text style={styles.subtitle}>Create an account to continue!</Text>

      <CustomInput
        label="Full Name"
        placeholder="Lois Becket"
        value={fullName}
        onChangeText={setFullName}
        autoCapitalize="words"
      />
      <CustomInput
        label="Email"
        placeholder="Loisbecket@gmail.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <CustomInput
        label="Birth of date"
        placeholder="18/03/2024"
        value={dob}
        onChangeText={(text) => setDob(formatDate(text))}
        keyboardType="number-pad"
        maxLength={10}
        rightIcon="calendar-outline"
      />
      <CustomInput
        label="Phone Number"
        placeholder="(454) 726-0592"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        leftElement={<CountryPicker />}
      />
      <CustomInput
        label="Set Password"
        placeholder="*******"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
      />

      <View style={styles.buttonSpace}>
        <CustomButton title="Register" onPress={handleRegister} />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <Pressable onPress={onGoToLogin} hitSlop={8}>
          <Text style={styles.link}>Login</Text>
        </Pressable>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  back: {
    alignSelf: 'flex-start',
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -0.6,
  },
  subtitle: {
    fontSize: 12,
    color: colors.label,
    marginTop: 8,
    marginBottom: 24,
  },
  buttonSpace: {
    marginTop: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: 24,
  },
  footerText: {
    fontSize: 12,
    color: colors.label,
  },
  link: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.link,
  },
  country: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  flag: {
    width: 22,
    height: 16,
    borderRadius: 3,
    backgroundColor: colors.white,
    borderWidth: 0.5,
    borderColor: colors.border,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 4,
  },
  flagBarVertical: {
    position: 'absolute',
    width: 4,
    height: '100%',
    backgroundColor: '#CE1124',
  },
  flagBarHorizontal: {
    position: 'absolute',
    height: 4,
    width: '100%',
    backgroundColor: '#CE1124',
  },
  countryDivider: {
    width: 1,
    height: 20,
    backgroundColor: colors.border,
    marginLeft: 8,
  },
});
