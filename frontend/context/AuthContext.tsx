import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react'

type AuthContextType = {
    user: string | null;
    refreshToken: string | null;
    accessToken: string | null;
    login : (access: string, refresh: string, user: string) => Promise<void>;
    logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null >(null)

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) throw new Error('useAuth must be used within AuthProvider')
    return context
}



export const AuthProvider = ({children} : {children: React.ReactNode}) => {
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [refreshToken, setRefreshToken] = useState<string | null>(null);
    const [user, setUser] = useState<string | null>(null);


    const login = async (access: string, refresh: string, user: string) : Promise<void> => {
        await AsyncStorage.setItem('access', access)
        await AsyncStorage.setItem('refresh', refresh)
        await AsyncStorage.setItem('username', user)
        setAccessToken(access)
        setRefreshToken(refresh)
        setUser(user)
    }

    const logout = async () : Promise<void> => {
        await AsyncStorage.removeItem('access')
        await AsyncStorage.removeItem('refresh')
        await AsyncStorage.removeItem('username')
        setAccessToken(null)
        setRefreshToken(null)
        setUser(null)
    }

    useEffect(() => {
        const loadToken = async () => {
            const stored = await AsyncStorage.getItem('access')
            if (stored) setAccessToken(stored)
        }
        loadToken()
    }, [])

    return(
        <AuthContext.Provider value={{ accessToken, refreshToken, user, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}