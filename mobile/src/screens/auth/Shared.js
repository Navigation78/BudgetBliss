import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { GoogleSignin, isSuccessResponse } from '@react-native-google-signin/google-signin';
import { getAuth, GoogleAuthProvider, signInWithCredential } from '@react-native-firebase/auth';

export const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', padding: 24, gap: 12, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: '#14532d' },
  input: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 8, padding: 14, color: '#111' },
  passwordRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 8 },
  passwordInput: { flex: 1, padding: 14, color: '#111' },
  eye: { padding: 12 },
  rule: { color: '#64748b' },
  rulePassed: { color: '#15803d', fontWeight: '600' },
  button: { backgroundColor: '#15803d', borderRadius: 8, padding: 14, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  googleButton: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 8, padding: 14, alignItems: 'center' },
  googleText: { color: '#111', fontWeight: '600', fontSize: 16 },
  link: { color: '#15803d', textAlign: 'center', padding: 6 },
  message: { textAlign: 'center', color: '#b91c1c' },
});

const messages = {
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/invalid-credential': 'Wrong email or password.',
  'auth/email-already-in-use': 'That email already has an account. Log in instead.',
  'auth/weak-password': 'Please choose a stronger password.',
  'auth/password-does-not-meet-requirements': 'Please choose a stronger password.',
  'auth/operation-not-allowed': 'This sign-in method is not enabled in Firebase.',
  'auth/network-request-failed': 'No connection. Check your internet and try again.',
  'auth/too-many-requests': 'Too many attempts. Wait a bit and try again.',
};

export function errorMessage(error) {
  console.log('Auth error', error.code, error.message);
  return messages[error.code] ?? `Something went wrong (${error.code ?? error.message})`;
}

export const passwordRules = [
  { label: 'At least 8 characters', test: (p) => p.length >= 8 },
  { label: 'One capital letter', test: (p) => /[A-Z]/.test(p) },
  { label: 'One special character (e.g. ! @ # $)', test: (p) => /[^A-Za-z0-9\s]/.test(p) },
];

export const isStrong = (password) => passwordRules.every((rule) => rule.test(password));

export function PasswordInput(props) {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.passwordRow}>
      <TextInput {...props} style={styles.passwordInput} secureTextEntry={!visible}
        autoCapitalize="none" autoCorrect={false} />
      <Pressable style={styles.eye} onPress={() => setVisible(!visible)}
        accessibilityLabel={visible ? 'Hide password' : 'Show password'}>
        <Ionicons name={visible ? 'eye-off-outline' : 'eye-outline'} size={22} color="#475569" />
      </Pressable>
    </View>
  );
}

export function PasswordChecklist({ password }) {
  return (
    <View>
      {passwordRules.map((rule) => {
        const passed = rule.test(password);
        return (
          <Text key={rule.label} style={passed ? styles.rulePassed : styles.rule}>
            {passed ? '✓' : '○'} {rule.label}
          </Text>
        );
      })}
    </View>
  );
}

// Firebase console > Authentication > Sign-in method > Google > Web SDK configuration
GoogleSignin.configure({ webClientId: 'PASTE_YOUR_WEB_CLIENT_ID_HERE' });

export function GoogleButton({ onError }) {
  const [busy, setBusy] = useState(false);

  async function continueWithGoogle() {
    setBusy(true);
    onError('');
    try {
      await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
      await GoogleSignin.signOut(); // so the account chooser always appears
      const response = await GoogleSignin.signIn();
      if (isSuccessResponse(response)) {
        const credential = GoogleAuthProvider.credential(response.data.idToken);
        await signInWithCredential(getAuth(), credential);
        return; // RootNavigator switches screens
      }
    } catch (e) {
      console.log('Google sign-in error', e.code, e.message);
      onError(`Google sign-in failed (${e.code ?? e.message})`);
    }
    setBusy(false);
  }

  return (
    <Pressable style={styles.googleButton} onPress={continueWithGoogle} disabled={busy}>
      <Text style={styles.googleText}>{busy ? 'Please wait…' : 'Continue with Google'}</Text>
    </Pressable>
  );
}