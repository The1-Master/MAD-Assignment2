import { Alert, Platform } from 'react-native';

// Alert.alert shows a native dialog on Android and iOS.
// In the web preview Alert.alert does nothing, so we fall back to the browser's alert there.
export default function showAlert(title, message) {
  if (Platform.OS === 'web') {
    window.alert(message ? `${title}\n\n${message}` : title);
  } else {
    Alert.alert(title, message);
  }
}
