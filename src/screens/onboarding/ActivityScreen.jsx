import { useState } from 'react';
import { useProfile } from '../../context/ProfileContext';

import {
    StyleSheet,
    View,
    Text,
    Pressable,
    ScrollView,
    Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const activityLevels = [
    {
        id: 'sedentary',
        title: 'Sedentary',
        description: 'Little or no exercise',
        icon: 'desktop-outline',
    },
    {
        id: 'light',
        title: 'Lightly active',
        description: 'Light exercise 1–3 days a week',
        icon: 'walk-outline',
    },
    {
        id: 'moderate',
        title: 'Moderately active',
        description: 'Moderate exercise 3–5 days a week',
        icon: 'bicycle-outline',
    },
    {
        id: 'very',
        title: 'Very active',
        description: 'Hard exercise 6–7 days a week',
        icon: 'barbell-outline',
    },
    {
        id: 'extra',
        title: 'Extra active',
        description: 'Very hard exercise or physical work',
        icon: 'flame-outline',
    },
];

export default function ActivityScreen({ navigation, route }) {
    const { profileData } = route.params;
    const { completeOnboarding } = useProfile();
    const [activityLevel, setActivityLevel] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleFinish() {
        if (!activityLevel) {
            Alert.alert('Error', 'Please select your activity level.');
            return;
        }

        const completedProfile = {
            ...profileData,
            activityLevel,
            onboardingCompleted: true,
        };

        try {
            setIsSubmitting(true);
            await completeOnboarding(completedProfile);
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
        >
            <Text style={styles.logo}>CalorieMate</Text>

            <Text style={styles.step}>Step 3 of 3</Text>

            <View style={styles.progress}>
                <View style={styles.activeProgress} />
                <View style={styles.activeProgress} />
                <View style={styles.activeProgress} />
            </View>

            <View style={styles.iconContainer}>
                <Ionicons
                    name="footsteps-outline"
                    size={32}
                    color="#397D63"
                />
            </View>

            <Text style={styles.title}>Activity level</Text>

            <Text style={styles.subtitle}>
                How active are you?
            </Text>

            {activityLevels.map((item) => (
                <Pressable
                    key={item.id}
                    style={[
                        styles.option,
                        activityLevel === item.id &&
                        styles.selectedOption,
                    ]}
                    onPress={() => setActivityLevel(item.id)}
                >
                    <Ionicons
                        name={item.icon}
                        size={26}
                        color="#397D63"
                    />

                    <View style={styles.optionContent}>
                        <Text style={styles.optionTitle}>
                            {item.title}
                        </Text>

                        <Text style={styles.optionDescription}>
                            {item.description}
                        </Text>
                    </View>

                    <Ionicons
                        name={
                            activityLevel === item.id
                                ? 'checkmark-circle'
                                : 'ellipse-outline'
                        }
                        size={24}
                        color="#397D63"
                    />
                </Pressable>
            ))}

            <View style={styles.buttons}>
                <Pressable
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons
                        name="arrow-back"
                        size={20}
                        color="#397D63"
                    />

                    <Text style={styles.backButtonText}>
                        Back
                    </Text>
                </Pressable>

                <Pressable
                    style={[
                        styles.finishButton,
                        isSubmitting && { opacity: 0.6 },
                    ]}
                    onPress={handleFinish}
                    disabled={isSubmitting}
                >
                    <Text style={styles.finishButtonText}>
                        {isSubmitting ? 'Saving...' : 'Get started'}
                    </Text>

                    <Ionicons
                        name="checkmark"
                        size={20}
                        color="#FFFFFF"
                    />
                </Pressable>
            </View>
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: '#F5F8F5',
    },
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 24,
    },
    logo: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#397D63',
        textAlign: 'center',
        marginBottom: 24,
    },
    step: {
        fontSize: 14,
        color: '#65786D',
        marginBottom: 8,
    },
    progress: {
        flexDirection: 'row',
        gap: 6,
        marginBottom: 24,
    },
    activeProgress: {
        flex: 1,
        height: 5,
        borderRadius: 5,
        backgroundColor: '#397D63',
    },
    iconContainer: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#E1EFE6',
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'center',
        marginBottom: 12,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#24352D',
    },
    subtitle: {
        fontSize: 14,
        textAlign: 'center',
        color: '#65786D',
        marginTop: 8,
        marginBottom: 24,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#D8E3DC',
        borderRadius: 12,
        padding: 14,
        marginBottom: 12,
    },
    selectedOption: {
        backgroundColor: '#E1EFE6',
        borderColor: '#397D63',
    },
    optionContent: {
        flex: 1,
    },
    optionTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#24352D',
    },
    optionDescription: {
        fontSize: 12,
        color: '#65786D',
        marginTop: 4,
    },
    buttons: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 16,
    },
    backButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        borderWidth: 1,
        borderColor: '#397D63',
        borderRadius: 12,
        padding: 16,
    },
    backButtonText: {
        color: '#397D63',
        fontWeight: '600',
        fontSize: 16,
    },
    finishButton: {
        flex: 2,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#397D63',
        borderRadius: 12,
        padding: 16,
    },
    finishButtonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
});