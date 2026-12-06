import { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    ScrollView,
    Pressable,
    KeyboardAvoidingView,
    Platform,
    Alert,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { foodApi } from '../api/food.api';

export default function AddFoodScreen({ navigation, route }) {
    const { mealType } = route.params;
    const { user } = useAuth();
    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [caloriesPer100g, setCaloriesPer100g] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const totalCalories =
        Number(quantity.replace(',', '.')) *
        Number(caloriesPer100g.replace(',', '.')) / 100;

    async function handleSave() {
        const quantityValue = Number(quantity.replace(',', '.'));
        const caloriesValue = Number(caloriesPer100g.replace(',', '.'));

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

        if (!user?.uid) {
            Alert.alert('Error', 'Please log in again.');
            return;
        }

        const now = new Date();

        const date = [
            now.getFullYear(),
            String(now.getMonth() + 1).padStart(2, '0'),
            String(now.getDate()).padStart(2, '0'),
        ].join('-');

        const foodData = {
            name: name.trim(),
            quantity: quantityValue,
            caloriesPer100g: caloriesValue,
            calories: Math.round(
                quantityValue * caloriesValue
            ) / 100,
            mealType,
            date,
        };

        try {
            setIsSubmitting(true);

            await foodApi.createFoodEntry(user.uid, foodData);

            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', error.message);
        } finally {
            setIsSubmitting(false);
        }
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
                <Text style={styles.title}>Add food</Text>

                <Text style={styles.mealType}>
                    {mealType}
                </Text>

                <Text style={styles.label}>Food name</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Enter food name"
                    value={name}
                    onChangeText={setName}
                />

                <Text style={styles.label}>Quantity (g)</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Enter quantity"
                    keyboardType="decimal-pad"
                    value={quantity}
                    onChangeText={setQuantity}
                />

                <Text style={styles.label}>
                    Calories per 100 g
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Enter calories"
                    keyboardType="decimal-pad"
                    value={caloriesPer100g}
                    onChangeText={setCaloriesPer100g}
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
                        {isSubmitting ? 'Saving...' : 'Save food'}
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
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#397D63',
        marginBottom: 24,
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
});