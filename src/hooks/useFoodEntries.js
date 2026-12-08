import { useState, useCallback, useRef } from 'react';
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
    const [refreshing, setRefreshing] = useState(false);
    const [loadedKey, setLoadedKey] = useState(null);

    const requestId = useRef(0);

    const queryKey = `${userId}-${date}`;

    const loadFoodEntries = useCallback(async (isRefreshing = false) => {
        const currentRequest = ++requestId.current;

        setError(null);
        setLoading(!isRefreshing);
        setRefreshing(isRefreshing);

        try {
            const data = userId
                ? await foodApi.getFoodEntries(userId, date)
                : [];

            if (currentRequest === requestId.current) {
                setFoodEntries(data);
                setLoadedKey(queryKey);
            }
        } catch (error) {
            if (currentRequest === requestId.current) {
                setFoodEntries([]);
                setLoadedKey(queryKey);
                setError(error.message);
            }
        } finally {
            if (currentRequest === requestId.current) {
                setLoading(false);
                setRefreshing(false);
            }
        }
    }, [userId, date, queryKey]);

    useFocusEffect(
        useCallback(() => {
            loadFoodEntries();

            return () => {
                requestId.current++;
            };
        }, [loadFoodEntries])
    );

    const refresh = useCallback(() => {
        return loadFoodEntries(true);
    }, [loadFoodEntries]);

    const isCurrentData = loadedKey === queryKey;

    const currentEntries = isCurrentData
        ? foodEntries
        : [];

    const consumedCalories = currentEntries.reduce(
        (sum, entry) => sum + entry.calories,
        0
    );

    return {
        foodEntries: currentEntries,
        consumedCalories,
        loading: loading || !isCurrentData,
        error: isCurrentData ? error : null,
        refreshing,
        refresh,
    };
}