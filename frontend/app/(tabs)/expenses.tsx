import { View, Text, FlatList, TouchableOpacity, Alert } from "react-native";
import { styles, colors } from '@/constants/styles'
import React, { useCallback, useEffect, useState } from "react";
import api from "@/constants/api";
import DropDownPicker from "react-native-dropdown-picker";
import { useFocusEffect } from "@react-navigation/native";
import { SwipeListView } from 'react-native-swipe-list-view';
import { useAuth } from "@/context/AuthContext";

export default function ExpenseScreen(){

    const [expenses, setExpenses] = useState<any[]>([]);
    const [error, setError] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<string | null>('');
    const [open, setOpen] = useState(false)
    const [items, setItems] = useState<{label: string, value: string}[]>([])
    const [selectedType, setSelectedType] = useState('')
    const [nextPage, setNextPage] = useState<string | null>(null)
    const { accessToken } = useAuth()

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await api.get('/api/categories/')
                setItems([
                    { label: 'Tüm Kategoriler', value: '' },
                    ...response.data.map((cat: any) => ({
                        label: `${cat.icon} ${cat.name}`,
                        value: cat.id.toString()
                    }))
                ])
            } catch {
                setError("Kategoriler alınamadı")
            }
        };
        fetchCategories();
    }, [])

    const fetchExpenses = async (url = '/api/expenses/') => {
            try {
                const response = await api.get(url)
                const data = response.data
                setExpenses(data.results)
                setNextPage(data.next)
            } catch {
                setError("Bilgiler alınamadı")
            }
    };


    useFocusEffect(
        useCallback(() => {
            if (!accessToken) return 
            fetchExpenses(selectedCategory ? 
                `/api/expenses/?category=${selectedCategory}` :
                '/api/expenses/')
        }, [selectedCategory])  
    )



    const handleDelete = async (id: number) => {
        Alert.alert("Silinsin mi?", "Bu işlem geri alınamaz", [{
            text: 'Sil',
            onPress: async() => {
                try{
                    await api.delete(`/api/expenses/${id}/`)
                    setExpenses(prev => prev.filter((cat: any) => cat.id !== id))
                }catch{
                    Alert.alert("Silinemedi", "", [{
                        text: 'Tamam'
                    }])
                    return
                }
            }
        },
        {
            text: 'İptal'
        }])
        
    }


    if (error) return <Text>{error}</Text>


    return(
        <View style={styles.container} >
            <Text style={styles.text}>Hesap Hareketleri</Text>
            <DropDownPicker
                open={open}
                value={selectedCategory}
                items={items}
                setOpen={setOpen}
                setValue={setSelectedCategory}
                setItems={setItems}
                placeholder="Tüm Kategoriler"
                style={{ marginBottom: 10, borderRadius: 15 }}
            />
            <View style={{ flexDirection: 'row', gap: 10, marginBottom: 10,marginTop:15}}>
                <TouchableOpacity
                    onPress={() => setSelectedType(selectedType === 'income' ? '' : 'income')}
                    style={{ 
                    flex: 1, padding: 10, borderRadius: 8, 
                    backgroundColor: selectedType === 'income' ? colors.success : '#e5e8e9'
                    }}>
                        <Text style={{ textAlign: 'center', color: selectedType === 'income' ? 'white' : 'black' }}>Gelir</Text>
                </TouchableOpacity>
                <TouchableOpacity
                onPress={() => setSelectedType(selectedType === 'expense' ? '' : 'expense')}
                style={{ 
                flex: 1, padding: 10, borderRadius: 8,
                backgroundColor: selectedType === 'expense' ? colors.danger : '#e5e8e9'
                }}>
                    <Text style={{ textAlign: 'center', color: selectedType === 'expense' ? 'white' : 'black' }}>Gider</Text>
                 </TouchableOpacity>                
            </View>
            <View style={{flex: 1}} >
                <SwipeListView
                data={expenses.filter((item: any) => 
                    selectedType ? item.type === selectedType : true
                )}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({item}) => (
                    <View style={styles.card}>
                        <Text style={{ fontSize: 18, flex: 1 }}>{item.category?.icon}  {item.title}</Text>
                        <View style={{ alignItems: 'flex-end' }}>
                            <Text style={{ fontSize: 20, fontWeight: 'bold', color: item.type === 'expense' ? colors.danger : colors.success }}>
                                {parseFloat(item.amount).toLocaleString('tr-TR')} ₺
                            </Text>
                            <Text style={{ fontSize: 12, color: colors.textSecondary }}>
                                {new Date(item.date).toLocaleDateString('tr-TR', { 
                                    day: 'numeric', month: 'long', weekday: 'short'
                                })}
                            </Text>
                        </View>
                    </View>
                )}
               renderHiddenItem={({ item }) => (
                    <View style={{ 
                        flex: 1, 
                        flexDirection: 'row',
                        justifyContent: 'flex-end',  
                        alignItems: 'center',
                        backgroundColor: colors.danger,  
                        borderRadius: 15,  
                        marginVertical: 10,  
                    }}>
                        <TouchableOpacity 
                            onPress={() => handleDelete(item.id)}
                            style={{ padding: 20 }}>
                            <Text style={{ color: 'white' }}>Sil</Text>
                        </TouchableOpacity>
                    </View>
                )}
                rightOpenValue={-75}

                ListFooterComponent={() => {
                    if (nextPage) {
                        return (
                            <TouchableOpacity onPress={() => fetchExpenses(nextPage)}>
                                <Text style={styles.goButton}>Daha fazla yükle</Text>
                            </TouchableOpacity>
                        )
                    }
                    return <Text style={{ textAlign: 'center', color: colors.textSecondary }}>Tüm harcamalar gösterildi</Text>
                }}

                />
                
            </View>  
        </View>
    )
}