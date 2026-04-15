import { View, Text, TouchableOpacity, FlatList, ActivityIndicator} from "react-native";
import { colors, styles } from '@/constants/styles'
import { useRouter } from "expo-router";
import { useState, useEffect, useCallback } from "react";
import api from '@/constants/api'
import { useFocusEffect } from "@react-navigation/native";
import { useAuth } from "@/context/AuthContext";


export default function HomeScreen(){
  const [expenses, setExpenses] = useState<[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [balance, setBalance] = useState(0);
  const { accessToken } = useAuth()

  const router = useRouter()

  const goExpenses =  () => {
     router.replace('/(tabs)/expenses')
  }

  const goSummary =() => {
    router.replace('/(tabs)/summary')
  }


  const fetchExpenses = async () => {
      try {
        const response = await api.get('/api/expenses/')
        const data = response.data

        const balance = data.results.reduce((acc: number, item: any) => {
          return item.type === 'income' ? 
          acc + parseFloat(item.amount)
          : acc - parseFloat(item.amount)
        }, 0)

        setExpenses(data.results.sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime()))
        
      }catch {
        setError("Bilgiler alınamadı")
      }finally {
        setLoading(false);
      }
    };
    const fetchBalance = async () => {
      const response = await api.get('/api/expenses/balance/')
      const data = response.data
      setBalance(data.balance)
    }


  useFocusEffect(
    useCallback(() => {
      if (!accessToken){
        setLoading(false)
        return
      }
      fetchExpenses();
      fetchBalance();
    }, [accessToken])
  )

  if (loading) return <ActivityIndicator />
  if (error) return <Text>{error}</Text>

  return(
    <View style={styles.container}>
      <Text style={{fontFamily:colors.fontFamily, fontSize:45, color:colors.third}}>
        Spendly
      </Text>
      <View style={styles.balanceCard}>
        <Text style={{color: 'white', fontSize: 20, fontFamily: colors.fontFamily, marginBottom: 5}}>Bakiye</Text>
        <Text style={{color: 'white', fontSize: 35}}>{balance.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₺</Text>
      </View>
        <TouchableOpacity onPress={goSummary}>
          <View style={styles.summaryCard}>
            <Text style={{color: 'white', fontSize: 35, fontFamily: colors.fontFamily}}>Aylık Özet</Text>
            <Text style={{color: 'white', fontSize: 45}}>{'>'}</Text>
          </View>
        </TouchableOpacity>
      <View>
        <Text style={{color: colors.third, fontSize: 20, fontFamily: colors.fontFamily, marginBottom: 5}}>Hareketler</Text>
      </View>
        <FlatList
        data={expenses.slice(0,5)}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={({item}) => (
          <View style={styles.card}>
            <Text style={{ fontSize: 18, flex: 1 }}>{item.category?.icon}  {item.title}</Text>
            <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ fontSize: 20, fontWeight: 'bold', color : item.type === 'expense' ? colors.danger : colors.success }}>
                    {parseFloat(item.amount).toLocaleString('tr-TR')} ₺
                </Text>
                <Text style={{ fontSize: 15, color: colors.textSecondary }}>
                    {new Date(item.date).toLocaleDateString('tr-TR', { 
                        day: 'numeric', month: 'long', weekday: 'short'
                    })}
                </Text>
            </View>
          </View>
        )}
        ListFooterComponent={
            <TouchableOpacity onPress={goExpenses}>
                <Text style={styles.goButton}>Tümüne Git</Text>
            </TouchableOpacity>
        }
        />
    </View>
  )
}