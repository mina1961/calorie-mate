import { useState } from 'react';

import {
    StyleSheet,
    View,
    Text,
    TextInput,
    Pressable,
    Alert,
    ScrollView,
    KeyboardAvoidingView,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

const goals = [
    {
        id: 'lose',
        title: 'Lose weight',
        description: 'Gradually reduce your weight',
        icon: 'trending-down-outline',
    },
    {
        id: 'maintain',
        title: 'Maintain weight',
        description: 'Keep your current weight',
        icon: 'scale-outline',
    },
    {
        id: 'gain',
        title: 'Gain weight',
        description: 'Gradually increase your weight',
        icon: 'trending-up-outline',
    },
];

export default function GoalScreen({ navigation, route }) {
    const { profileData } = route.params;

    const [goal, setGoal] = useState('');
    const [targetWeight, setTargetWeight] = useState('');

    function handleNext() {
        if (!goal) {
            Alert.alert('Error', 'Please select your goal.');
            return;
        }

        const numericTargetWeight =
            goal === 'maintain'
                ? profileData.weight
                : Number(targetWeight.replace(',', '.'));

        if (
            !Number.isFinite(numericTargetWeight) ||
            numericTargetWeight < 30 ||
            numericTargetWeight > 350
        ) {
            Alert.alert('Error', 'Please enter a valid target weight.');
            return;
        }

        if (
            goal === 'lose' &&
            numericTargetWeight >= profileData.weight
        ) {
            Alert.alert(
                'Error',
                'Target weight must be lower than current weight.'
            );
            return;
        }

        if (
            goal === 'gain' &&
            numericTargetWeight <= profileData.weight
        ) {
            Alert.alert(
                'Error',
                'Target weight must be higher than current weight.'
            );
            return;
        }

        navigation.navigate('Activity', {
            profileData: {
                ...profileData,
                goal,
                targetWeight: numericTargetWeight,
            },
        });
    }

    return (
        <KeyboardAvoidingView
            style={styles.screen}
            behavior="padding"
        >
            <ScrollView
                contentContainerStyle={styles.container}
                keyboardShouldPersistTaps="handled"
            >
                <Text style={styles.logo}>CalorieMate</Text>

                <Text style={styles.step}>Step 2 of 3</Text>

                <View style={styles.progress}>
                    <View style={styles.activeProgress} />
                    <View style={styles.activeProgress} />
                    <View style={styles.inactiveProgress} />
                </View>

                <View style={styles.iconContainer}>
                    <Ionicons
                        name="flag-outline"
                        size={32}
                        color="#397D63"
                    />
                </View>

                <Text style={styles.title}>Your goal</Text>

                <Text style={styles.subtitle}>
                    What would you like to achieve?
                </Text>

                {goals.map((item) => (
                    <Pressable
                        key={item.id}
                        style={[
                            styles.option,
                            goal === item.id &&
                                styles.selectedOption,
                        ]}
                        onPress={() => setGoal(item.id)}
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
                                goal === item.id
                                    ? 'checkmark-circle'
                                    : 'ellipse-outline'
                            }
                            size={24}
                            color="#397D63"
                        />
                    </Pressable>
                ))}

                {goal !== '' && goal !== 'maintain' && (
                    <View>
                        <Text style={styles.label}>
                            Target weight (kg)
                        </Text>

                        <TextInput
                            style={styles.input}
                            placeholder="kg"
                            value={targetWeight}
                            onChangeText={setTargetWeight}
                            keyboardType="decimal-pad"
                        />
                    </View>
                )}

                {goal === 'maintain' && (
                    <Text style={styles.info}>
                        Your target is your current weight.
                    </Text>
                )}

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
                        style={styles.nextButton}
                        onPress={handleNext}
                    >
                        <Text style={styles.nextButtonText}>
                            Next
                        </Text>

                        <Ionicons
                            name="arrow-forward"
                            size={20}
                            color="#FFFFFF"
                        />
                    </Pressable>
                </View>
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
        flexGrow: 1,
        justifyContent: 'center',
        padding: 24,
        backgroundColor: '#F5F8F5',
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
    inactiveProgress: {
        flex: 1,
        height: 5,
        borderRadius: 5,
        backgroundColor: '#D8E3DC',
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
        padding: 16,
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
        fontSize: 16,
        fontWeight: '600',
        color: '#24352D',
    },
    optionDescription: {
        fontSize: 12,
        color: '#65786D',
        marginTop: 4,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#24352D',
        marginTop: 12,
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#D8E3DC',
        borderRadius: 12,
        padding: 14,
        fontSize: 16,
        color: '#24352D',
        marginBottom: 16,
    },
    info: {
        backgroundColor: '#E1EFE6',
        padding: 14,
        borderRadius: 12,
        color: '#397D63',
        marginVertical: 12,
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
    nextButton: {
        flex: 2,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#397D63',
        borderRadius: 12,
        padding: 16,
    },
    nextButtonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
});