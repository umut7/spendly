import { View, Text, TouchableOpacity, FlatList, Alert, ScrollView } from "react-native";
import { colors, styles } from '@/constants/styles'
import { useAuth } from "@/context/AuthContext"
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "@/constants/api";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function ProifleScreen(){

    const [username, setUsername] = useState("");
    const [categories, setCategories] = useState<any[]>([]);
    const [total, setTotal] = useState(0)
    const [length, setLength] = useState(0)
    const router = useRouter()
    const { logout } = useAuth()

    const exit = async () => {
        await logout()
        router.replace('/(auth)/login')
    }


    const deleteCat =  (id: number) => {
        Alert.alert("Kategori silinsin mi?", "Bu işlem geri alınamaz", [{
            text: "Sil",
            onPress: async() => { 
                try{
                    await api.delete(`/api/categories/${id}/`)
                    setCategories(prev => prev.filter((cat: any) => cat.id !== id))
                    Alert.alert("Kategori silindi")
                    return
                }catch{
                    Alert.alert("Kategori silinemedi", "", [{
                        text: 'Tamam'
                    }])
                    return
                }
            }
        },
        {
            text: 'İptal',
        }])
    }

    useEffect(() => {
        const fetchName = async () => {
            const stored = await AsyncStorage.getItem('username');
            if (stored){
                setUsername(stored);
            }
        }; 
        const fetchCategories = async () => {
            const response = await api.get('/api/categories/')
            const data = await response.data
            const length = data.length
            setCategories(data)
            setLength(length)
        }
        const fetchExpenses = async () => {
            const response = await api.get('/api/expenses/')
            const total = response.data.count
            setTotal(total)
        }
        fetchName()
        fetchCategories()
        fetchExpenses()
    }, [])


    const goSummary = () => {
        router.replace('/(tabs)/summary')
    }

    const goChangePassword = () => {
        router.replace('/change-password')
    }

    return(
        <ScrollView style={styles.container}>
            <View style={styles.profileHeader}>
                <View style={{width: 58, height:58, borderRadius: 29, backgroundColor: colors.third, alignItems:'center', justifyContent: 'center'}} >
                    <Text style={{color: 'white', fontWeight: 'bold', fontSize: 20}}>{username ? username[0].toUpperCase() : '?'}</Text>
                </View>
                <Text style={{fontFamily: colors.fontFamily, fontSize: 20, fontWeight: '500', color: 'white'}}>
                    {username}
                </Text>
                <View style={styles.countView}>
                    <View style={styles.countCard}>
                        <Text style={[styles.countText, {fontWeight: 'bold', fontSize: 18}]}>{total}</Text>
                        <Text style={styles.countText}>Hareket</Text>
                    </View>
                    <View style={styles.countCard}>
                        <Text style={[styles.countText, {fontWeight: 'bold', fontSize: 18}]}>{length}</Text>
                        <Text style={styles.countText}>Kategori</Text>
                    </View>
                    <TouchableOpacity style={[styles.countCard]} onPress={goSummary}>
                        <Text style={styles.countText}>Özet</Text>
                        <Text style={{fontSize: 18, color: 'white', fontFamily: colors.fontFamily,}}>{'>'}</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <View>
                <Text style={{fontFamily: colors.fontFamily, fontSize:20}}>Kategorilerin</Text>
                {categories.map((item) => (
                    <View key={item.id} style={styles.card}>
                        <Text style={{fontSize: 18, flex:1}}>{item.icon}   {item.name}</Text>
                        <View>
                            <TouchableOpacity onPress={() => deleteCat(item.id)}> 
                                <MaterialIcons name="delete" size={24} color="red" />
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
            </View>
            <View>
                <Text style={{fontFamily: colors.fontFamily, fontSize:20, marginTop: 15}}>Hesap</Text>
                <TouchableOpacity style={styles.card} onPress={goChangePassword}>
                    <Text>Şifreyi Değiştir</Text>
                    <MaterialIcons name="password" size={24} color="black" />
                </TouchableOpacity>
                <TouchableOpacity onPress={exit} style={styles.card}>
                    <Text>Çıkış Yap</Text>
                    <Ionicons name="exit-outline" size={24} color="red" />
                </TouchableOpacity>
            </View>
        </ScrollView>
    )
}