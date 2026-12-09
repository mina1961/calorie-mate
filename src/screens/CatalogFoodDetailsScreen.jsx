import { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    Pressable,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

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

export default function CatalogFoodDetailsScreen({ route, navigation }) {
    const { food } = route.params;
    const { user } = useAuth();
    const [quantity, setQuantity] = useState('100');
    const [selectedMeal, setSelectedMeal] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const quantityNumber = Number(quantity.replace(',', '.'));

    const isValidQuantity =
        Number.isFinite(quantityNumber) &&
        quantityNumber > 0;

    const multiplier = isValidQuantity
        ? quantityNumber / 100
        : 0;

    const calories = food.caloriesPer100g * multiplier;
    const protein = food.proteinPer100g * multiplier;
    const carbs = food.carbsPer100g * multiplier;
    const fat = food.fatPer100g * multiplier;
    const fiber = food.fiberPer100g * multiplier;

    async function handleSave() {
        if (isSubmitting) {
            return;
        }

        if (!isValidQuantity) {
            Alert.alert('Error', 'Please enter a valid quantity.');
            return;
        }

        if (!selectedMeal) {
            Alert.alert('Error', 'Please select a meal.');
            return;
        }

        if (!user?.uid) {
            Alert.alert('Error', 'Please log in again.');
            return;
        }

        const foodData = {
            name: food.name,
            quantity: quantityNumber,
            caloriesPer100g: food.caloriesPer100g,
            calories: Math.round(calories * 100) / 100,
            mealType: selectedMeal,
            date: getTodayDate(),
        };

        try {
            setIsSubmitting(true);

            await foodApi.createFoodEntry(user.uid, foodData);

            Alert.alert(
                'Success',
                'Food added to your diary!'
            );

            navigation.goBack();

        } catch (error) {
            Alert.alert('Error', error.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.container}
            showsVerticalScrollIndicator={false}
        >

            <Text style={styles.title}>
                {food.name}
            </Text>

            <Text style={styles.category}>
                {food.category}
            </Text>

            <View style={styles.quantityCard}>
                <Text style={styles.sectionTitle}>
                    Quantity (g)
                </Text>

                <TextInput
                    style={styles.quantityInput}
                    value={quantity}
                    onChangeText={setQuantity}
                    keyboardType="decimal-pad"
                    placeholder="Enter quantity"
                    placeholderTextColor="#65786D"
                />

                <View style={styles.quantityButtons}>
                    {[50, 100, 150, 200].map((grams) => (
                        <Pressable
                            key={grams}
                            onPress={() => setQuantity(String(grams))}
                            style={[
                                styles.quantityButton,
                                quantityNumber === grams &&
                                styles.activeQuantityButton,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.quantityButtonText,
                                    quantityNumber === grams &&
                                    styles.activeQuantityButtonText,
                                ]}
                            >
                                {grams} g
                            </Text>
                        </Pressable>
                    ))}
                </View>
            </View>

            <View style={styles.card}>
                <Text style={styles.calories}>
                    {calories.toFixed(1)}
                </Text>

                <Text style={styles.caloriesLabel}>
                    kcal / {quantityNumber > 0 && isValidQuantity
                        ? quantityNumber
                        : 0} g
                </Text>

                <View style={styles.divider} />

                <Text style={styles.sectionTitle}>
                    Nutritional values
                </Text>

                <View style={styles.nutrientRow}>
                    <Text style={styles.nutrientLabel}>
                        Protein
                    </Text>
                    <Text style={styles.nutrientValue}>
                        {protein.toFixed(1)} g
                    </Text>
                </View>

                <View style={styles.nutrientRow}>
                    <Text style={styles.nutrientLabel}>
                        Carbohydrates
                    </Text>
                    <Text style={styles.nutrientValue}>
                        {carbs.toFixed(1)} g
                    </Text>
                </View>

                <View style={styles.nutrientRow}>
                    <Text style={styles.nutrientLabel}>
                        Fat
                    </Text>
                    <Text style={styles.nutrientValue}>
                        {fat.toFixed(1)} g
                    </Text>
                </View>

                <View style={styles.nutrientRow}>
                    <Text style={styles.nutrientLabel}>
                        Fiber
                    </Text>
                    <Text style={styles.nutrientValue}>
                        {fiber.toFixed(1)} g
                    </Text>
                </View>
            </View>
            <View style={styles.mealCard}>
                <Text style={styles.sectionTitle}>
                    Add to meal
                </Text>

                {mealTypes.map((meal) => (
                    <Pressable
                        key={meal.id}
                        onPress={() => setSelectedMeal(meal.id)}
                        style={[
                            styles.mealButton,
                            selectedMeal === meal.id &&
                            styles.activeMealButton,
                        ]}
                    >
                        <Ionicons
                            name={meal.icon}
                            size={24}
                            color="#397D63"
                        />

                        <Text style={styles.mealButtonText}>
                            {meal.title}
                        </Text>

                        <Ionicons
                            name={
                                selectedMeal === meal.id
                                    ? 'checkmark-circle'
                                    : 'ellipse-outline'
                            }
                            size={24}
                            color="#397D63"
                        />
                    </Pressable>
                ))}
            </View>
            <Pressable
                onPress={handleSave}
                disabled={
                    isSubmitting ||
                    !isValidQuantity ||
                    !selectedMeal
                }
                style={[
                    styles.saveButton,
                    (isSubmitting ||
                        !isValidQuantity ||
                        !selectedMeal) &&
                    styles.disabledButton,
                ]}
            >
                {isSubmitting ? (
                    <ActivityIndicator color="#FFFFFF" />
                ) : (
                    <>
                        <Ionicons
                            name="add-circle-outline"
                            size={24}
                            color="#FFFFFF"
                        />

                        <Text style={styles.saveButtonText}>
                            Add to Diary
                        </Text>
                    </>
                )}
            </Pressable>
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
        paddingBottom: 40,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#397D63',
    },
    category: {
        fontSize: 16,
        color: '#65786D',
        textTransform: 'capitalize',
        marginTop: 6,
        marginBottom: 24,
    },
    quantityCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        elevation: 2,
    },
    quantityInput: {
        borderWidth: 1,
        borderColor: '#E4EFE9',
        borderRadius: 12,
        padding: 12,
        fontSize: 22,
        fontWeight: '600',
        color: '#397D63',
        textAlign: 'center',
        marginBottom: 16,
    },
    quantityButtons: {
        flexDirection: 'row',
        gap: 8,
    },
    quantityButton: {
        flex: 1,
        backgroundColor: '#E4EFE9',
        borderRadius: 12,
        paddingVertical: 10,
        alignItems: 'center',
    },
    activeQuantityButton: {
        backgroundColor: '#397D63',
    },
    quantityButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#397D63',
    },
    activeQuantityButtonText: {
        color: '#FFFFFF',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 24,
        elevation: 3,
    },
    calories: {
        fontSize: 48,
        fontWeight: 'bold',
        color: '#397D63',
        textAlign: 'center',
    },
    caloriesLabel: {
        fontSize: 16,
        color: '#65786D',
        textAlign: 'center',
    },
    divider: {
        height: 1,
        backgroundColor: '#E4EFE9',
        marginVertical: 24,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#397D63',
        marginBottom: 16,
    },
    nutrientRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    nutrientLabel: {
        fontSize: 16,
        color: '#65786D',
    },
    nutrientValue: {
        fontSize: 16,
        fontWeight: '600',
        color: '#397D63',
    },
    mealCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        marginTop: 20,
        elevation: 2,
    },
    mealButton: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E4EFE9',
        borderRadius: 12,
        padding: 14,
        marginBottom: 10,
        gap: 12,
    },
    activeMealButton: {
        backgroundColor: '#E4EFE9',
        borderColor: '#397D63',
    },
    mealButtonText: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
        color: '#397D63',
    },
    saveButton: {
        backgroundColor: '#397D63',
        borderRadius: 12,
        padding: 18,
        marginTop: 24,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
    },
    disabledButton: {
        opacity: 0.5,
    },
    saveButtonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
    },
});