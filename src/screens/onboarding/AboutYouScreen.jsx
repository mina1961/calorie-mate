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

export default function AboutYouScreen({ navigation }) {
    const [displayName, setDisplayName] = useState('');
    const [age, setAge] = useState('');
    const [sex, setSex] = useState('');
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');

    function handleNext() {
        if (!displayName.trim() || !age || !sex || !height || !weight) {
            Alert.alert('Error', 'Please fill in all fields.');
            return;
        }

        const numericAge = Number(age);
        const numericHeight = Number(height.replace(',', '.'));
        const numericWeight = Number(weight.replace(',', '.'));

        if (
            !Number.isInteger(numericAge) ||
            numericAge < 18 ||
            numericAge > 120 ||
            !Number.isFinite(numericHeight) ||
            numericHeight < 100 ||
            numericHeight > 250 ||
            !Number.isFinite(numericWeight) ||
            numericWeight < 30 ||
            numericWeight > 350
        ) {
            Alert.alert('Error', 'Please enter valid values.');
            return;
        }

        navigation.navigate('Goal', {
            profileData: {
                displayName: displayName.trim(),
                age: numericAge,
                sex,
                height: numericHeight,
                weight: numericWeight,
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

                <Text style={styles.step}>Step 1 of 3</Text>

                <View style={styles.progress}>
                    <View style={styles.activeProgress} />
                    <View style={styles.inactiveProgress} />
                    <View style={styles.inactiveProgress} />
                </View>

                <View style={styles.iconContainer}>
                    <Ionicons
                        name="person-outline"
                        size={32}
                        color="#397D63"
                    />
                </View>

                <Text style={styles.title}>About you</Text>

                <Text style={styles.subtitle}>
                    Let's get to know you better.
                </Text>

                <Text style={styles.label}>Your name</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Enter your name"
                    value={displayName}
                    onChangeText={setDisplayName}
                    autoCapitalize="words"
                />

                <Text style={styles.label}>Age</Text>

                <TextInput
                    style={styles.input}
                    placeholder="Years"
                    value={age}
                    onChangeText={setAge}
                    keyboardType="number-pad"
                />

                <Text style={styles.label}>
                    Sex for calorie calculation
                </Text>

                <View style={styles.row}>
                    {['female', 'male'].map((option) => (
                        <Pressable
                            key={option}
                            style={[
                                styles.option,
                                sex === option && styles.selectedOption,
                            ]}
                            onPress={() => setSex(option)}
                        >
                            <Ionicons
                                name={option}
                                size={24}
                                color="#397D63"
                            />

                            <Text style={styles.optionText}>
                                {option === 'female' ? 'Female' : 'Male'}
                            </Text>
                        </Pressable>
                    ))}
                </View>

                <View style={styles.row}>
                    <View style={styles.column}>
                        <Text style={styles.label}>Height</Text>

                        <TextInput
                            style={styles.input}
                            placeholder="cm"
                            value={height}
                            onChangeText={setHeight}
                            keyboardType="decimal-pad"
                        />
                    </View>

                    <View style={styles.column}>
                        <Text style={styles.label}>Weight</Text>

                        <TextInput
                            style={styles.input}
                            placeholder="kg"
                            value={weight}
                            onChangeText={setWeight}
                            keyboardType="decimal-pad"
                        />
                    </View>
                </View>

                <Pressable
                    style={styles.button}
                    onPress={handleNext}
                >
                    <Text style={styles.buttonText}>Next</Text>

                    <Ionicons
                        name="arrow-forward"
                        size={20}
                        color="#FFFFFF"
                    />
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
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#24352D',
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
    row: {
        flexDirection: 'row',
        gap: 12,
    },
    column: {
        flex: 1,
    },
    option: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#D8E3DC',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        gap: 6,
    },
    selectedOption: {
        backgroundColor: '#E1EFE6',
        borderColor: '#397D63',
    },
    optionText: {
        color: '#24352D',
        fontSize: 14,
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        backgroundColor: '#397D63',
        padding: 16,
        borderRadius: 12,
        marginTop: 8,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});