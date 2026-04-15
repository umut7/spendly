import api from "@/constants/api";
import { styles, colors } from "@/constants/styles";
import { useState } from "react";
import { View, Text, TextInput, KeyboardAvoidingView, Platform, TouchableOpacity, Alert} from "react-native";
import { useRouter } from "expo-router";

export default function RegisterScreen() {

    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [confirm, setConfirm] = useState<string>('');
    const router = useRouter()

    const handleRegister =  async () => {
        if(username.trim() === ''){
            Alert.alert("Kullanıcı adı boş bırakılamaz", "", [{
                text: 'Tamam'
            }])
            return
        }
        if(password.trim() === ''){
            Alert.alert("Lütfen şifre giriniz", "", [{
                text:'Tamam'
            }])
            return
        }
        if(password.trim() !== confirm.trim()){
            Alert.alert("Lütden aynı şifreyi giriniz", "", [{
                text:'Tamam'
            }])
            return
        }

        try{
            await api.post('/auth/register/', {username, password})
            router.replace('/(auth)/login')
        }catch(e: any){
            Alert.alert("Hata", JSON.stringify(e.response?.data))
        }
    }


    const goBack = () => {
        router.replace('/(auth)/login')
    }
    return (
        <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1, backgroundColor: colors.background }}>
            <View style={styles.container}>
                <View>
                <TouchableOpacity onPress={goBack}>
                    <Text style={{fontFamily: colors.fontFamily, fontSize: 20}}> {'<'} Geri</Text>
                </TouchableOpacity>  
            </View>
            <View style={styles.loginContainer}>
                <Text style={styles.text} >Spendly | Kayıt Ol</Text>  
            <TextInput
                style={styles.loginText}
                value={username}
                onChangeText={setUsername}
                placeholder="Kullanıcı adı"
                placeholderTextColor='black'
            />
            <TextInput
                style={styles.loginText}
                value={password}
                onChangeText={setPassword}
                placeholder="Şifre"
                placeholderTextColor='black'
                secureTextEntry
            />
            <TextInput
                style={styles.loginText}
                value={confirm}
                onChangeText={setConfirm}
                placeholder="Şifre (tekrar)"
                secureTextEntry
            />
            <TouchableOpacity onPress={handleRegister}>
                <Text style={styles.loginButton} >Kaydol</Text>
            </TouchableOpacity>  
            </View>
            </View>
        </KeyboardAvoidingView>
    )
}