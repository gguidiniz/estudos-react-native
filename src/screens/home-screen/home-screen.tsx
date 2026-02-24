import {useState} from 'react'
import {View, Text, TextInput, Image, ScrollView} from 'react-native'
import {styles} from './styles'
import { ButtonCustom } from '@/src/components/button-custom/button-custom'
import LogoReactNative from '../../assets/react-native-logo.png' 

export const Home = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    return (
        <ScrollView>
            <View style={styles.ViewStyle}>
                <Image
                    source={LogoReactNative}
                    style={styles.styleImage}
                />
                <Text style={styles.titleInput}>E-mail:</Text>
                <TextInput
                    style={styles.InputStyle}
                    onChangeText={setEmail}
                    value={email}
                />
                <Text style={styles.titleInput}>Senha:</Text>
                <TextInput
                    style={styles.InputStyle}
                    onChangeText={setPassword}
                    value={password}
                />
                <ButtonCustom/>
            </View>
        </ScrollView>
    )
}