import {
    StyleSheet,
    Switch,
    View,
    Text,
    Pressable,
    Alert,
    ScrollView,
    TextInput,
    ActivityIndicator,
    KeyboardAvoidingView,
} from 'react-native';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function RegisterScreen({ navigation }) {
    const { register } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [showPassword, setShowPassword] = useState(false);

    useEffect(() => {
        return navigation.addListener('blur', () => setShowPassword(false));
    }, [navigation]);

    async function handleRegister() {
        if (!email.trim() || !password || !confirmPassword) {
            Alert.alert('Error', 'Please fill in all fields.');
            return;
        }

        if (password.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters.');
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match.');
            return;
        }

        try {
            setIsSubmitting(true);
            await register(email.trim(), password);
        } catch (error) {
            console.log('Registration error:', error.code);

            Alert.alert(
                'Registration failed',
                error.message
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
                keyboardShouldPersistTaps="handled">
                <Text style={styles.logo}>CalorieMate</Text>

                <Text style={styles.subtitle}>
                    Your smart nutrition companion
                </Text>

                <Text style={styles.title}>Create an account</Text>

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
                    autoCapitalize="none"
                    autoCorrect={false}
                    secureTextEntry={!showPassword}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                    secureTextEntry={!showPassword}
                />
                <View style={styles.visibilityRow}>
                    <Text style={styles.visibilityLabel}>Show both passwords</Text>
                    <Switch
                        accessibilityLabel="Show both passwords"
                        value={showPassword}
                        onValueChange={setShowPassword}
                        disabled={isSubmitting}
                        trackColor={{ false: '#B9C9C1', true: '#397D63' }}
                        thumbColor="#FFFFFF"
                    />
                </View>

                <Pressable
                    style={styles.button}
                    onPress={handleRegister}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.buttonText}>Register</Text>
                    )}
                </Pressable>

                <Pressable
                    onPress={() => navigation.navigate('Login')}
                >
                    <Text style={styles.link}>
                        Already have an account? Login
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
        fontSize: 28,
        fontWeight: 'bold',
        color: '#397D63',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 13,
        color: '#65786D',
        textAlign: 'center',
        marginBottom: 24,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#24352D',
        marginBottom: 20,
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