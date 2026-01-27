import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';
import { COLORS, SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const SettingsScreen = () => {
    const { user, logout } = useAuth();

    const Option = ({ title, icon, color = COLORS.text, onPress }) => (
        <TouchableOpacity style={styles.option} onPress={onPress}>
            <View style={styles.optionLeft}>
                <Ionicons name={icon} size={22} color={color} style={styles.icon} />
                <Text style={[styles.optionText, { color: color }]}>{title}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
        </TouchableOpacity>
    );

    return (
        <ScreenWrapper>
            <Header title="Settings" />
            <View style={styles.container}>
                <View style={styles.profileSection}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{user?.name?.charAt(0)}</Text>
                    </View>
                    <Text style={styles.name}>{user?.name}</Text>
                    <Text style={styles.role}>{user?.role?.toUpperCase()}</Text>
                </View>

                <View style={styles.options}>
                    <Option title="Edit Profile" icon="person-outline" />
                    <Option title="App Info" icon="information-circle-outline" />
                    <Option title="Privacy Policy" icon="lock-closed-outline" />
                    <Option title="Log Out" icon="log-out-outline" color={COLORS.danger} onPress={logout} />
                </View>

                <Text style={styles.version}>Version 1.0.0</Text>
            </View>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: SIZES.padding,
    },
    profileSection: {
        alignItems: 'center',
        marginBottom: 40,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: COLORS.border,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.textLight,
    },
    name: {
        fontSize: SIZES.h2,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    role: {
        fontSize: SIZES.small,
        color: COLORS.textLight,
        marginTop: 4,
    },
    options: {
        backgroundColor: COLORS.surface,
        borderRadius: SIZES.radius,
        overflow: 'hidden',
    },
    option: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.background,
    },
    optionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    icon: {
        marginRight: 12,
    },
    optionText: {
        fontSize: SIZES.body,
        fontWeight: '500',
    },
    version: {
        textAlign: 'center',
        marginTop: 'auto',
        color: COLORS.textLight,
        fontSize: SIZES.small,
    }
});

export default SettingsScreen;
