import { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    ScrollView,
    Pressable,
    KeyboardAvoidingView,
    Platform,
    ActivityIndicator,
    Alert,
} from 'react-native';

import { useAuth } from '../context/AuthContext';
import { foodApi } from '../api/food.api';
import { getTodayDate } from '../utils/dateUtils';

export default function EditFoodScreen({ navigation, route }) {
    const { entryId } = route.params;

    const { user } = useAuth();
    const userId = user?.uid;

    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [caloriesPer100g, setCaloriesPer100g] = useState('');
    const [mealType, setMealType] = useState('');

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [entryDate, setEntryDate] = useState(null);

    useEffect(() => {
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

                if (!data) {
                    throw new Error('Food entry not found.');
                }

                if (active) {
                    setName(data.name);
                    setQuantity(String(data.quantity));
                    setCaloriesPer100g(
                        String(data.caloriesPer100g)
                    );
                    setMealType(data.mealType);
                    setEntryDate(data.date);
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
    }, [userId, entryId]);

    const quantityValue = Number(quantity.replace(',', '.'));
    const caloriesValue = Number(caloriesPer100g.replace(',', '.'));

    const totalCalories =
        quantityValue * caloriesValue / 100;

    async function handleSave() {
        if (entryDate !== getTodayDate()) {
            Alert.alert(
                'Archived entry',
                'Past entries cannot be modified.'
            );
            return;
        }
        if (!name.trim()) {
            Alert.alert('Error', 'Please enter a food name.');
            return;
        }

        if (
            !quantity.trim() ||
            !Number.isFinite(quantityValue) ||
            quantityValue <= 0
        ) {
            Alert.alert('Error', 'Please enter a valid quantity.');
            return;
        }

        if (
            !caloriesPer100g.trim() ||
            !Number.isFinite(caloriesValue) ||
            caloriesValue < 0 ||
            caloriesValue > 900
        ) {
            Alert.alert('Error', 'Please enter valid calories.');
            return;
        }

        if (!userId || !entryId) {
            Alert.alert('Error', 'Missing food information.');
            return;
        }

        const foodData = {
            name: name.trim(),
            quantity: quantityValue,
            caloriesPer100g: caloriesValue,
            calories: Math.round(totalCalories * 100) / 100,
        };

        try {
            setIsSubmitting(true);

            await foodApi.updateFoodEntry(
                userId,
                entryId,
                foodData
            );

            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', error.message);
        } finally {
            setIsSubmitting(false);
        }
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

    if (error) {
        return (
            <View style={styles.center}>
                <Text style={styles.error}>{error}</Text>
            </View>
        );
    }
    if (entryDate !== getTodayDate()) {
        return (
            <View style={styles.center}>
                <Text style={styles.error}>
                    This entry is archived and cannot be modified.
                </Text>
            </View>
        );
    }
    return (
        <KeyboardAvoidingView
            style={styles.screen}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <Text style={styles.title}>Edit food</Text>

                <Text style={styles.mealType}>
                    {mealType}
                </Text>

                <Text style={styles.label}>Food name</Text>

                <TextInput
                    style={styles.input}
                    value={name}
                    onChangeText={setName}
                    editable={!isSubmitting}
                />

                <Text style={styles.label}>Quantity (g)</Text>

                <TextInput
                    style={styles.input}
                    keyboardType="decimal-pad"
                    value={quantity}
                    onChangeText={setQuantity}
                    editable={!isSubmitting}
                />

                <Text style={styles.label}>
                    Calories per 100 g
                </Text>

                <TextInput
                    style={styles.input}
                    keyboardType="decimal-pad"
                    value={caloriesPer100g}
                    onChangeText={setCaloriesPer100g}
                    editable={!isSubmitting}
                />

                <View style={styles.calorieBox}>
                    <Text style={styles.label}>
                        Total calories
                    </Text>

                    <Text style={styles.calorieValue}>
                        {Number.isFinite(totalCalories)
                            ? totalCalories.toFixed(1)
                            : '0.0'} kcal
                    </Text>
                </View>

                <Pressable
                    style={[
                        styles.button,
                        isSubmitting && { opacity: 0.6 },
                    ]}
                    onPress={handleSave}
                    disabled={isSubmitting}
                >
                    <Text style={styles.buttonText}>
                        {isSubmitting
                            ? 'Saving...'
                            : 'Save changes'}
                    </Text>
                </Pressable>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#F5F8F5',
    },
    container: {
        padding: 24,
        paddingTop: 40,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F5F8F5',
        padding: 24,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#397D63',
        marginBottom: 12,
    },
    mealType: {
        fontSize: 18,
        fontWeight: '600',
        color: '#397D63',
        textTransform: 'capitalize',
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#65786D',
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#DCE7E0',
        borderRadius: 12,
        padding: 14,
        fontSize: 16,
        marginBottom: 20,
    },
    calorieBox: {
        backgroundColor: '#E4EFE9',
        borderRadius: 16,
        padding: 20,
        alignItems: 'center',
        marginBottom: 24,
    },
    calorieValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#397D63',
    },
    button: {
        backgroundColor: '#397D63',
        borderRadius: 12,
        padding: 16,
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    error: {
        color: '#C65C5C',
        textAlign: 'center',
    },
});