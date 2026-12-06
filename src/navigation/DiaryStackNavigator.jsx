import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DiaryScreen from '../screens/DiaryScreen';
import AddFoodScreen from '../screens/AddFoodScreen';

const Stack = createNativeStackNavigator();

export default function DiaryStackNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name="DiaryHome"
                component={DiaryScreen}
                options={{ headerShown: false }}
            />

            <Stack.Screen
                name="AddFood"
                component={AddFoodScreen}
                options={{ title: 'Add food' }}
            />
        </Stack.Navigator>
    );
}