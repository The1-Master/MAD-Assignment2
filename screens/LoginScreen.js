import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import ScreenWrapper from '../components/ScreenWrapper';
import showAlert from '../utils/showAlert';
import colors from '../theme/colors';

// onLogin(email, password) is given by App.js and checks the saved users.
// onGoToSignUp() switches to the Sign Up screen.
export default function LoginScreen({ onLogin, onGoToSignUp }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email.trim() || !password) {
      showAlert('Missing details', 'Please enter your email and password.');
      return;
    }
    onLogin(email.trim().toLowerCase(), password);
  };

  return (
    <ScreenWrapper>
      <View style={styles.logoRow}>
        <Ionicons name="aperture" size={24} color={colors.primary} />
        <Text style={styles.logoText}>Logoipsum</Text>
      </View>

      <Text style={styles.title}>Sign in to your{'\n'}Account</Text>
      <Text style={styles.subtitle}>Enter your email and password to log in</Text>

      <CustomInput
        label="Email"
        placeholder="Loisbecket@gmail.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <CustomInput
        label="Password"
        placeholder="*******"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
      />

      <Pressable
        onPress={() => showAlert('Forgot Password', 'Password reset is not available yet.')}
        hitSlop={8}
        style={styles.forgot}
      >
        <Text style={styles.link}>Forgot Password ?</Text>
      </Pressable>

      <CustomButton title="Log In" onPress={handleLogin} />

      <View style={styles.dividerRow}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>Or</Text>
        <View style={styles.dividerLine} />
      </View>

      <CustomButton
        title="Continue with Google"
        variant="outline"
        icon={<Ionicons name="logo-google" size={18} color={colors.google} />}
        onPress={() => showAlert('Continue with Google', 'Google sign-in is not available yet.')}
      />
      <CustomButton
        title="Continue with Facebook"
        variant="outline"
        icon={<Ionicons name="logo-facebook" size={18} color={colors.facebook} />}
        onPress={() => showAlert('Continue with Facebook', 'Facebook sign-in is not available yet.')}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Don't have an account? </Text>
        <Pressable onPress={onGoToSignUp} hitSlop={8}>
          <Text style={styles.link}>Sign Up</Text>
        </Pressable>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },
  logoText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginLeft: 6,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.text,
    letterSpacing: -0.6,
    lineHeight: 42,
  },
  subtitle: {
    fontSize: 12,
    color: colors.label,
    marginTop: 12,
    marginBottom: 28,
  },
  forgot: {
    alignSelf: 'flex-end',
    marginTop: -4,
    marginBottom: 20,
  },
  link: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.link,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    fontSize: 12,
    color: colors.label,
    marginHorizontal: 12,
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
});
