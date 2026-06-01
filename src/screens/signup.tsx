import { useState } from "react";
import axios from 'axios';
import { Text, View, TextInput, Button, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from '@react-navigation/native';
import { API_ENDPOINTS } from '../config/apiConfig';
import { notify } from '../utils/notificationService';
import { isValidEmail } from '../utils/validation';

const Signup = () => {
    const navigation = useNavigation();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const SignupAPI = async () => {
        try {
            const response = await axios.post(
                API_ENDPOINTS.SIGNUP,
                { name, email, password },
                { headers: { Accept: 'application/json', 'Content-Type': 'application/json' } }
            );
            notify.success('Success', 'Signup successful! Please verify your email.');

            setName("");
            setEmail("");
            setPassword("");

            navigation.navigate('VerifyOTP', { email: email });

        } catch (error: any) {
            console.error('Signup failed:', error);
            const errorMessage = error.response?.data?.message || 'Signup failed. Please try again.';

            notify.error('Error', errorMessage);
        }
    };

    const handleSignup = async () => {
        if (!name || !email || !password) {
            notify.error('Error', 'Please enter all fields.');
            return;
        }

        if (!isValidEmail(email)) {
            notify.error('Error', 'Please enter a valid email address.');
            return;
        }

        await SignupAPI();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Signup Screen</Text>

            <TextInput
                style={styles.input}
                placeholder="Name"
                value={name}
                onChangeText={setName}
            />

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

            <Button title="Signup" onPress={handleSignup} />

            <TouchableOpacity
                onPress={() => navigation.navigate('Login')}
                style={styles.linkContainer}
            >
                <Text>
                    Already have an account? <Text style={{ fontWeight: 'bold' }}>Login</Text>
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        height: 45,
        borderColor: '#ccc',
        borderWidth: 1,
        marginBottom: 15,
        paddingHorizontal: 10,
        borderRadius: 5,
    },
    linkContainer: {
        marginTop: 15,
        alignItems: 'center',
    },
});

export default Signup;