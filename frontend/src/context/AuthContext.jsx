import {
    createContext,
    useEffect,
    useState,
} from "react";

import authService from "../services/authService";

import {
    saveToken,
    getToken,
    removeToken,
} from "../utils/token";


export const AuthContext = createContext(null);


export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    const [authError, setAuthError] = useState(null);


    // Restore existing session

    useEffect(() => {

        let cancelled = false;

        const initializeAuth = async () => {

            const token = getToken();

            if (!token) {

                setLoading(false);

                return;
            }

            try {

                const currentUser =
                    await authService.getCurrentUser();

                if (!cancelled) {
                    setUser(currentUser);
                }

            } catch (error) {

                if (!cancelled) {

                    removeToken();

                    setUser(null);

                    setAuthError(
                        "Unable to restore your session. Please log in again."
                    );
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        initializeAuth();

        return () => {
            cancelled = true;
        };

    }, []);


    // Handle invalid or expired JWT

    useEffect(() => {

        const handleUnauthorized = () => {

            removeToken();

            setUser(null);

            setAuthError(
                "Your session has expired. Please log in again."
            );
        };

        window.addEventListener(
            "mindpulse:unauthorized",
            handleUnauthorized
        );

        return () => {

            window.removeEventListener(
                "mindpulse:unauthorized",
                handleUnauthorized
            );
        };

    }, []);


    // User registration

    const register = async (userData) => {

        setAuthError(null);

        return await authService.register(userData);
    };


    // User login

    const login = async (credentials) => {

        setAuthError(null);

        const response =
            await authService.login(credentials);

        saveToken(response.access_token);

        setUser(response.user);

        return response;
    };


    // User logout

    const logout = () => {

        removeToken();

        setUser(null);

        setAuthError(null);
    };


    const value = {

        user,

        loading,

        authError,

        isAuthenticated: Boolean(user),

        register,

        login,

        logout,
    };


    return (

        <AuthContext.Provider value={value}>

            {children}

        </AuthContext.Provider>
    );
};