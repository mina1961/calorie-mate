import React from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useProfile } from '../context/ProfileContext';
import { calculateCalorieGoal } from '../utils/calorieCalculator';
import CalorieCard from '../components/CalorieCard';
import { useFoodEntries } from '../hooks/useFoodEntries';

export default function HomeScreen() {
    const { profile } = useProfile();

    const calorieGoal = calculateCalorieGoal(profile);
    const { consumedCalories, loading, error, refreshing, refresh } = useFoodEntries();

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>
                Hello, {profile?.displayName}!
            </Text>

            <Text style={styles.subtitle}>
                {"Let's make today a healthy day."}
            </Text>

            {loading || refreshing ? (
                <View style={styles.panel}>
                    <ActivityIndicator size="large" color="#397D63" />
                    <Text accessibilityLiveRegion="polite" style={styles.message}>
                        {"Loading today's meals…"}
                    </Text>
                </View>
            ) : error ? (
                <View style={styles.panel}>
                    <Text accessibilityRole="alert" style={styles.message}>
                        {"We couldn't load today's meals."}
                    </Text>
                    <Pressable
                        accessibilityRole="button"
                        onPress={refresh}
                        style={styles.retry}
                    >
                        <Text style={styles.retryText}>Try again</Text>
                    </Pressable>
                </View>
            ) : (
                <CalorieCard
                    calorieGoal={calorieGoal}
                    consumedCalories={consumedCalories}
                />
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#F5F8F5',
        padding: 24,
        paddingTop: 60,
    },
    panel: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 24,
        alignItems: 'center',
    },
    message: {
        marginTop: 12,
        fontSize: 16,
        textAlign: 'center',
        color: '#24352D',
    },
    retry: {
        backgroundColor: '#397D63',
        borderRadius: 12,
        marginTop: 16,
        paddingVertical: 14,
        paddingHorizontal: 24,
    },
    retryText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#FFFFFF',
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