import { useEffect, useState } from 'react';
import {
    StyleSheet,
    Switch,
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
    const { login, resetPassword } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [resetMode, setResetMode] = useState(false);

    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        return navigation.addListener('blur', () => setShowPassword(false));
    }, [navigation]);

    async function handleReset() {
        const address = email.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
            Alert.alert('Email required', 'Enter a valid email address.');
            return;
        }

        setIsSubmitting(true);
        try {
            await resetPassword(address);
        } catch (error) {
            if (error.code !== 'auth/user-not-found') {
                const messages = {
                    'auth/invalid-email': 'Enter a valid email address.',
                    'auth/network-request-failed': 'Check your internet connection and try again.',
                    'auth/too-many-requests': 'Please wait a while before trying again.',
                };
                Alert.alert('Reset failed', messages[error.code] || 'Please try again later.');
                return;
            }
        } finally {
            setIsSubmitting(false);
        }

        // Keep the response identical for registered and unknown addresses.
        setResetMode(false);
        Alert.alert('Check your email',
            'If this address is registered, you will receive a password reset link. Check your spam folder too.');
    }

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

            <Text style={styles.title}>
                {resetMode ? 'Reset password' : 'Welcome back!'}
            </Text>
            {resetMode && (
                <Text style={styles.instructions}>
                    Enter your account email to receive a password reset link.
                </Text>
            )}

            <TextInput
                style={styles.input}
                placeholder="Email address"
                editable={!isSubmitting}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
            />

            {!resetMode && (
                <>
                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        value={password}
                        onChangeText={setPassword}
                        autoCapitalize="none"
                        autoCorrect={false}
                        secureTextEntry={!showPassword}
                    />
                    <View style={styles.visibilityRow}>
                        <Text style={styles.visibilityLabel}>Show password</Text>
                        <Switch
                            accessibilityLabel="Show password"
                            value={showPassword}
                            onValueChange={setShowPassword}
                            disabled={isSubmitting}
                            trackColor={{ false: '#B9C9C1', true: '#397D63' }}
                            thumbColor="#FFFFFF"
                        />
                    </View>
                    <Pressable
                        accessibilityRole="button"
                        style={styles.forgot}
                        disabled={isSubmitting}
                        onPress={() => {
                            setPassword('');
                            setShowPassword(false);
                            setResetMode(true);
                        }}
                    >
                        <Text style={styles.forgotText}>Forgot Password?</Text>
                    </Pressable>
                </>
            )}

            <Pressable
                style={styles.button}
                onPress={resetMode ? handleReset : handleLogin}
                disabled={isSubmitting}
                accessibilityRole="button"
            >
                {isSubmitting ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>
                        {resetMode ? 'Send Reset Link' : 'Login'}
                    </Text>
                )}
            </Pressable>

            <Pressable
                accessibilityRole="button"
                disabled={isSubmitting}
                onPress={() => resetMode ? setResetMode(false) : navigation.navigate('Register')}
            >
                <Text style={styles.link}>
                    {resetMode ? 'Back to Login' : "Don't have an account? Register"}
                </Text>
            </Pressable>
        </ScrollView>
        </KeyboardAvoidingView>
    );
}
const styles = StyleSheet.create({
    visibilityRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        minHeight: 48,
        marginTop: -8,
        marginBottom: 8,
    },
    visibilityLabel: { flexShrink: 1, fontSize: 15, color: '#24352D' },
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
    instructions: { fontSize: 15, lineHeight: 21, color: '#465F51', marginBottom: 16 },
    forgot: { alignSelf: 'flex-end', minHeight: 44, justifyContent: 'center', marginTop: -10 },
    forgotText: { color: '#397D63', fontWeight: '600', fontSize: 15 },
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