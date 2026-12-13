import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    screen: { flex: 1, justifyContent: 'center', padding: 24, gap: 12, backgroundColor: '#fff' },
    title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: '#14532d' },
    input: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 8, padding: 14, color: '#111' },
    button: { backgroundColor: '#15803d', borderRadius: 8, padding: 14, alignItems: 'center' },
    buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
    link: { color: '#15803d', textAlign: 'center', padding: 6 },
    message: { textAlign: 'center', color: '#334155' },
});