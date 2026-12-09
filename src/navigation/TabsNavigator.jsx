import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeNavigator from './HomeNavigator';
import DiaryStackNavigator from './DiaryStackNavigator';
import MealsStackNavigator from './MealsStackNavigator';
import ProgressScreen from '../screens/ProgressScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function TabsNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarActiveTintColor: '#397d63',
                tabBarInactiveTintColor: '#888',

                tabBarIcon: ({ color, size }) => {
                    const icons = {
                        HomeTab: 'home-outline',
                        Diary: 'book-outline',
                        Meals: 'restaurant-outline',
                        Progress: 'stats-chart-outline',
                        Profile: 'person-outline',
                    };

                    return (
                        <Ionicons
                            name={icons[route.name]}
                            size={size}
                            color={color}
                        />
                    );
                },
            })}
        >
            <Tab.Screen
                name="HomeTab"
                component={HomeNavigator}
                options={{
                    title: 'Home',
                    headerShown: false,
                }}
            />
            <Tab.Screen
                name="Diary"
                component={DiaryStackNavigator}
                options={{ headerShown: false }}
            />
            <Tab.Screen
                name="Meals"
                component={MealsStackNavigator}
                options={{ headerShown: false }}
            />
            <Tab.Screen
                name="Progress"
                component={ProgressScreen}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
            />
        </Tab.Navigator>
    );
}