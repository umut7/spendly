import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage'

const api = axios.create({
    baseURL: 'http://192.168.1.109:8000'
});

api.interceptors.request.use(async (config) => {
    const token = await AsyncStorage.getItem('access')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

api.interceptors.response.use(
    (response) => response,
    async (error) => { 
        if (error.response?.status === 401) {
            const refresh = await AsyncStorage.getItem('refresh')
            if (refresh) {
                const res = await axios.post('http://192.168.1.109:8000/auth/token/refresh/', { refresh })
                await AsyncStorage.setItem('access', res.data.access)
                error.config.headers.Authorization = `Bearer ${res.data.access}`
                return api(error.config)
            }
        }
        return Promise.reject(error)
    }
)


export default api