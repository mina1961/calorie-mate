import { useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    ActivityIndicator,
    Pressable,
    Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

import { useAuth } from '../context/AuthContext';
import { foodApi } from '../api/food.api';
import { getTodayDate } from '../utils/dateUtils';

export default function FoodDetailsScreen({ navigation, route }) {
    const { entryId } = route.params;

    const { user } = useAuth();
    const userId = user?.uid;

    const [food, setFood] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    useFocusEffect(
        useCallback(() => {
            let active = true;

            async function loadFood() {
                try {
                    setLoading(true);
                    setError(null);

                    if (!userId || !entryId) {
                        throw new Error('Missing food information.');
                    }

                    const data = await foodApi.getFoodEntry(
                        userId,
                        entryId
                    );

                    if (active) {
                        setFood(data);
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

            loadFood();

            return () => {
                active = false;
            };
        }, [userId, entryId])
    );
    function handleDelete() {
        if (!food || food.date !== getTodayDate()) {
            Alert.alert(
                'Archived entry',
                'Past entries cannot be deleted.'
            );
            return;
        }
        Alert.alert(
            'Delete food',
            'Are you sure you want to delete this food entry?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        if (!food || food.date !== getTodayDate()) {
                            Alert.alert(
                                'Archived entry',
                                'Past entries cannot be deleted.'
                            );
                            return;
                        }
                        try {
                            setIsDeleting(true);

                            await foodApi.deleteFoodEntry(
                                userId,
                                entryId
                            );

                            navigation.goBack();
                        } catch (error) {
                            Alert.alert('Error', error.message);
                        } finally {
                            setIsDeleting(false);
                        }
                    },
                },
            ]
        );
    }

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator
                    size="large"
                    color="#397D63"
                />
            </View>
        );
    }

    if (error || !food) {
        return (
            <View style={styles.center}>
                <Text style={styles.error}>
                    {error || 'Food entry not found.'}
                </Text>
            </View>
        );
    }
    const isReadOnly = food.date !== getTodayDate();

    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.container}
        >
            <View style={styles.card}>
                <View style={styles.iconContainer}>
                    <Ionicons
                        name="restaurant-outline"
                        size={36}
                        color="#397D63"
                    />
                </View>

                <Text style={styles.title}>
                    {food.name}
                </Text>

                <Text style={styles.mealType}>
                    {food.mealType}
                </Text>

                <Text style={styles.calories}>
                    {food.calories.toFixed(1)} kcal
                </Text>

                <View style={styles.divider} />

                <View style={styles.detailRow}>
                    <Text style={styles.label}>Quantity</Text>
                    <Text style={styles.value}>
                        {food.quantity} g
                    </Text>
                </View>

                <View style={styles.detailRow}>
                    <Text style={styles.label}>
                        Calories per 100 g
                    </Text>
                    <Text style={styles.value}>
                        {food.caloriesPer100g} kcal
                    </Text>
                </View>

                <View style={styles.detailRow}>
                    <Text style={styles.label}>Date</Text>
                    <Text style={styles.value}>
                        {food.date}
                    </Text>
                </View>
            </View>
            {!isReadOnly && (
                <>
                    <Pressable
                        style={styles.editButton}
                        disabled={isDeleting}
                        onPress={() =>
                            navigation.navigate('EditFood', {
                                entryId: entryId,
                            })
                        }
                    >
                        <Ionicons
                            name="create-outline"
                            size={22}
                            color="#FFFFFF"
                        />

                        <Text style={styles.editButtonText}>
                            Edit food
                        </Text>
                    </Pressable>
                    <Pressable
                        style={[
                            styles.deleteButton,
                            isDeleting && { opacity: 0.6 },
                        ]}
                        onPress={handleDelete}
                        disabled={isDeleting}
                    >
                        <Ionicons
                            name="trash-outline"
                            size={22}
                            color="#C65C5C"
                        />

                        <Text style={styles.deleteButtonText}>
                            {isDeleting ? 'Deleting...' : 'Delete food'}
                        </Text>
                    </Pressable>
                </>
            )}
            {isReadOnly && (
                <Text style={styles.archiveText}>
                    This entry is archived and cannot be modified.
                </Text>
            )}
        </ScrollView >
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#F5F8F5',
    },
    container: {
        padding: 24,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5F8F5',
        padding: 24,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 24,
        alignItems: 'center',
        elevation: 3,
    },
    editButton: {
        backgroundColor: '#397D63',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 12,
        padding: 16,
        marginTop: 12,
        gap: 8,
    },
    editButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    deleteButton: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#C65C5C',
        borderRadius: 12,
        padding: 16,
        marginTop: 24,
        gap: 8,
    },
    deleteButtonText: {
        color: '#C65C5C',
        fontSize: 16,
        fontWeight: '600',
    },
    iconContainer: {
        width: 76,
        height: 76,
        borderRadius: 38,
        backgroundColor: '#E4EFE9',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#397D63',
        textAlign: 'center',
    },
    mealType: {
        fontSize: 16,
        color: '#65786D',
        textTransform: 'capitalize',
        marginTop: 6,
    },
    calories: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#397D63',
        marginTop: 20,
    },
    divider: {
        height: 1,
        backgroundColor: '#E4EFE9',
        width: '100%',
        marginVertical: 24,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: 20,
        gap: 8,
    },
    label: {
        fontSize: 14,
        color: '#65786D',
        flex: 1,
    },
    value: {
        fontSize: 14,
        fontWeight: '600',
        color: '#33443B',
    },
    error: {
        color: '#C65C5C',
        textAlign: 'center',
    },
    archiveText: {
        fontSize: 14,
        color: '#65786D',
        textAlign: 'center',
        marginTop: 24,
        fontStyle: 'italic',
    },
});