import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, TextInput } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {
  getAuth,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from '@react-native-firebase/auth';

const auth = getAuth();

export default function App() {
  const [user, setUser] = useState(auth.currentUser);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  async function run(action: typeof signInWithEmailAndPassword) {
    setMessage('');
    if (!email.trim() || !password) {
      setMessage('Enter your email and password.');
      return;
    }
    try {
      await action(auth, email.trim(), password);
      setPassword('');
    } catch (e: any) {
      setMessage(e.code ?? e.message);
    }
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {user ? (
          <>
            <Text>Signed in as {user.email}</Text>
            <Button title="Sign out" onPress={() => signOut(auth)} />
          </>
        ) : (
          <>
            <Text style={styles.title}>BudgetBliss</Text>
            <TextInput style={styles.input} placeholder="Email" value={email}
              onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />
            <TextInput style={styles.input} placeholder="Password" value={password}
              onChangeText={setPassword} secureTextEntry />
            <Button title="Log in" onPress={() => run(signInWithEmailAndPassword)} />
            <Button title="Create account" onPress={() => run(createUserWithEmailAndPassword)} />
            <Text>{message}</Text>
          </>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24, gap: 12, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, color: '#000' },
});