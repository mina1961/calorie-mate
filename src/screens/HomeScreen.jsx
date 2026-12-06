import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { useProfile } from '../context/ProfileContext';
import { calculateCalorieGoal } from '../utils/calorieCalculator';
import CalorieCard from '../components/CalorieCard';
import { useFoodEntries } from '../hooks/useFoodEntries';

export default function HomeScreen() {
    const { profile } = useProfile();

    const calorieGoal = calculateCalorieGoal(profile);
    const { consumedCalories, loading, error } = useFoodEntries();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Hello, {profile?.displayName}!
            </Text>

            <Text style={styles.subtitle}>
                Let's make today a healthy day.
            </Text>

            <CalorieCard
                calorieGoal={calorieGoal}
                consumedCalories={consumedCalories}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F8F5',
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
});