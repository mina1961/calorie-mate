import {
    StyleSheet,
    View,
    Text,
    Pressable,
    Alert,
    ScrollView,
    TouchableOpacity
} from 'react-native';
import { useState } from 'react';
import EditProfileModal from '../components/EditProfileModal';
import ProfilePhoto from '../components/ProfilePhoto';

import { useAuth } from '../context/AuthContext';
import { useProfile } from '../context/ProfileContext';
import { calculateCalorieGoal } from '../utils/calorieCalculator';

function ProfileRow({ label, value }) {
    return (
        <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>
                {label}
            </Text>

            <Text style={styles.infoValue}>
                {value}
            </Text>
        </View>
    );
}

export default function ProfileScreen() {
    const { user, logout } = useAuth();

    const { profile } = useProfile();

    const [isEditModalVisible, setIsEditModalVisible] = useState(false);

    const calorieGoal = calculateCalorieGoal(profile);

    async function handleLogout() {
        try {
            await logout();
        } catch (error) {
            Alert.alert('Error', 'Unable to log out.');
        }
    }

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            <Text style={styles.title}>My Profile</Text>
            {user?.uid && (
                <ProfilePhoto key={user.uid} uid={user.uid} />
            )}

            <Text style={styles.profileName}>
                {profile?.displayName}
            </Text>

            <View style={styles.infoCard}>
                <Text style={styles.cardTitle}>
                    Personal information
                </Text>

                <ProfileRow
                    label="Age"
                    value={`${profile?.age} years`}
                />

                <ProfileRow
                    label="Height"
                    value={`${profile?.height} cm`}
                />

                <ProfileRow
                    label="Weight"
                    value={`${profile?.weight} kg`}
                />

                <ProfileRow
                    label="Sex"
                    value={profile?.sex}
                />

                <ProfileRow
                    label="Activity"
                    value={profile?.activityLevel}
                />

                <ProfileRow
                    label="Goal"
                    value={profile?.goal}
                />
            </View>

            <View style={styles.goalCard}>
                <Text style={styles.goalLabel}>
                    Daily calorie goal
                </Text>

                <Text style={styles.goalValue}>
                    {Math.round(calorieGoal)} kcal
                </Text>
            </View>


            <Text style={styles.email}>
                {user?.email}
            </Text>

            <TouchableOpacity
                style={styles.editButton}
                onPress={() => setIsEditModalVisible(true)}
            >
                <Text style={styles.editButtonText}>
                    Edit Profile
                </Text>
            </TouchableOpacity>

            <Pressable
                style={styles.button}
                onPress={handleLogout}
            >
                <Text style={styles.buttonText}>
                    Logout
                </Text>
            </Pressable>
            <EditProfileModal
                visible={isEditModalVisible}
                onClose={() => setIsEditModalVisible(false)}
            />
        </ScrollView>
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
        paddingBottom: 40,
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#397D63',
        marginBottom: 16,
    },
    email: {
        fontSize: 16,
        color: '#24352D',
        marginBottom: 32,
    },
    button: {
        backgroundColor: '#397D63',
        padding: 16,
        borderRadius: 12,
        width: '100%',
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E7EFE9',
    },
    infoLabel: {
        fontSize: 15,
        color: '#777',
    },
    infoValue: {
        fontSize: 15,
        fontWeight: '600',
        color: '#333',
    },

    profileName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#397D63',
        marginBottom: 20,
        textAlign: 'center',
    },
    infoCard: {
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        marginBottom: 20,
        elevation: 3,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#397D63',
        marginBottom: 12,
    },
    goalCard: {
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        alignItems: 'center',
        marginBottom: 20,
        elevation: 3,
    },
    goalLabel: {
        fontSize: 14,
        color: '#777',
        marginBottom: 8,
    },
    goalValue: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#397D63',
    },
    editButton: {
        width: '100%',
        backgroundColor: '#397D63',
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 16,
    },
    editButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});