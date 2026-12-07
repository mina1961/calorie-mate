import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';

import { useAuth } from '../context/AuthContext';
import { foodApi } from '../api/food.api';
import { getTodayDate } from '../utils/dateUtils';

export function useFoodEntries(date = getTodayDate()) {
    const { user } = useAuth();
    const userId = user?.uid;

    const [foodEntries, setFoodEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useFocusEffect(
        useCallback(() => {
            let active = true;

            async function loadFoodEntries() {
                if (!userId) {
                    setFoodEntries([]);
                    setError(null);
                    setLoading(false);
                    return;
                }

                try {
                    setLoading(true);
                    setError(null);

                    const data = await foodApi.getFoodEntries(
                        userId,
                        date
                    );

                    if (active) {
                        setFoodEntries(data);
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

            loadFoodEntries();

            return () => {
                active = false;
            };
        }, [userId, date])
    );

    const consumedCalories = foodEntries.reduce(
        (sum, entry) => sum + entry.calories,
        0
    );

    return {
        foodEntries,
        consumedCalories,
        loading,
        error,
    };
}