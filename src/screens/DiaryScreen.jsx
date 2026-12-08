import { View, Text, StyleSheet, ScrollView, Pressable, ActivityIndicator, RefreshControl, } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useFoodEntries } from '../hooks/useFoodEntries';
import { useState } from 'react';
import { getTodayDate, changeDate } from '../utils/dateUtils';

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
    const [selectedDate, setSelectedDate] = useState(getTodayDate);

    const { foodEntries, loading, error, refreshing,
        refresh, } =
        useFoodEntries(selectedDate);

    const isReadOnly = selectedDate !== getTodayDate();

    function handlePreviousDay() {
        setSelectedDate((currentDate) =>
            changeDate(currentDate, -1)
        );
    }

    function handleNextDay() {
        setSelectedDate((currentDate) =>
            currentDate < getTodayDate()
                ? changeDate(currentDate, 1)
                : currentDate
        );
    }
    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.container}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={refresh}
                    colors={['#397D63']}
                    tintColor="#397D63"
                />
            }
        >
            <Text style={styles.title}>Food Diary</Text>

            <Text style={styles.subtitle}>
                Track your daily nutrition
            </Text>

            <View style={styles.dateNavigator}>
                <Pressable onPress={handlePreviousDay}>
                    <Ionicons
                        name="chevron-back"
                        size={24}
                        color="#397D63"
                    />
                </Pressable>

                <View style={styles.dateContent}>
                    <Ionicons
                        name="calendar-outline"
                        size={20}
                        color="#397D63"
                    />

                    <Text style={styles.dateText}>
                        {selectedDate === getTodayDate()
                            ? 'Today'
                            : selectedDate}
                    </Text>
                </View>

                <Pressable
                    onPress={handleNextDay}
                    disabled={selectedDate === getTodayDate()}
                >
                    <Ionicons
                        name="chevron-forward"
                        size={24}
                        color={
                            selectedDate === getTodayDate()
                                ? '#CCCCCC'
                                : '#397D63'
                        }
                    />
                </Pressable>
            </View>

            {isReadOnly && (
                <View style={styles.archiveNotice}>
                    <Ionicons
                        name="lock-closed-outline"
                        size={24}
                        color="#397D63"
                    />

                    <View style={styles.archiveContent}>
                        <Text style={styles.archiveTitle}>
                            Archived day
                        </Text>

                        <Text style={styles.archiveText}>
                            Past entries are read-only.
                        </Text>
                    </View>
                </View>
            )}

            {loading ? (
                <View style={styles.statusContainer}>
                    <ActivityIndicator
                        size="large"
                        color="#397D63"
                    />

                    <Text style={styles.statusText}>
                        Loading food entries...
                    </Text>
                </View>
            ) : error ? (
                <View style={styles.statusContainer}>
                    <Ionicons
                        name="alert-circle-outline"
                        size={32}
                        color="#C65C5C"
                    />

                    <Text style={styles.errorText}>
                        Unable to load food entries.
                    </Text>

                    <Text style={styles.statusText}>
                        Please try again.
                    </Text>
                </View>
            ) : mealTypes.map((meal) => {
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
                                disabled={isReadOnly}
                                onPress={() =>
                                    navigation.navigate('AddFood', {
                                        mealType: meal.id,
                                    })
                                }
                            >
                                <Ionicons
                                    name="add-circle-outline"
                                    size={28}
                                    color={isReadOnly ? '#C5CDCA' : '#397D63'}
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
    archiveNotice: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E4EFE9',
        borderRadius: 12,
        padding: 16,
        marginBottom: 24,
        gap: 12,
    },
    archiveContent: {
        flex: 1,
    },
    archiveTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#397D63',
    },
    archiveText: {
        fontSize: 12,
        color: '#65786D',
        marginTop: 4,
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
    dateNavigator: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
        elevation: 2,
    },
    dateContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    dateText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#397D63',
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
    statusContainer: {
        minHeight: 180,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        gap: 12,
    },
    statusText: {
        fontSize: 14,
        color: '#65786D',
        textAlign: 'center',
    },
    errorText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#C65C5C',
        textAlign: 'center',
    },
});