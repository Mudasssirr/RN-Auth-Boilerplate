// Android emulator ke liye 10.0.2.2 use karein, iOS/Real device ke liye apni laptop ki IP (e.g., 192.168.1.5)
const BASE_URL = 'http://10.0.2.2:8080/api'; 

export const API_ENDPOINTS = {
    LOGIN: `${BASE_URL}/auth/login`,
    SIGNUP: `${BASE_URL}/auth/signup`,
    RESEND_OTP: `${BASE_URL}/auth/resend-otp`,
    VERIFY_OTP: `${BASE_URL}/auth/verify-otp`,
    USER_PROFILE: `${BASE_URL}/auth/profile`,
};