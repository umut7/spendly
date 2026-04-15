import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { useAuth } from "@/context/AuthContext"
import { useColorScheme } from '@/hooks/use-color-scheme';
import { AuthProvider } from '@/context/AuthContext';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';



function RootLayoutNav() {
    const { accessToken } = useAuth()
    const router = useRouter()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    useEffect(() => {
        if (!mounted) return
        if (accessToken) {
            router.replace('/(tabs)')
        } else {
            router.replace('/(auth)/login')
        }
    }, [accessToken, mounted])

    return (
        <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="(auth)/login" options={{ headerShown: false }} />
            <Stack.Screen name="add-category" options={{ headerShown: false}}/>
            <Stack.Screen name="(auth)/register" options={{ headerShown: false }} />
            <Stack.Screen name='change-password' options={{headerShown: false}} />
        </Stack>
    )
}


export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <AuthProvider>
      <RootLayoutNav/>
    </AuthProvider>
  );
}
