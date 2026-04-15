import api from "@/constants/api";
import { colors, styles } from "@/constants/styles";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { PieChart } from 'react-native-gifted-charts'


export default function summaryPage(){

    const [summary, setSummary] = useState<any>({});
    const [selected, setSelected] = useState<string>('')
    const COLORS = ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c']
    const [balance, setBalance] = useState(0)
    const [income, setIncome] = useState(0)
    const [expense, setExpense] = useState(0)
    const [activeChart, setActiveChart] = useState<'category' | 'balance'>('category')
    const balanceChartData = [
        { value: income, label: 'Gelir', color: colors.success },
        { value: expense, label: 'Gider', color: colors.danger },
    ]
    const now = new Date()
    const currentMonth = now.getMonth() + 1
    const currentYear = now.getFullYear()
    const [month, setMonth] = useState(currentMonth)
    const [year, setYear] = useState(currentYear)
    const isCurrentMonth = year === currentYear && month === currentMonth
    const monthName = new Date(year, month - 1).toLocaleString('tr-TR', { month: 'long' })

    useFocusEffect(
        useCallback(() => {
            const getSummary = async () => {
            const response = await api.get(`/api/expenses/summary/?year=${year}&month=${month}`)
            const data = await response.data
            setSummary(data)
            setIncome(parseFloat(data.income) || 0)
            setExpense(parseFloat(data.expense) || 0)
        };
        const getBalance = async () => {
            const response = await api.get('/api/expenses/balance/')
            const data = await response.data
            setBalance(data.balance)
        }
            getSummary()
            getBalance()
        }, [year, month])
    )


    const chartData = summary.by_category?.map((item: any, index: number) => ({
        value: item.total,
        label: item.category,
        color: COLORS[index % COLORS.length]
    }))

    const topCategory = summary.by_category?.reduce((max: any, item: any) => 
        item.total > max.total ? item : max
    , summary.by_category?.[0])


    return (
        <ScrollView style={styles.container}>
            <Text style={styles.text}>Hesap Özeti</Text>
            <View style={{flexDirection:'row',  gap: 10, marginBottom: 10,marginTop:15}}>
                <TouchableOpacity
                onPress={() => {setActiveChart('category')}}
                style={{ 
                flex: 1, padding: 10, borderRadius: 8, 
                backgroundColor: activeChart === 'category' ? colors.third : '#e5e8e9'
                }}
                >
                    <Text style={{ textAlign: 'center', color: activeChart === 'category' ? 'white' : 'black' }}>Tüm hareketler</Text>
                </TouchableOpacity>
                <TouchableOpacity
                onPress={() => {setActiveChart('balance')}}
                style={{ 
                flex: 1, padding: 10, borderRadius: 8, 
                backgroundColor: activeChart === 'balance' ? colors.third : '#e5e8e9'
                }}
                >
                    <Text style={{ textAlign: 'center', color: activeChart === 'balance' ? 'white' : 'black' }}>Gelir-Gider</Text>
                </TouchableOpacity>
            </View>

            <View>
                {activeChart === 'category' ? (
                    <>
                    <View style={styles.dateRow} >
                        <TouchableOpacity onPress={() => {
                            if(month === 1) {setMonth(12); setYear( year -1)}
                            else {setMonth(month - 1)}
                        }}>
                            <Text style={{fontSize: 30}}>{'<'}</Text>
                        </TouchableOpacity>

                        <Text style={{fontSize: 28}}> {monthName} {year} </Text>

                        <TouchableOpacity onPress={() => {
                            if(month === 12 ){setMonth(1); setYear(year + 1)}
                            else{ setMonth(month +1)} 
                        }} >
                            <Text style={{fontSize: 30}}>{'>'}</Text>
                        </TouchableOpacity>
                        {!isCurrentMonth && (
                            <TouchableOpacity onPress={() => {setMonth(currentMonth); setYear(currentYear)} }> 
                                <Text style={{fontSize: 18}}>Bugüne dön</Text>
                            </TouchableOpacity>
                        )}
                    </View>  

                        
                        {chartData && <PieChart 
                            radius={180} 
                            innerRadius={120} 
                            donut 
                            data={chartData} 
                            onPress={(item: any) => setSelected(item.label)}
                            centerLabelComponent={() => (
                                <View style={{alignItems:'center'}}>
                                    <Text style={{fontWeight: 'bold', fontSize:28, color:colors.third}}>{(income  - expense).toLocaleString('tr-TR')} ₺</Text>
                                </View>
                            )}
                        />}
                        
                        {chartData && (
                            <View style={{ marginTop: 20, gap: 8 }}>
                                {chartData.map((item: any, index: number) => (
                                    <View key={index} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                                        <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: item.color }} />
                                        <Text style={{ flex: 1, fontFamily: colors.fontFamily, fontSize: 15 }}>{item.label}</Text>
                                        <Text style={{ fontFamily: colors.fontFamily, fontSize: 15, fontWeight: 'bold', color: item.color }}>{item.value.toLocaleString('tr-TR')} ₺</Text>
                                    </View>
                                ))}
                            </View>
                        )}
                    </>
                ) : (
                    <> 
                    <PieChart 
                        data={balanceChartData}
                        radius={180} 
                        innerRadius={120} 
                        donut
                        centerLabelComponent={() => ( 
                            <View style={{alignItems:'center'}}>
                                <Text style={{fontWeight: 'bold', fontSize:18, color:colors.success}}>{income.toLocaleString('tr-TR')} ₺ Gelir</Text>
                                <Text style={{fontWeight: 'bold', fontSize:18, color:colors.danger}}>{expense.toLocaleString('tr-TR')} ₺ Gider</Text>
                            </View>
                        )}
                    />
                      
                    </>
                )}
            </View>
        </ScrollView>
    )
}