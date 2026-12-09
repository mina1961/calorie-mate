import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MealsScreen from '../screens/MealsScreen';
import CatalogFoodDetailsScreen from '../screens/CatalogFoodDetailsScreen';

const Stack = createNativeStackNavigator();

export default function MealsStackNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name="MealsList"
                component={MealsScreen}
                options={{ headerShown: false }}
            />

            <Stack.Screen
                name="CatalogFoodDetails"
                component={CatalogFoodDetailsScreen}
                options={{ title: 'Food Details' }}
            />
        </Stack.Navigator>
    );
}