import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';

import { useAuth } from '../context/AuthContext';
import { foodApi } from '../api/food.api';
import { getTodayDate } from '../utils/dateUtils';

const mealTypes = [
    {
        id: 'breakfast',
        title: 'Breakfast',
        icon: 'cafe-outline',
    },
    {
        id: 'lunch',
        title: 'Lunch',
        icon: 'sunny-outline',
    },
    {
        id: 'dinner',
        title: 'Dinner',
        icon: 'moon-outline',
    },
    {
        id: 'snacks',
        title: 'Snacks',
        icon: 'nutrition-outline',
    },
];

export default function DiaryScreen({ navigation }) {
    const { user } = useAuth();
    const userId = user?.uid;

    const [foodEntries, setFoodEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useFocusEffect(
        useCallback(() => {
            let active = true;

            async function loadFoodEntries() {
                if (!userId) {
                    setFoodEntries([]);
                    setLoading(false);
                    return;
                }

                try {
                    setLoading(true);
                    setError(null);

                    const data = await foodApi.getFoodEntries(
                        userId,
                        getTodayDate()
                    );

                    if (active) {
                        setFoodEntries(data);
                    }
                } catch (error) {
                    if (active) {
                        setError(error.message);
                    }
                } finally {
                    if (active) {
                        setLoading(false);
                    }
                }
            }

            loadFoodEntries();

            return () => {
                active = false;
            };
        }, [userId])
    );
    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.container}
        >
            <Text style={styles.title}>Food Diary</Text>

            <Text style={styles.subtitle}>
                Track your daily nutrition
            </Text>

            {mealTypes.map((meal) => {
                const mealEntries = foodEntries.filter(
                    (entry) => entry.mealType === meal.id
                );

                const mealCalories = mealEntries.reduce(
                    (sum, entry) => sum + entry.calories,
                    0
                );

                return (
                    <View key={meal.id} style={styles.card}>
                        <View style={styles.mealHeader}>
                            <View style={styles.iconContainer}>
                                <Ionicons
                                    name={meal.icon}
                                    size={26}
                                    color="#397D63"
                                />
                            </View>

                            <View style={styles.mealContent}>
                                <Text style={styles.mealTitle}>
                                    {meal.title}
                                </Text>

                                <Text style={styles.mealCalories}>
                                    {mealCalories.toFixed(1)} kcal
                                </Text>
                            </View>

                            <Pressable
                                onPress={() =>
                                    navigation.navigate('AddFood', {
                                        mealType: meal.id,
                                    })
                                }
                            >
                                <Ionicons
                                    name="add-circle-outline"
                                    size={28}
                                    color="#397D63"
                                />
                            </Pressable>
                        </View>

                        {mealEntries.map((entry) => (
                            <Pressable
                                key={entry.id}
                                style={styles.foodRow}
                                onPress={() =>
                                    navigation.navigate('FoodDetails', {
                                        entryId: entry.id,
                                    })
                                }
                            >
                                <View style={styles.foodInfo}>
                                    <Text style={styles.foodName}>
                                        {entry.name}
                                    </Text>

                                    <Text style={styles.foodQuantity}>
                                        {entry.quantity} g
                                    </Text>
                                </View>

                                <Text style={styles.foodCalories}>
                                    {entry.calories.toFixed(1)} kcal
                                </Text>

                                <Ionicons
                                    name="chevron-forward"
                                    size={18}
                                    color="#65786D"
                                />
                            </Pressable>
                        ))}
                    </View>
                );
            })}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#F5F8F5',
    },
    container: {
        padding: 24,
        paddingTop: 60,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#397D63',
    },
    subtitle: {
        fontSize: 14,
        color: '#65786D',
        marginTop: 6,
        marginBottom: 24,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        elevation: 2,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 12,
        backgroundColor: '#E4EFE9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    mealContent: {
        flex: 1,
        marginLeft: 12,
    },
    mealTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#397D63',
    },
    mealCalories: {
        fontSize: 14,
        color: '#65786D',
        marginTop: 4,
    },
    mealHeader: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    foodRow: {
        flexDirection: 'row',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#E4EFE9',
        paddingTop: 12,
        marginTop: 12,
        gap: 8,
    },
    foodInfo: {
        flex: 1,
    },
    foodName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#33443B',
    },
    foodQuantity: {
        fontSize: 12,
        color: '#65786D',
        marginTop: 4,
    },
    foodCalories: {
        fontSize: 14,
        fontWeight: '600',
        color: '#397D63',
    },
});