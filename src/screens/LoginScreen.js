import React, { useState } from 'react';
import { View, StyleSheet, Image, Text, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useAuth } from '../context/AuthContext';
import ScreenWrapper from '../components/ScreenWrapper';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { COLORS, SIZES, FONTS } from '../constants/theme';

const LoginScreen = React.memo(() => {
    const { login, register, error } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState(''); // New for signup
    const [isRegistering, setIsRegistering] = useState(false); // Toggle state
    const [loading, setLoading] = useState(false);
    const [localError, setLocalError] = useState('');

    const handleAuth = async () => {
        setLocalError('');
        if (!email || !password || (isRegistering && !name)) {
            setLocalError('Please fill in all fields.');
            return;
        }

        setLoading(true);
        // Simulate network delay for realistic feel
        setTimeout(async () => {
            let result;
            if (isRegistering) {
                // Register as parent by default
                result = await register(email, password, 'parent', name);
            } else {
                result = await login(email, password);
            }

            setLoading(false);
            if (!result.success) {
                setLocalError(result.msg);
            }
        }, 1000);
    };

    const autofill = (role) => {
        if (role === 'parent') {
            setEmail('parent@test.com');
            setPassword('password');
        } else if (role === 'staff') {
            setEmail('staff@test.com');
            setPassword('password');
        } else if (role === 'admin') {
            setEmail('Taranpreet-Kaur@uniquemindgrow.ca'); // Auto-generated email format
            setPassword('TrnP!Kaur$2026');
        }
    };

    return (
        <ScreenWrapper>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.logoContainer}>
                        <Image
                            source={require('../../assets/logo.png')}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                        <Text style={styles.appName}>Unique MindGrow Daycare</Text>
                        <Text style={styles.tagline}>Nurturing Minds, Growing Futures</Text>
                    </View>

                    <View style={styles.formContainer}>
                        <Text style={styles.header}>{isRegistering ? 'Create Account' : 'Welcome Back!'}</Text>

                        {(error || localError) ? (
                            <View style={styles.errorContainer}>
                                <Text style={styles.errorText}>{localError || error}</Text>
                            </View>
                        ) : null}

                        {isRegistering && (
                            <CustomInput
                                label="Full Name"
                                placeholder="Enter your full name"
                                value={name}
                                onChangeText={setName}
                            />
                        )}

                        <CustomInput
                            label="Email"
                            placeholder="Enter your email"
                            value={email}
                            onChangeText={setEmail}
                        />
                        <CustomInput
                            label="Password"
                            placeholder="Enter your password"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />

                        <CustomButton
                            title={isRegistering ? "Sign Up" : "Log In"}
                            onPress={handleAuth}
                            loading={loading}
                        />

                        <CustomButton
                            title={isRegistering ? "Already have an account? Login" : "New here? Create Account"}
                            type="secondary"
                            onPress={() => {
                                setIsRegistering(!isRegistering);
                                setLocalError('');
                            }}
                        />

                        <View style={styles.demoSection}>
                            <Text style={styles.demoTitle}>Quick Login (Demo Only)</Text>
                            <View style={styles.demoButtons}>
                                <Text onPress={() => autofill('parent')} style={styles.demoLink}>Parent</Text>
                                <Text onPress={() => autofill('staff')} style={styles.demoLink}>Staff</Text>
                                <Text onPress={() => autofill('admin')} style={styles.demoLink}>Admin</Text>
                            </View>

                            <CustomButton
                                title="Run Setup (Create Admin & Data)"
                                type="secondary"
                                onPress={async () => {
                                    setLoading(true);
                                    const { seedDatabase } = require('../utils/seedData');
                                    const result = await seedDatabase();
                                    setLoading(false);
                                    alert(result.message);
                                }}
                                style={{ marginTop: 20, backgroundColor: '#f0f0f0' }}
                                textStyle={{ color: '#666', fontSize: 12 }}
                            />
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </ScreenWrapper>
    );
});

const styles = StyleSheet.create({
    scrollContent: {
        flexGrow: 1,
        padding: SIZES.padding,
        justifyContent: 'center',
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: 40,
    },
    logo: {
        width: 120,
        height: 120,
        marginBottom: 16,
        borderRadius: 60, // Circular logo if possible
    },
    appName: {
        fontSize: SIZES.h1,
        fontWeight: 'bold',
        color: COLORS.primary,
        textAlign: 'center',
        marginBottom: 8,
    },
    tagline: {
        fontSize: SIZES.body,
        color: COLORS.textLight,
        fontStyle: 'italic',
    },
    formContainer: {
        backgroundColor: COLORS.surface,
        padding: SIZES.padding,
        borderRadius: SIZES.radius,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    header: {
        fontSize: SIZES.h2,
        fontWeight: 'bold',
        marginBottom: 20,
        color: COLORS.text,
        textAlign: 'center',
    },
    errorContainer: {
        backgroundColor: '#FFEBEE',
        padding: 10,
        borderRadius: 8,
        marginBottom: 16,
    },
    errorText: {
        color: COLORS.danger,
        textAlign: 'center',
    },
    demoSection: {
        marginTop: 20,
        alignItems: 'center',
    },
    demoTitle: {
        fontSize: SIZES.small,
        color: COLORS.textLight,
        marginBottom: 8,
    },
    demoButtons: {
        flexDirection: 'row',
        gap: 16,
    },
    demoLink: {
        color: COLORS.primary,
        fontWeight: '600',
        padding: 5,
        marginHorizontal: 10,
    },
});

export default LoginScreen;
