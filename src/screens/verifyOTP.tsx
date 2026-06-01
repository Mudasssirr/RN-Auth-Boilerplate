import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, Button, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native'; 
import { API_ENDPOINTS } from '../config/apiConfig';
import { notify } from '../utils/notificationService';

const VerifyOTP = () => {
    const navigation = useNavigation();
    const route = useRoute();
    
    const { email } = (route.params as { email: string }) || { email: '' }; 

    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const inputRefs = useRef<any>([]);

    const [timer, setTimer] = useState(60);
    const [canResend, setCanResend] = useState(false);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        
        if (timer > 0 && !canResend) {
            interval = setInterval(() => {
                setTimer((prevTime) => prevTime - 1);
            }, 1000);
        } else if (timer === 0) {
            setCanResend(true);
        }

        return () => clearInterval(interval);
    }, [timer, canResend]);

    // Format Timer (00:00)
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    const handleChangeText = (text: string, index: number) => {
        const newOtp = [...otp];
        newOtp[index] = text.slice(-1);
        setOtp(newOtp);

        if (text && index < 5) {
            inputRefs.current[index + 1].focus();
        }
    };

    const verifyOTP = async (fullOtp: string) => {
        try {
            const response = await fetch(API_ENDPOINTS.VERIFY_OTP, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, otp: fullOtp }),
            });

            if (response.ok) {
                notify.success('Success', 'OTP verified successfully! Please Login to continue.');
                navigation.navigate('Login' as never); 
            } else {
                const errorData = await response.json();
                notify.error('Error', errorData.message || 'OTP verification failed. Please try again.');
            }
        } catch (error) {
            console.error('OTP verification error:', error);
            notify.error('Error', 'An error occurred while verifying OTP. Please try again.');
        }
    };

    const handleVerify = async () => {
        const fullOtp = otp.join('');
        if (fullOtp.length < 6) {
            notify.error('Error', 'Please enter the complete OTP.');
            return;
        }
        
        if (!email) {
            notify.error('Error', 'Email missing. Please try signing up again.');
            return;
        }

        await verifyOTP(fullOtp);
    };

    const resendOTP = async () => {
        if (!canResend) return;

        try {
            const response = await fetch(API_ENDPOINTS.RESEND_OTP || 'YOUR_RESEND_API_URL', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });

            if (response.ok) {
                notify.success('Success', 'A new OTP has been sent to your email.');
                
                setTimer(60);
                setCanResend(false);
            } else {
                const errorData = await response.json();
                notify.error('Error', errorData.message || 'Failed to resend OTP. Try again.');
            }
        } catch (error) {
            console.error('Resend OTP error:', error);
            notify.error('Error', 'Network error. Please try again later.');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Enter 6-Digit OTP</Text>
            <Text style={styles.subtitle}>Sent to: {email}</Text> 

            <View style={styles.otpContainer}>
                {otp.map((digit, index) => (
                    <TextInput
                        key={index}
                        style={styles.otpInput}
                        keyboardType="number-pad"
                        maxLength={1}
                        value={digit}
                        onChangeText={(text) => handleChangeText(text, index)}
                        onKeyPress={(e) => handleKeyPress(e, index)}
                        ref={(ref) => (inputRefs.current[index] = ref)}
                        textAlign="center"
                    />
                ))}
            </View>

            <Button title="Verify OTP" onPress={handleVerify} disabled={otp.includes('')} />

            <TouchableOpacity 
                onPress={resendOTP} 
                style={[styles.linkContainer, !canResend && styles.disabledLink]}
                disabled={!canResend}
            >
                <Text style={!canResend ? styles.disabledText : styles.activeText}>
                    {canResend ? (
                        <Text>Didn't receive the code? <Text style={{fontWeight: 'bold'}}>Resend OTP</Text></Text>
                    ) : (
                        <Text>Resend OTP in <Text style={{fontWeight: 'bold'}}>{formatTime(timer)}</Text></Text>
                    )}
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
    title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center' },
    subtitle: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 30, marginTop: 5 },
    otpContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
    otpInput: { width: 45, height: 50, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, fontSize: 20, backgroundColor: '#f9f9f9' },
    linkContainer: { marginTop: 25, alignItems: 'center' },
    disabledLink: { opacity: 0.6 },
    activeText: { color: '#000' },
    disabledText: { color: '#888' }
});

export default VerifyOTP;