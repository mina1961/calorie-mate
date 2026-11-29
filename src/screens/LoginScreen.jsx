import { useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    Pressable,
    Alert,
    ActivityIndicator,
    ScrollView,
    KeyboardAvoidingView,
} from 'react-native';

import { useAuth } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleLogin() {
        if (!email.trim() || !password) {
            Alert.alert('Error', 'Please fill in all fields.');
            return;
        }

        try {
            setIsSubmitting(true);
            await login(email.trim(), password);
        } catch (error) {
            Alert.alert(
                'Login failed',
                'Unable to sign in. Check your credentials and try again.'
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior="padding"
    >
        <ScrollView
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
        >
            <Text style={styles.logo}>CalorieMate</Text>

            <Text style={styles.subtitle}>
                Your smart nutrition companion
            </Text>

            <Text style={styles.title}>Welcome back!</Text>

            <TextInput
                style={styles.input}
                placeholder="Email address"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
            />

            <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <Pressable
                style={styles.button}
                onPress={handleLogin}
                disabled={isSubmitting}
            >
                {isSubmitting ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>Login</Text>
                )}
            </Pressable>

            <Pressable
                onPress={() => navigation.navigate('Register')}
            >
                <Text style={styles.link}>
                    Don't have an account? Register
                </Text>
            </Pressable>
        </ScrollView>
        </KeyboardAvoidingView>
    );
}
const styles = StyleSheet.create({
    container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#F5F8F5',
},
    logo: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#397D63',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 14,
        color: '#65786D',
        textAlign: 'center',
        marginBottom: 40,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#24352D',
        marginBottom: 24,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#D8E3DC',
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        marginBottom: 16,
    },
    button: {
        backgroundColor: '#397D63',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 8,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    link: {
        color: '#397D63',
        textAlign: 'center',
        marginTop: 24,
        fontSize: 14,
    },
});