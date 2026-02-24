import { router } from "expo-router"
import { StyleSheet, Text, TouchableOpacity } from "react-native"



export const ButtonCustom = () => {
    return (
        <TouchableOpacity onPress={() => router.navigate('/first-page')} style={styles.container}>
            <Text style={styles.titleButton}>Login</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        height: 52,
        width: '90%',
        backgroundColor: 'blue',
        justifyContent: "center",
        alignItems: 'center',
        borderRadius: 8,
        marginTop: 24
    },
    titleButton: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 600
    }
})