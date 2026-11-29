import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import AboutYouScreen from '../screens/onboarding/AboutYouScreen';
import GoalScreen from '../screens/onboarding/GoalScreen';
import ActivityScreen from '../screens/onboarding/ActivityScreen';

const Stack = createNativeStackNavigator();

export default function OnboardingNavigator() {
    return (
        <SafeAreaView
            style={{
                flex: 1,
                backgroundColor: '#F5F8F5',
            }}
            edges={['top', 'bottom', 'left', 'right']}
        >
            <Stack.Navigator
                initialRouteName="AboutYou"
                screenOptions={{
                    headerShown: false,
                }}
            >
                <Stack.Screen
                    name="AboutYou"
                    component={AboutYouScreen}
                />

                <Stack.Screen
                    name="Goal"
                    component={GoalScreen}
                />

                <Stack.Screen
                    name="Activity"
                    component={ActivityScreen}
                />
            </Stack.Navigator>
        </SafeAreaView>
    );
}