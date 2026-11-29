import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';

import { AuthProvider } from './context/AuthContext';
import { ProfileProvider } from './context/ProfileContext';
import RootNavigator from './navigation/RootNavigator';

export default function App() {
    return (
        <AuthProvider>
            <ProfileProvider>
                <NavigationContainer>
                    <RootNavigator />
                    <StatusBar style="auto" />
                </NavigationContainer>
            </ProfileProvider>
        </AuthProvider>
    );
}
