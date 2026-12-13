import { useState } from 'react';
import { Pressable, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getAuth, signInWithEmailAndPassword } from '@react-native-firebase/auth';
import styles from './styles';
import errorMessage from './errors';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function logIn() {
    if (!email.trim() || !password) return setMessage('Enter your email and password.');
    setBusy(true);
    setMessage('');
    try {
      await signInWithEmailAndPassword(getAuth(), email.trim(), password);
      // RootNavigator switches screens automatically
    } catch (e) {
      setMessage(errorMessage(e));
      setBusy(false);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>BudgetBliss</Text>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail}
        autoCapitalize="none" autoComplete="email" keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Password" value={password}
        onChangeText={setPassword} secureTextEntry autoCapitalize="none" />
      <Text style={styles.message}>{message}</Text>
      <Pressable style={styles.button} onPress={logIn} disabled={busy}>
        <Text style={styles.buttonText}>{busy ? 'Logging in…' : 'Log in'}</Text>
      </Pressable>
      <Pressable onPress={() => navigation.navigate('ForgotPassword')}>
        <Text style={styles.link}>Forgot password?</Text>
      </Pressable>
      <Pressable onPress={() => navigation.navigate('Signup')}>
        <Text style={styles.link}>New here? Create an account</Text>
      </Pressable>
    </SafeAreaView>
  );
}