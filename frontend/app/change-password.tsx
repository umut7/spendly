import { KeyboardAvoidingView, Text, Platform, TextInput, TouchableOpacity, View, Alert } from "react-native";
import { useRouter } from "expo-router";
import { styles, colors } from "@/constants/styles";
import { useState } from "react";
import api from "@/constants/api";

export default function ChangePasswordScreen(){

    const [oldPassword, setOldPassword] = useState<string>('');
    const [newPassword, setNewPassword] = useState<string>('');
    const [confirm, setConfirm] = useState<string>('')
    const router = useRouter()

    const goBack =  () => {
        router.replace('/(tabs)/profile')
    }

    const checkPassword = async () => {
        if(oldPassword.trim() === ''){
            Alert.alert("Mevcut şifrenizi giriniz", "", [{
                text: 'Tamam',
            }])
            
        }
        if(newPassword.trim() === ''){
            Alert.alert("Yeni şifrenizi giriniz", "", [{ text: 'Tamam' }])
            return
        }

        if(newPassword.trim() !== confirm.trim()){
            Alert.alert("Yeni şifreler uyuşmuyor", "", [{
                text:'Tamam'
            }])
            return
        }
        try{
            await api.put('/auth/change-password/', {oldPassword, newPassword})
            Alert.alert("Şifre değiştirildi", "", [{
                text: 'Tamam',
                onPress: () => router.replace('/(tabs)/profile')
            }])
            return
        }catch(e: any){
            Alert.alert(e.response?.data?.error || "Bir hata oluştu")
        }

        setOldPassword("")
        setNewPassword("")
        setConfirm("")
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
                <Text style={styles.text}>Şifre Değiştir</Text>
                <TextInput
                style={styles.loginText}
                value={oldPassword}
                onChangeText={setOldPassword}
                placeholder="Eski şifre"
                placeholderTextColor='black'
                secureTextEntry/>
                <TextInput
                style={styles.loginText}
                value={newPassword}
                onChangeText={setNewPassword}
                placeholder="Yeni şifre"
                placeholderTextColor='black'
                secureTextEntry/>
                <TextInput
                style={styles.loginText}
                value={confirm}
                onChangeText={setConfirm}
                placeholder="Yeni şifre (tekrar)"
                placeholderTextColor='black'
                secureTextEntry/>
                <TouchableOpacity style={styles.goButton} onPress={checkPassword}>
                    <Text style={{color:'white'}}>Şifreyi Değiştir</Text>
                </TouchableOpacity>
            </View>
        </View>
        </KeyboardAvoidingView>
    )
}