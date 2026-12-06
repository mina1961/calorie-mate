import { View, Text, StyleSheet } from 'react-native';
import CircularProgress from './CircularProgress';

export default function CalorieCard({ calorieGoal, consumedCalories }) {
    const remainingCalories =
        calorieGoal === null
            ? null
            : calorieGoal - consumedCalories;

    if (calorieGoal === null) {
        return (
            <View style={styles.card}>
                <Text>Individual goal required</Text>
            </View>
        );
    }
    const progress =
        calorieGoal > 0
            ? consumedCalories / calorieGoal
            : 0;

    return (
        <View style={styles.card}>
            <Text style={styles.title}>
                Daily calorie goal
            </Text>

            <CircularProgress progress={progress}>
                <Text style={styles.calories}>
                    {remainingCalories}
                </Text>

                <Text style={styles.subtitle}>
                    kcal remaining
                </Text>
            </CircularProgress>

            <View style={styles.summary}>
                <View style={styles.summaryItem}>
                    <Text style={styles.summaryLabel}>Goal</Text>
                    <Text style={styles.value}>
                        {calorieGoal}
                    </Text>
                </View>

                <View style={styles.summaryItem}>
                    <Text style={styles.summaryLabel}>Consumed</Text>
                    <Text style={styles.value}>
                        {consumedCalories}
                    </Text>
                </View>

                <View style={styles.summaryItem}>
                    <Text style={styles.summaryLabel}>Remaining</Text>
                    <Text style={styles.value}>
                        {remainingCalories}
                    </Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 16,
        width: '100%',
        elevation: 3,
        alignItems: 'center',
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#397D63',
    },
    calories: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#397D63',
    },
    subtitle: {
        fontSize: 14,
        color: '#65786D',
    },
    summary: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginTop: 30,
    },
    summaryItem: {
        alignItems: 'center',
        flex: 1,
    },
    value: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#397D63',
        marginTop: 6,
    },
    summaryLabel: {
        fontSize: 12,
        color: '#65786D',
        textAlign: 'center',
    },
});