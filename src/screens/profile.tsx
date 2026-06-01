import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { logOut } from "../store/reducer/authReducer";
import { notify } from "../utils/notificationService";

const Profile = () => {
    const userDetails = useSelector((state: any) => state.auth);
    const dispatch = useDispatch();

    const handleLogout = () => {
        Alert.alert("Logout", "Are you sure you want to log out?", [
            { text: "No", style: "cancel" },
            {
                text: "Yes",
                style: "destructive",
                onPress: () => {
                    dispatch(logOut());
                    notify.success('Success', 'Logout successful!.');
                }
            }
        ]);
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.infoCard}>
                <Text style={styles.infoLabel}>Name</Text>
                <Text style={styles.infoValue}>{userDetails?.name || "John Doe"}</Text>

                <Text style={styles.infoLabel}>Email Address</Text>
                <Text style={styles.infoValue}>{userDetails?.email || "user@email.com"}</Text>
            </View>

            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.8}>
                <Text style={styles.logoutText}>Log Out</Text>
            </TouchableOpacity>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f8f9fa",
    },
    contentContainer: {
        padding: 24,
        alignItems: "center",
    },
    infoCard: {
        width: "100%",
        backgroundColor: "#fff",
        padding: 16,
        borderRadius: 12,
        marginBottom: 40,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    infoLabel: {
        fontSize: 12,
        color: "#6c757d",
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },
    infoValue: {
        fontSize: 16,
        color: "#212529",
        fontWeight: "500",
        marginTop: 4,
    },
    logoutButton: {
        width: "100%",
        backgroundColor: "#ff3b30",
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: "center",
    },
    logoutText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
});

export default Profile;