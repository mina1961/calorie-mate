import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useProfile } from '../context/ProfileContext';
import { calculateCalorieGoal } from '../utils/calorieCalculator';

export default function HomeScreen() {
    const { profile } = useProfile();
    const calorieGoal = calculateCalorieGoal(profile);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Hello, {profile?.displayName}!
            </Text>

            <Text>Estimated daily calorie goal</Text>

            <Text>
                {calorieGoal !== null
                    ? `${calorieGoal} kcal`
                    : 'Individual goal required'}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#397d63',
    },
});