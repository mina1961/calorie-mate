import {
    View,
    Text,
    ActivityIndicator,
    StyleSheet,
} from 'react-native';

import { useAuth } from '../context/AuthContext';
import { useProfile } from '../context/ProfileContext';

import AuthNavigator from './AuthNavigator';
import TabsNavigator from './TabsNavigator';
import OnboardingNavigator from './OnboardingNavigator';

export default function RootNavigator() {
    const { isAuthenticated, loading } = useAuth();

    const {
        profileLoading,
        profileError,
        isOnboardingCompleted,
    } = useProfile();

    if (loading || (isAuthenticated && profileLoading)) {
        return (
            <View style={styles.container}>
                <ActivityIndicator
                    size="large"
                    color="#397D63"
                />
            </View>
        );
    }

    if (!isAuthenticated) {
        return <AuthNavigator />;
    }

    if (profileError) {
        return (
            <View style={styles.container}>
                <Text style={styles.error}>
                    Unable to load your profile.
                    Please restart the app.
                </Text>
            </View>
        );
    }

    if (!isOnboardingCompleted) {
        return <OnboardingNavigator />;
    }

    return <TabsNavigator />;
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5F8F5',
        padding: 24,
    },
    error: {
        fontSize: 16,
        color: '#24352D',
        textAlign: 'center',
    },
});
