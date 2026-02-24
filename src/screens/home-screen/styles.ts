import { StyleSheet } from "react-native"

export const styles = StyleSheet.create({
    ViewStyle: {
        flex: 1,
        backgroundColor: '#ffff',
        justifyContent: 'center',
        alignItems: 'center'
    },
    InputStyle: {
        height: 52,
        width: '90%',
        borderWidth: 1,
        borderColor: '#000',
        borderRadius: 8,
        paddingLeft: 12
    },
    titleInput: {
        textAlign: 'left',
        width: '90%',
        marginBottom: 8,
        marginTop: 12
    },
    styleImage: {
        height: 120,
        width: 200,
        marginBottom: 24,
        resizeMode: 'contain'
    }
})