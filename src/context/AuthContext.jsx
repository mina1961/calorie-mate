import {
    createContext,
    useContext,
    useEffect,
    useState,
} from 'react';

import { onAuthStateChanged } from 'firebase/auth';

import { auth } from '../api/firebase';
import { authApi } from '../api/auth.api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(
            auth,
            (currentUser) => {
                setUser(currentUser);
                setLoading(false);
            }
        );

        return unsubscribe;
    }, []);

    const contextValue = {
        user,
        loading,
        isAuthenticated: !!user,
        register: authApi.register,
        login: authApi.login,
        resetPassword: authApi.resetPassword,
        logout: authApi.logout,
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}