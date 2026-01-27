import React from 'react';
import { View, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import InfoCard from '../components/InfoCard';
import { useAuth } from '../context/AuthContext';
import { COLORS, SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const StaffDashboard = ({ navigation }) => {
    const { logout, user } = useAuth();

    const ActionButton = ({ title, icon, color, onPress }) => (
        <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: color }]}
            onPress={onPress}
        >
            <Ionicons name={icon} size={32} color={COLORS.surface} />
            <Text style={styles.actionText}>{title}</Text>
        </TouchableOpacity>
    );

    return (
        <ScreenWrapper>
            <Header
                title="Staff Portal"
                rightComponent={
                    <Ionicons
                        name="log-out-outline"
                        size={24}
                        color={COLORS.danger}
                        onPress={logout}
                    />
                }
            />
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.welcome}>
                    <Text style={styles.welcomeText}>Hello, {user?.name}</Text>
                    <Text style={styles.date}>{new Date().toDateString()}</Text>
                </View>

                <Text style={styles.sectionTitle}>Quick Actions</Text>
                <View style={styles.grid}>
                    <ActionButton
                        title="Attendance"
                        icon="checkbox"
                        color={COLORS.primary}
                        onPress={() => navigation.navigate('Attendance')}
                    />
                    <ActionButton
                        title="Activity Log"
                        icon="create"
                        color={COLORS.secondary}
                        onPress={() => navigation.navigate('Activity')} // Goes to ActivityLog generic or specific adder? 
                    // Ideally we need an "Add Activity" screen. For now reusing generic log or a placeholder.
                    // Let's assume the ActivityLogScreen is just for viewing, we might need a modal to add.
                    // For this scope, I'll navigate to ActivityLog but maybe add a "+" button there.
                    />
                </View>

                <Text style={styles.sectionTitle}>Overview</Text>
                <InfoCard title="Total Children">
                    <Text style={styles.statValue}>24</Text>
                    <Text style={styles.statLabel}>Registered</Text>
                </InfoCard>

                <InfoCard title="Present Today">
                    <Text style={styles.statValue}>18</Text>
                    <Text style={styles.statLabel}>Checked In</Text>
                </InfoCard>

            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: SIZES.padding,
    },
    welcome: {
        marginBottom: 24,
    },
    welcomeText: {
        fontSize: SIZES.h1,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    date: {
        fontSize: SIZES.body,
        color: COLORS.textLight,
    },
    sectionTitle: {
        fontSize: SIZES.h3,
        fontWeight: 'bold',
        marginBottom: 16,
        color: COLORS.text,
    },
    grid: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 24,
    },
    actionBtn: {
        flex: 1,
        padding: 24,
        borderRadius: SIZES.radius,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 4,
    },
    actionText: {
        marginTop: 8,
        color: COLORS.surface,
        fontWeight: 'bold',
        fontSize: SIZES.body,
    },
    statValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: COLORS.primary,
    },
    statLabel: {
        color: COLORS.textLight,
    }
});

export default StaffDashboard;
