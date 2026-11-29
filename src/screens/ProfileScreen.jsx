import {
    StyleSheet,
    View,
    Text,
    Pressable,
    Alert,
} from 'react-native';

import { useAuth } from '../context/AuthContext';

export default function ProfileScreen() {
    const { user, logout } = useAuth();

    async function handleLogout() {
        try {
            await logout();
        } catch (error) {
            Alert.alert('Error', 'Unable to log out.');
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>My Profile</Text>

            <Text style={styles.email}>
                {user?.email}
            </Text>

            <Pressable
                style={styles.button}
                onPress={handleLogout}
            >
                <Text style={styles.buttonText}>
                    Logout
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#F5F8F5',
        padding: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#397D63',
        marginBottom: 16,
    },
    email: {
        fontSize: 16,
        color: '#24352D',
        marginBottom: 32,
    },
    button: {
        backgroundColor: '#397D63',
        padding: 16,
        borderRadius: 12,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});