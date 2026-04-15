import { StyleSheet } from "react-native"
export const colors = {
    primary: '#7B2FBE',
    secondary: '#FF6B35',
    third: '#101d98',
    background: '#F5F5F5',
    cardDark: '#1E1E2D',
    textPrimary: '#1A1A2E',
    textSecondary: '#8A8A9A',
    success: '#22b45f',
    fontFamily: 'Inter',
    danger: '#f90303'
}

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 50,
        paddingHorizontal: 16,
        backgroundColor: colors.background,
    },
    loginContainer: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 32,
        backgroundColor: colors.background
    },
    loginText: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        marginBottom: 8,
        color: 'black',
    },
    loginButton: {
        backgroundColor: '#101d98',
        fontSize: 20,
        margin: 5,
        padding: 5,
        borderRadius: 8,
        alignItems: 'center',
        textAlign: 'center',
        color: 'white'
    },
    title: {
        color: colors.primary,
        fontSize: 65,
        fontFamily: colors.fontFamily,
        marginBottom: 45,
    }, 
    exitButton: {
        backgroundColor: colors.danger,
        textAlign: 'center',
        alignItems: 'center',
        color: 'white',
        padding: 10,
        borderRadius: 10,
        margin: 5,
        marginBottom: 15,
        fontSize: 18
    },
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        fontFamily: colors.fontFamily,
        backgroundColor: '#e5e8e9',
        borderRadius: 15,
        padding: 12,
        marginBottom: 10,
        marginTop: 5,
        color: colors.textPrimary
    },
    goButton: {
        backgroundColor: colors.third,
        textAlign: 'center',
        alignItems: 'center',
        color: 'white',
        padding: 10,
        borderRadius: 10,
        margin: 5,
        marginBottom: 15,
        fontSize: 18,
        fontFamily: colors.fontFamily
    },
    text: {
        color: colors.textPrimary,
        fontSize: 25,
        fontFamily: colors.fontFamily,
        marginBottom: 25,
        textAlign: 'center',
    },
    balanceCard: {
        fontFamily: colors.fontFamily,
        backgroundColor: colors.cardDark,
        borderRadius: 15,
        padding:15,
        marginBottom: 20,
        marginTop: 20,
    },
    summaryCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        fontFamily: colors.fontFamily,
        backgroundColor: colors.cardDark,
        borderRadius: 15,
        padding: 10,
        marginBottom: 8,
        marginTop: 5,
    }, 
    addNum: {
        textAlign: 'center',
        padding: 12,
        fontSize: 56,
        marginBottom: 8,
    },
    catView: {
        marginTop: 15,
        
    },
    profileHeader: {
        backgroundColor: colors.cardDark,
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
    },
    countView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10,
        marginTop: 12,
        width: '100%',
    },
    countCard: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 12,
        padding: 12,
        alignItems: 'center',
        flex: 1,
    },
    countText: {
        color: 'white',
        fontFamily: colors.fontFamily,
        fontSize: 14,
    },
    dateRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        fontFamily: colors.fontFamily,
        backgroundColor: colors.background,
        borderRadius: 15,
        padding: 12,
        marginBottom: 10,
        marginTop: 5,
        color: colors.textPrimary
    }, 
    addText: {
        textAlign: 'center',
        padding: 12,
        fontSize: 40,
        marginTop: 8,
    },
    addCalendar: {
        flexDirection: 'row',
        textAlign: 'center',
        alignContent: 'center',
        alignItems: 'center',
        padding: 22,
    },

})