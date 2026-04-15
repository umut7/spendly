import { useState } from "react"
import { TextInput, TouchableOpacity, Text, Alert, View} from "react-native"
import  api  from '@/constants/api'
import { useRouter } from "expo-router"
import { useAuth } from "@/context/AuthContext"
import { colors, styles } from '@/constants/styles'
import { KeyboardAvoidingView, Platform } from 'react-native'

export default function LoginScreen(){
    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [error, setError] = useState<string>('');

    const { login } = useAuth() 
    const router = useRouter()
    const loginError = "Kullanıcı bilgileri yanlış"

    const handleLogin = async () => {
        if (username.trim() ===''){
            Alert.alert("Kullanıcı adı giriniz", "", [{
                text:'Tamam'
            }]);
            return

        }else if(password.trim() === ''){
            Alert.alert("Şifre giriniz", "", [{
                text:'Tamam'
            }]);
            return
        }

        try{
            const response = await api.post('/auth/login/', { username, password})   
            const { access, refresh } = response.data
            login(access, refresh, username)
            router.replace('/(tabs)')
        }
        catch {
            setError(loginError)
            Alert.alert(loginError, "", [{
                text: 'Tamam'
            }])
        }
    }

    const goRegister = () => {
        router.replace('/(auth)/register')
    }

    return(
        <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={styles.loginContainer}>
            <Text style={styles.title}>Spendly</Text>
            <TextInput
                style={styles.loginText}
                value={username}
                onChangeText={setUsername}
                placeholder="Kullanıcı adı"
                placeholderTextColor='black'
            />
            <TextInput style={styles.loginText}
                value={password}
                onChangeText={setPassword}
                placeholder="Şifre"
                placeholderTextColor='black'
                secureTextEntry
            />
            <TouchableOpacity onPress={handleLogin}>
                <Text style={styles.loginButton}>Giriş yap</Text>
            </TouchableOpacity>
            <View style={{marginTop: 15}}> 
                <TouchableOpacity onPress={goRegister}>
                    <Text style={{fontFamily: colors.fontFamily}}>Hesabın yok mu? Kaydol</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    )
}