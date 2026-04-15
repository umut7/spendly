import { View, Text, FlatList, KeyboardAvoidingView, Platform, TextInput, TouchableOpacity, Alert } from "react-native";
import { styles, colors } from '@/constants/styles'
import {  useCallback, useState } from "react";
import api from '@/constants/api'
import {Calendar} from 'react-native-calendars';
import { useRouter, useFocusEffect } from "expo-router";
import { Modal } from 'react-native'
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function AddScreen(){

    const [title, setTitle] = useState<string>('');
    const [amount, setAmount] = useState<string>('');
    const [type, setType] = useState<string>('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0])
    const [category, setCategory] = useState<string>('');
    const [categories, setCategories] = useState<any[]>([])
    const [open, setOpen] = useState(false);
    const [items, setItems] = useState<{label: string, value: string, icon: string}[]>([])
    const [showCalendar, setShowCalendar] = useState(false)
    const itemsWithAdd = [...items, { label: '+ Ekle', value: 'add', icon: '' }]
    const router = useRouter()

    const addExpense = async () => {
        try{
            await api.post('/api/expenses/', {
                title,
                amount : parseFloat(amount),
                type,
                date,
                category_id : category
            })
            Alert.alert("Başarıyla oluştu")
            router.replace('/(tabs)/expenses')
        } catch{
            Alert.alert("Hata oluştu")
        }
        setTitle("");
        setAmount("");
        setType("");
        setDate(new Date().toISOString().split('T')[0])
    }

    const fetchCategories = async () => {
            const response = await api.get('/api/categories/')
            setCategories(response.data)
            setItems(response.data.map((cat: any) => ({
                label: `${cat.name}`,
                value: cat.id.toString(),
                icon: cat.icon
            })))
        }

    useFocusEffect(
        useCallback(() => {
            fetchCategories()
        }, [])
    )


    return(
        <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={{ flex: 1, backgroundColor: colors.background }}>
            <View style={styles.container}>
                <Text style={styles.text}>Yeni Hareket Ekle</Text>

                <View style={{ flexDirection: 'row', gap: 10, marginBottom: 10,marginTop:15}}>
                    <TouchableOpacity
                        onPress={() => setType(type === 'income' ? '' : 'income')}
                        style={{ 
                            flex: 1, padding: 10, borderRadius: 8, 
                            backgroundColor: type === 'income' ? colors.success : '#e5e8e9'
                        }}>
                        <Text style={{ textAlign: 'center', color: type === 'income' ? 'white' : 'black' }}>Gelir</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => setType(type === 'expense' ? '' : 'expense')}
                        style={{ 
                            flex: 1, padding: 10, borderRadius: 8,
                            backgroundColor: type === 'expense' ? colors.danger : '#e5e8e9'
                        }}>
                        <Text style={{ textAlign: 'center', color: type === 'expense' ? 'white' : 'black' }}>Gider</Text>
                    </TouchableOpacity>
                    
                </View>
                <TextInput
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
                style={styles.addNum}
                placeholder="0 ₺"/>
                <TextInput
                value={title}
                onChangeText={(text) => setTitle(text)}
                style={styles.addText}
                placeholder="Başlık"/>
                <View style={styles.addCalendar}> 
                    <FontAwesome name="calendar" size={30} color="black" style={{marginRight: 19}}/>
                    <TouchableOpacity onPress={() => setShowCalendar(true)} style={{ padding: 12, backgroundColor: colors.background, borderRadius: 8, marginBottom: 10, width:'100%' }}>
                        <Text style={{fontSize: 18}}>
                            {new Date(date).toLocaleDateString('tr-TR', { 
                                weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' 
                            })}
                        </Text>
                    </TouchableOpacity>

                    <Modal visible={showCalendar} transparent animationType="slide">
                        <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' }}>
                            <Calendar
                                onDayPress={day => {
                                    setDate(day.dateString)
                                    setShowCalendar(false)
                                }}
                            />
                            <TouchableOpacity onPress={() => setShowCalendar(false)}>
                                <Text style={{ textAlign: 'center', padding: 15, backgroundColor: 'white', marginBottom: 10}}>Kapat</Text>
                            </TouchableOpacity>
                        </View>
                    </Modal>
                </View>
                <View style={{marginTop: 15}}>
                    <Text style={{color: colors.third, fontSize: 20, fontFamily: colors.fontFamily, marginBottom: 5}}>Kategori</Text>
                    <FlatList
                        data={itemsWithAdd}
                        numColumns={3}
                        keyExtractor={(item) => item.value}
                        renderItem={({ item }) => {
                            if (item.value === 'add') {
                                return (
                                    <View style={{alignContent: 'center', alignItems: 'center'}} >
                                        <TouchableOpacity  onPress={() => router.push('/add-category')}
                                    style={{ 
                                        flex: 1, 
                                        margin: 4, 
                                        padding: 10, 
                                        alignItems: 'center',
                                        alignContent: 'center',
                                        borderRadius: 8,
                                        backgroundColor: category === item.value ? colors.primary : '#e5e8e9'
                                    }}
                                    >
                                        <Text style={{fontSize:20, fontFamily:colors.fontFamily}}>Kategori</Text>
                                        <Text style={{fontSize:20, fontFamily:colors.fontFamily}}>Ekle</Text>
                                    </TouchableOpacity>    
                                    </View>
                                )
                            }
                            return (
                                <TouchableOpacity 
                                    onPress={() => setCategory(item.value)}
                                    style={{ 
                                        flex: 1, 
                                        margin: 4, 
                                        padding: 10, 
                                        alignItems: 'center',
                                        borderRadius: 8,
                                        backgroundColor: category === item.value ? colors.primary : '#e5e8e9'
                                    }}>
                                    <Text style={{ fontSize: 24, marginBottom:10 }}>{item.icon}</Text>
                                    <Text style={{ fontSize: 18, fontFamily:colors.fontFamily, color: category === item.value ? 'white' : 'black' }}>{item.label}</Text>
                                </TouchableOpacity>
                            )
                        }}

                    />
                </View>
                <TouchableOpacity onPress={addExpense} style={{marginTop:8}}>
                    <Text style={styles.goButton}>Ekle</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    )
}