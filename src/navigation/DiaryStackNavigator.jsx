import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DiaryScreen from '../screens/DiaryScreen';
import AddFoodScreen from '../screens/AddFoodScreen';
import FoodDetailsScreen from '../screens/FoodDetailsScreen';
import EditFoodScreen from '../screens/EditFoodScreen';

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

            <Stack.Screen
                name="FoodDetails"
                component={FoodDetailsScreen}
                options={{ title: 'Food details' }}
            />
            <Stack.Screen
                name="EditFood"
                component={EditFoodScreen}
                options={{ title: 'Edit food' }}
            />
        </Stack.Navigator>
    );
}