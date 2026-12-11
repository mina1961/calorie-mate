import {
    createContext,
    useContext,
    useEffect,
    useState,
} from 'react';

import { useAuth } from './AuthContext';
import { userApi } from '../api/user.api';

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
    const { user } = useAuth();
    const userId = user?.uid;

    const [profile, setProfile] = useState(null);
    const [profileLoading, setProfileLoading] = useState(true);
    const [profileError, setProfileError] = useState(null);

    useEffect(() => {
        let active = true;

        setProfile(null);
        setProfileError(null);

        if (!userId) {
            setProfileLoading(false);
            return;
        }

        async function loadProfile() {
            setProfileLoading(true);

            try {
                const data = await userApi.getProfile(userId);

                if (active) {
                    setProfile(data);
                }
            } catch (error) {
                if (active) {
                    setProfileError(error);
                    console.log('Profile error:', error.message);
                }
            } finally {
                if (active) {
                    setProfileLoading(false);
                }
            }
        }

        loadProfile();

        return () => {
            active = false;
        };
    }, [userId]);

    async function completeOnboarding(profileData) {
        if (!userId) {
            throw new Error('User is not authenticated.');
        }

        await userApi.createProfile(userId, profileData);

        setProfile(profileData);
    }


    async function updateProfile(profileData) {
        if (!userId) {
            throw new Error('User is not authenticated.');
        }

        await userApi.updateProfile(userId, profileData);

        setProfile(previousProfile => ({
            ...previousProfile,
            ...profileData,
        }));
    }



    const contextValue = {
        profile,
        profileLoading,
        profileError,
        completeOnboarding,
        updateProfile,
        isOnboardingCompleted:
            profile?.onboardingCompleted === true,
    };


    return (
        <ProfileContext.Provider value={contextValue}>
            {children}
        </ProfileContext.Provider>
    );
}

export function useProfile() {
    return useContext(ProfileContext);
}