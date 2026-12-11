
import {
    Modal,
    View,
    Text,
    Pressable,
    StyleSheet,
    TextInput,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { useState, useEffect } from 'react';
import { useProfile } from '../context/ProfileContext';


const sexOptions = [
    { id: 'female', title: 'Female' },
    { id: 'male', title: 'Male' },
];

const activityLevels = [
    { id: 'sedentary', title: 'Sedentary' },
    { id: 'light', title: 'Lightly active' },
    { id: 'moderate', title: 'Moderately active' },
    { id: 'very', title: 'Very active' },
    { id: 'extra', title: 'Extra active' },
];

const goals = [
    { id: 'lose', title: 'Lose weight' },
    { id: 'maintain', title: 'Maintain weight' },
    { id: 'gain', title: 'Gain weight' },
];


function OptionGroup({ label, options, value, onChange }) {
    return (
        <View style={styles.optionGroup}>
            <Text style={styles.label}>{label}</Text>

            {options.map(option => (
                <Pressable
                    key={option.id}
                    style={[
                        styles.option,
                        value === option.id &&
                        styles.selectedOption,
                    ]}
                    onPress={() => onChange(option.id)}
                >
                    <Text
                        style={[
                            styles.optionText,
                            value === option.id &&
                            styles.selectedOptionText,
                        ]}
                    >
                        {option.title}
                    </Text>
                </Pressable>
            ))}
        </View>
    );
}


export default function EditProfileModal({
    visible,
    onClose,
}) {

    const { profile, updateProfile } = useProfile();

    const [displayName, setDisplayName] = useState('');
    const [age, setAge] = useState('');
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [saving, setSaving] = useState(false);

    const [sex, setSex] = useState('');
    const [activityLevel, setActivityLevel] = useState('');
    const [goal, setGoal] = useState('');
    const [targetWeight, setTargetWeight] = useState('');

    useEffect(() => {
        if (visible && profile) {
            setDisplayName(profile.displayName ?? '');
            setAge(String(profile.age ?? ''));
            setHeight(String(profile.height ?? ''));
            setWeight(String(profile.weight ?? ''));
            setSex(profile.sex ?? '');
            setActivityLevel(profile.activityLevel ?? '');
            setGoal(profile.goal ?? '');
            setTargetWeight(String(profile.targetWeight ?? ''));
        }
    }, [visible, profile]);


    async function handleSave() {
        if (saving) {
            return;
        }

        const ageValue = Number(age);
        const heightValue = Number(height.replace(',', '.'));
        const weightValue = Number(weight.replace(',', '.'));

        const targetWeightValue = goal === 'maintain'
            ? weightValue
            : Number(targetWeight.replace(',', '.'));

        if (!displayName.trim()) {
            Alert.alert('Error', 'Please enter your name.');
            return;
        }

        if (
            !Number.isInteger(ageValue) ||
            ageValue < 18 ||
            ageValue > 120
        ) {
            Alert.alert('Error', 'Please enter a valid adult age.');
            return;
        }

        if (
            !Number.isFinite(heightValue) ||
            !Number.isFinite(weightValue) ||
            heightValue <= 0 ||
            weightValue <= 0
        ) {
            Alert.alert('Error', 'Please enter valid measurements.');
            return;
        }

        if (
            !sexOptions.some(option => option.id === sex) ||
            !activityLevels.some(option => option.id === activityLevel) ||
            !goals.some(option => option.id === goal)
        ) {
            Alert.alert('Error', 'Please select all options.');
            return;
        }

        if (
            !Number.isFinite(targetWeightValue) ||
            targetWeightValue <= 0
        ) {
            Alert.alert('Error', 'Please enter a valid target weight.');
            return;
        }

        if (
            (goal === 'lose' && targetWeightValue >= weightValue) ||
            (goal === 'gain' && targetWeightValue <= weightValue)
        ) {
            Alert.alert('Error', 'Target weight must match your goal.');
            return;
        }

        try {
            setSaving(true);

            await updateProfile({
                displayName: displayName.trim(),
                age: ageValue,
                height: heightValue,
                weight: weightValue,
                sex,
                activityLevel,
                goal,
                targetWeight: targetWeightValue,
            });

            Alert.alert('Success', 'Profile updated successfully.');
            onClose();

        } catch (error) {
            Alert.alert(
                'Error',
                error.message || 'Failed to update profile.'
            );
        } finally {
            setSaving(false);
        }
    }


    return (
        <Modal
            visible={visible}
            animationType="slide"
            onRequestClose={() => {
                if (!saving) {
                    onClose();
                }
            }}
        >
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView
                    contentContainerStyle={styles.content}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    <Text style={styles.title}>
                        Edit Profile
                    </Text>


                    <Text style={styles.label}>Name</Text>
                    <TextInput
                        style={styles.input}
                        value={displayName}
                        onChangeText={setDisplayName}
                    />

                    <Text style={styles.label}>Age</Text>
                    <TextInput
                        style={styles.input}
                        value={age}
                        onChangeText={setAge}
                        keyboardType="number-pad"
                    />

                    <Text style={styles.label}>Height (cm)</Text>
                    <TextInput
                        style={styles.input}
                        value={height}
                        onChangeText={setHeight}
                        keyboardType="decimal-pad"
                    />

                    <Text style={styles.label}>Weight (kg)</Text>
                    <TextInput
                        style={styles.input}
                        value={weight}
                        onChangeText={setWeight}
                        keyboardType="decimal-pad"
                    />


                    <OptionGroup
                        label="Sex"
                        options={sexOptions}
                        value={sex}
                        onChange={setSex}
                    />

                    <OptionGroup
                        label="Activity level"
                        options={activityLevels}
                        value={activityLevel}
                        onChange={setActivityLevel}
                    />

                    <OptionGroup
                        label="Goal"
                        options={goals}
                        value={goal}
                        onChange={setGoal}
                    />

                    {goal !== 'maintain' && (
                        <>
                            <Text style={styles.label}>
                                Target weight (kg)
                            </Text>

                            <TextInput
                                style={styles.input}
                                value={targetWeight}
                                onChangeText={setTargetWeight}
                                keyboardType="decimal-pad"
                            />
                        </>
                    )}


                    <Pressable
                        style={[
                            styles.button,
                            { marginBottom: 16 },
                            saving && { opacity: 0.6 },
                        ]}
                        onPress={handleSave}
                        disabled={saving}
                    >
                        {saving ? (
                            <ActivityIndicator color="#FFFFFF" />
                        ) : (
                            <Text style={styles.buttonText}>
                                Save Changes
                            </Text>
                        )}
                    </Pressable>


                    <Pressable
                        style={styles.button}
                        onPress={onClose}
                        disabled={saving}
                    >
                        <Text style={styles.buttonText}>
                            Cancel
                        </Text>
                    </Pressable>
                </ScrollView>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F8F5',
    },
    content: {
        flexGrow: 1,
        padding: 24,
        paddingTop: 50,
        paddingBottom: 40,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#397D63',
        textAlign: 'center',
        marginBottom: 24,
    },
    button: {
        backgroundColor: '#397D63',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#555',
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#DCE5DD',
        borderRadius: 12,
        padding: 14,
        fontSize: 16,
        color: '#333',
        marginBottom: 20,
    },

    optionGroup: {
        marginBottom: 20,
    },
    option: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#DCE5DD',
        borderRadius: 12,
        padding: 14,
        marginBottom: 8,
    },
    selectedOption: {
        backgroundColor: '#397D63',
        borderColor: '#397D63',
    },
    optionText: {
        fontSize: 15,
        color: '#333',
    },
    selectedOptionText: {
        color: '#FFFFFF',
        fontWeight: '600',
    },

});
