import { View, ActivityIndicator } from 'react-native';

import { useAuth } from '../context/AuthContext';

import AuthNavigator from './AuthNavigator';
import TabsNavigator from './TabsNavigator';

export default function RootNavigator() {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <View style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
            }}>
                <ActivityIndicator
                    size="large"
                    color="#397D63"
                />
            </View>
        );
    }

    return isAuthenticated
        ? <TabsNavigator />
        : <AuthNavigator />;
}