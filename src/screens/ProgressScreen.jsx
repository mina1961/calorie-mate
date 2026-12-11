
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';

import { useWeeklyProgress } from '../hooks/useWeeklyProgress';
import { useProfile } from '../context/ProfileContext';
import { calculateCalorieGoal } from '../utils/calorieCalculator';

export default function ProgressScreen() {
    const { weeklyData, loading, error } = useWeeklyProgress();

    const { profile } = useProfile();

    const calorieGoal = calculateCalorieGoal(profile);

    const trackedDays = weeklyData.filter(
        day => day.entriesCount > 0
    );

    const totalCalories = trackedDays.reduce(
        (sum, day) => sum + day.calories,
        0
    );

    const averageCalories = trackedDays.length > 0
        ? Math.round(totalCalories / trackedDays.length)
        : 0;


    const maxCalories = Math.max(
        ...weeklyData.map(day => day.calories),
        1
    );

    if (loading) {
        return <ActivityIndicator size="large" color="#397D63" />;
    }

    if (error) {
        return <Text>{error}</Text>;
    }

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
        >
            <Text style={styles.title}>My Progress</Text>

            <Text style={styles.subtitle}>
                Your weekly nutrition overview
            </Text>

            <View style={styles.goalCard}>
                <Text style={styles.statLabel}>
                    Daily calorie goal
                </Text>

                <Text style={styles.statValue}>
                    {Math.round(calorieGoal)} kcal
                </Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>
                    Last 7 days
                </Text>

                {weeklyData.map(day => (
                    <View key={day.date} style={styles.row}>
                        <Text style={styles.date}>
                            {day.date.slice(5).split('-').reverse().join('.')}
                        </Text>

                        <View style={styles.barBackground}>
                            <View
                                style={[
                                    styles.bar,
                                    {
                                        width: `${day.calories / maxCalories * 100}%`,
                                    },
                                ]}
                            />
                        </View>

                        <Text style={styles.calories}>
                            {Math.round(day.calories)} kcal
                        </Text>
                    </View>
                ))}
            </View>
            <View style={styles.summaryRow}>
                <View style={styles.summaryCard}>
                    <Text style={styles.statLabel}>
                        Daily average
                    </Text>

                    <Text style={styles.statValue}>
                        {averageCalories}
                    </Text>

                    <Text style={styles.statUnit}>kcal</Text>
                </View>

                <View style={styles.summaryCard}>
                    <Text style={styles.statLabel}>
                        Days tracked
                    </Text>

                    <Text style={styles.statValue}>
                        {trackedDays.length} / 7
                    </Text>

                    <Text style={styles.statUnit}>days</Text>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F8F5',
    },
    content: {
        padding: 24,
        paddingBottom: 40,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#397D63',
        textAlign: 'center',
    },
    subtitle: {
        color: '#777',
        textAlign: 'center',
        marginTop: 8,
        marginBottom: 24,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        elevation: 3,
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#397D63',
        marginBottom: 20,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    date: {
        width: 48,
        fontSize: 13,
        color: '#555',
    },
    barBackground: {
        flex: 1,
        height: 14,
        backgroundColor: '#E7EFE9',
        borderRadius: 8,
        overflow: 'hidden',
    },
    bar: {
        height: '100%',
        backgroundColor: '#397D63',
        borderRadius: 8,
    },
    calories: {
        width: 75,
        textAlign: 'right',
        fontSize: 12,
        color: '#333',
    },

    goalCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        alignItems: 'center',
        marginBottom: 20,
        elevation: 3,
    },
    summaryRow: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 20,
    },
    summaryCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        elevation: 3,
    },
    statLabel: {
        fontSize: 14,
        color: '#777',
        marginBottom: 8,
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#397D63',
    },
    statUnit: {
        fontSize: 12,
        color: '#777',
        marginTop: 4,
    },

});
