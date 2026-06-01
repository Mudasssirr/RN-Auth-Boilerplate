import { useState } from "react";
import axios from 'axios';
import { Text, View, TextInput, Button, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from '@react-navigation/native';
import { store } from '../store/store';
import { setTokenId, setUserDetails, setLoginUser } from '../store/reducer/authReducer';
import { API_ENDPOINTS } from '../config/apiConfig';
import { notify } from '../utils/notificationService';
import { isValidEmail } from '../utils/validation';

const Login = () => {
    const navigation = useNavigation();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const LoginAPI = async () => {
        try {
            const response = await axios.post(
                API_ENDPOINTS.LOGIN,
                { email, password },
                { headers: { Accept: 'application/json', 'Content-Type': 'application/json' } }
            );
            notify.success('Success', 'Login successful!');

            setEmail("");
            setPassword("");

            store.dispatch(setTokenId(response.data.token));
            store.dispatch(setUserDetails(response.data.user));
            store.dispatch(setLoginUser());

        } catch (error: any) {
            const errorStatus = error.response?.status;
            const errorMessage = error.response?.data?.message || 'Login failed. Please try again.';

            if (errorStatus === 401 || errorMessage === "Please verify your account first") {
                notify.error('Not Verified', 'Please verify your account first.');
                
                navigation.navigate('VerifyOTP', { email: email });
                return;
            }

            notify.error('Error', errorMessage);
        }
    };

    const handleLogin = async () => {
        if (!email || !password) {
            notify.error('Error', 'Please enter both email and password.');
            return;
        }

        if (!isValidEmail(email)) {
            notify.error('Error', 'Please enter a valid email address.');
            return;
        }

        await LoginAPI();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login Screen</Text>
            <TextInput
                style={styles.input}
                placeholder="Email address"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={true}
            />
            <Button title="Log In" onPress={handleLogin} />

            <TouchableOpacity onPress={() => navigation.navigate('Signup')} style={styles.linkContainer}>
                <Text>Don't have an account? <Text style={{ fontWeight: 'bold' }}>Create Account</Text></Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
    input: { height: 45, borderColor: '#ccc', borderWidth: 1, marginBottom: 15, paddingHorizontal: 10, borderRadius: 5 },
    linkContainer: { marginTop: 15, alignItems: 'center' },
});

export default Login;