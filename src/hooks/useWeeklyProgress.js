
import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';

import { useAuth } from '../context/AuthContext';
import { foodApi } from '../api/food.api';
import { getTodayDate, changeDate } from '../utils/dateUtils';

export function useWeeklyProgress() {
    const { user } = useAuth();
    const userId = user?.uid;

    const [weeklyData, setWeeklyData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useFocusEffect(
        useCallback(() => {
            let isActive = true;

            async function loadWeeklyProgress() {
                setLoading(true);
                setError(null);

                try {
                    const today = getTodayDate();

                    const dates = Array.from(
                        { length: 7 },
                        (_, index) => changeDate(today, index - 6)
                    );

                    const data = userId
                        ? await Promise.all(
                            dates.map(async (date) => {
                                const entries =
                                    await foodApi.getFoodEntries(userId, date);

                                const calories = entries.reduce(
                                    (sum, entry) => sum + entry.calories,
                                    0
                                );

                                return {
                                    date,
                                    calories,
                                    entriesCount: entries.length,
                                };
                            })
                        )
                        : [];

                    if (isActive) {
                        setWeeklyData(data);
                    }
                } catch (error) {
                    if (isActive) {
                        setWeeklyData([]);
                        setError(error.message);
                    }
                } finally {
                    if (isActive) {
                        setLoading(false);
                    }
                }
            }

            loadWeeklyProgress();

            return () => {
                isActive = false;
            };
        }, [userId])
    );

    return { weeklyData, loading, error };
}
