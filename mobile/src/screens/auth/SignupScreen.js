import { useState } from 'react';
import { Pressable, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getAuth, createUserWithEmailAndPassword } from '@react-native-firebase/auth';
import { styles, errorMessage, PasswordInput, PasswordChecklist, GoogleButton, isStrong } from './shared';

export default function SignupScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function signUp() {
    if (!email.trim()) return setMessage('Enter your email.');
    if (!isStrong(password)) return setMessage('Your password needs all three ticks.');
    if (password !== confirm) return setMessage('Passwords do not match.');
    setBusy(true);
    setMessage('');
    try {
      await createUserWithEmailAndPassword(getAuth(), email.trim(), password);
    } catch (e) {
      setMessage(errorMessage(e));
      setBusy(false);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>Create account</Text>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail}
        autoCapitalize="none" autoComplete="email" keyboardType="email-address" />
      <PasswordInput placeholder="Password" value={password} onChangeText={setPassword} />
      <PasswordChecklist password={password} />
      <PasswordInput placeholder="Confirm password" value={confirm} onChangeText={setConfirm} />
      <Text style={styles.message}>{message}</Text>
      <Pressable style={styles.button} onPress={signUp} disabled={busy}>
        <Text style={styles.buttonText}>{busy ? 'Creating…' : 'Create account'}</Text>
      </Pressable>
      <GoogleButton onError={setMessage} />
      <Pressable onPress={() => navigation.goBack()}>
        <Text style={styles.link}>Already have an account? Log in</Text>
      </Pressable>
    </SafeAreaView>
  );
}