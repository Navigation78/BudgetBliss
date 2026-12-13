import { useState } from 'react';
import { Pressable, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getAuth, sendPasswordResetEmail } from '@react-native-firebase/auth';
import styles from './styles';
import errorMessage from './errors';

const SENT = 'If an account exists for that email, a reset link is on its way. Check spam too.';

export default function ForgotPasswordScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [busy, setBusy] = useState(false);

    async function sendLink() {
        if (!email.trim()) return setMessage('Enter your email.');
        setBusy(true);
        setMessage('');
        try {
            await sendPasswordResetEmail(getAuth(), email.trim());
            setMessage(SENT);
        } catch (e) {
            // Don't reveal whether an email is registered
            setMessage(e.code === 'auth/user-not-found' ? SENT : errorMessage(e));
        }
        setBusy(false);
    }

    return (
        <SafeAreaView style={styles.screen}>
            <Text style={styles.title}>Reset password</Text>
            <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail}
                autoCapitalize="none" autoComplete="email" keyboardType="email-address" />
            <Text style={styles.message}>{message}</Text>
            <Pressable style={styles.button} onPress={sendLink} disabled={busy}>
                <Text style={styles.buttonText}>{busy ? 'Sending…' : 'Send reset link'}</Text>
            </Pressable>
            <Pressable onPress={() => navigation.goBack()}>
                <Text style={styles.link}>Back to log in</Text>
            </Pressable>
        </SafeAreaView>
    );
}