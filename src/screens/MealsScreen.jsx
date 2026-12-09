import { useState, useEffect } from 'react';

import {
    View,
    Text,
    StyleSheet,
    FlatList,
    ActivityIndicator,
    TextInput,
    Pressable,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { foodsApi } from '../api/foods.api';

export default function MealsScreen() {
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        let active = true;

        async function loadFoods() {
            try {
                setLoading(true);
                setError(null);

                const data = await foodsApi.getFoods();

                if (active) {
                    setFoods(data);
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

        loadFoods();

        return () => {
            active = false;
        };
    }, []);

    const filteredFoods = foods.filter((food) =>
        food.name.toLowerCase().includes(
            searchQuery.trim().toLowerCase()
        )
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Meals</Text>

            <Text style={styles.subtitle}>
                Find the right food for your day.
            </Text>

            <View style={styles.searchContainer}>
                <Ionicons
                    name="search-outline"
                    size={22}
                    color="#397D63"
                />

                <TextInput
                    style={styles.searchInput}
                    placeholder="Search foods..."
                    placeholderTextColor="#65786D"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    autoCapitalize="none"
                    autoCorrect={false}
                />

                {searchQuery.length > 0 && (
                    <Pressable onPress={() => setSearchQuery('')}>
                        <Ionicons
                            name="close-circle-outline"
                            size={22}
                            color="#65786D"
                        />
                    </Pressable>
                )}
            </View>
            {loading ? (
                <ActivityIndicator
                    size="large"
                    color="#397D63"
                />
            ) : error ? (
                <Text style={styles.error}>
                    Unable to load food catalog.
                </Text>
            ) : (
                <FlatList
                    data={filteredFoods}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.list}
                    ListEmptyComponent={
                        <Text style={styles.subtitle}>
                            {searchQuery.trim()
                                ? 'No matching foods found.'
                                : 'No foods available.'}
                        </Text>
                    }
                    renderItem={({ item }) => (
                        <View style={styles.card}>
                            <Text style={styles.foodName}>
                                {item.name}
                            </Text>

                            <Text style={styles.category}>
                                {item.category}
                            </Text>

                            <Text style={styles.calories}>
                                {item.caloriesPer100g} kcal / 100 g
                            </Text>
                        </View>
                    )}
                />
            )}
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
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E4EFE9',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginBottom: 20,
        gap: 10,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#33443B',
        padding: 0,
    },
    list: {
        paddingBottom: 24,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        elevation: 2,
    },
    foodName: {
        fontSize: 20,
        fontWeight: '600',
        color: '#397D63',
    },
    category: {
        fontSize: 14,
        color: '#65786D',
        textTransform: 'capitalize',
        marginTop: 4,
    },
    calories: {
        fontSize: 16,
        fontWeight: '600',
        color: '#397D63',
        marginTop: 12,
    },
    error: {
        color: '#C65C5C',
        textAlign: 'center',
    },
});