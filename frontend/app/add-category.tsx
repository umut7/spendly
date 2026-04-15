import { styles, colors } from "@/constants/styles";
import { useEffect, useState } from "react";
import { View, Text, Platform, TextInput, TouchableOpacity, KeyboardAvoidingView, Alert } from "react-native";
import api from "@/constants/api";
import { useRouter } from "expo-router";

export default function AddCategory(){

    const [name, setName] = useState<string>('');
    const [icon, setIcon] = useState<string>('');

    const router = useRouter();

    const AddCategory = async () => {
        if(name.trim() === ''){
            Alert.alert("Lütfen isim giriniz", "", [{
                text:'Tamam'
            }]);
            return
        }
        const finalIcon = icon.trim() === '' ? '💸' : icon
        try{
            await api.post('/api/categories/', {name, icon: finalIcon})
            Alert.alert("Kategori oluşturuldu")
            
        }catch{
            Alert.alert("Kategori eklenemedi")
        }
        
        router.back()
        setName("");
        setIcon("");
    }
    

    return (
        <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1, backgroundColor: colors.background }}>
            <View style={styles.container}>
                <View>
                    <TouchableOpacity onPress={router.back}>
                        <Text style={{fontFamily: colors.fontFamily, fontSize: 20}}> {'<'} Geri</Text>
                    </TouchableOpacity>
                    <Text style={styles.text} >Yeni Kategori Ekle</Text>

                </View>
               
                    <TextInput
                    value={name}
                    onChangeText={(text) => setName(text)}
                    style={styles.loginText}
                    placeholder="İsim"
                    />
                    <TextInput
                    maxLength={2}
                    value={icon}
                    onChangeText={(text) => setIcon(text)}
                    style= {styles.loginText}
                    placeholder="Emoji seç"
                    />
                <View>
                    <TouchableOpacity onPress={AddCategory}>
                        <Text style={styles.goButton} >Ekle</Text>
                    </TouchableOpacity>
                </View>
                
        </View>
        </KeyboardAvoidingView>
    )
} 