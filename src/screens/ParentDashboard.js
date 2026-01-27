import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet, Text } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import InfoCard from '../components/InfoCard';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { COLORS, SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const ParentDashboard = React.memo(({ navigation }) => {
    const { user, logout } = useAuth();
    const { getChildById, activities, notices, attendance } = useData();
    const [child, setChild] = useState(null);

    useEffect(() => {
        if (user && user.childId) {
            const childData = getChildById(user.childId);
            setChild(childData);
        }
    }, [user]);

    if (!child) {
        return (
            <ScreenWrapper>
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text>Loading Profile...</Text>
                </View>
            </ScreenWrapper>
        );
    }

    // Get today's attendance
    const today = '2023-10-26'; // Mock date for demo
    const todayAttendance = attendance[today]?.[child.id] || 'Not marked';

    // Get recent activity
    const recentActivity = activities
        .filter(a => a.childId === child.id)
        .sort((a, b) => new Date(b.date) - new Date(a.date))[0];

    return (
        <ScreenWrapper>
            <Header
                title="My Daycare"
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
                {/* Child Summary */}
                <InfoCard style={styles.childCard}>
                    <View style={styles.childHeader}>
                        <View style={styles.avatarPlaceholder}>
                            <Ionicons name="person" size={40} color={COLORS.surface} />
                        </View>
                        <View>
                            <Text style={styles.childName}>{child.name}</Text>
                            <Text style={styles.childDetail}>{child.class} • {child.age}</Text>
                        </View>
                    </View>
                </InfoCard>

                {/* Quick Status */}
                <View style={styles.row}>
                    <InfoCard style={[styles.statusCard, { flex: 1, marginRight: 8 }]}>
                        <Text style={styles.cardLabel}>Attendance</Text>
                        <View style={styles.statusRow}>
                            <Ionicons
                                name={todayAttendance === 'present' ? 'checkmark-circle' : 'time'}
                                size={24}
                                color={todayAttendance === 'present' ? COLORS.success : COLORS.textLight}
                            />
                            <Text style={styles.statusText}>
                                {todayAttendance.charAt(0).toUpperCase() + todayAttendance.slice(1)}
                            </Text>
                        </View>
                    </InfoCard>

                    <InfoCard style={[styles.statusCard, { flex: 1, marginLeft: 8 }]}>
                        <Text style={styles.cardLabel}>Meal Plan</Text>
                        <Text style={styles.statusText}>Standard</Text>
                    </InfoCard>
                </View>

                {/* Recent Activity */}
                <Text style={styles.sectionTitle}>Latest Activity</Text>
                {recentActivity ? (
                    <InfoCard
                        title={recentActivity.title}
                        subtext={recentActivity.time}
                        icon={<Ionicons name="star" size={20} color={COLORS.secondary} />}
                    >
                        <Text style={styles.activityDesc}>{recentActivity.description}</Text>
                    </InfoCard>
                ) : (
                    <Text style={styles.emptyText}>No activities logged yet.</Text>
                )}

                {/* Notices */}
                <Text style={styles.sectionTitle}>Notices</Text>
                {notices.slice(0, 1).map(notice => (
                    <InfoCard
                        key={notice.id}
                        title={notice.title}
                        subtext={notice.date}
                        icon={<Ionicons name="megaphone" size={20} color={COLORS.primary} />}
                    >
                        <Text style={styles.activityDesc}>{notice.message}</Text>
                    </InfoCard>
                ))}

                {/* Enrolled Services (Mocked for now based on child needs) */}
                <Text style={styles.sectionTitle}>Enrolled Services</Text>
                <View style={styles.servicesContainer}>
                    <View style={styles.serviceChip}>
                        <Text style={styles.serviceText}>{child.specialNeeds || 'General Care'}</Text>
                    </View>
                    <View style={styles.serviceChip}>
                        <Text style={styles.serviceText}>Standard Meal Plan</Text>
                    </View>
                </View>

                {/* Emergency Info */}
                <View style={styles.emergencyCard}>
                    <Ionicons name="alert-circle" size={24} color={COLORS.danger} />
                    <View style={{ marginLeft: 12 }}>
                        <Text style={{ fontWeight: 'bold', color: COLORS.danger }}>Emergency Contact</Text>
                        <Text>{child.emergencyContact || 'Not set'}</Text>
                    </View>
                </View>

            </ScrollView>
        </ScreenWrapper>
    );
});

const styles = StyleSheet.create({
    container: {
        padding: SIZES.padding,
    },
    childCard: {
        backgroundColor: COLORS.primary,
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 8,
    },
    childHeader: {
        alignItems: 'center',
        width: '100%',
    },
    avatarPlaceholder: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: COLORS.background, // White bg for contrast
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        borderWidth: 4,
        borderColor: 'rgba(255,255,255,0.3)'
    },
    childName: {
        fontSize: 24, // Larger
        fontWeight: 'bold',
        color: COLORS.surface,
        marginBottom: 4,
    },
    childDetail: {
        color: COLORS.surface,
        opacity: 0.9,
        fontSize: 16,
    },
    row: {
        flexDirection: 'row',
        marginBottom: SIZES.padding,
    },
    statusCard: {
        padding: 12,
        alignItems: 'center',
    },
    cardLabel: {
        fontSize: SIZES.small,
        color: COLORS.textLight,
        marginBottom: 4,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    statusText: {
        fontWeight: 'bold',
        color: COLORS.text,
    },
    sectionTitle: {
        fontSize: SIZES.h3,
        fontWeight: 'bold',
        marginBottom: 8,
        marginTop: 8,
        color: COLORS.text,
    },
    activityDesc: {
        color: COLORS.text,
        marginTop: 4,
    },
    emptyText: {
        color: COLORS.textLight,
        fontStyle: 'italic',
    },
    servicesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 16
    },
    serviceChip: {
        backgroundColor: COLORS.secondary + '20', // Light opacity
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: COLORS.secondary
    },
    serviceText: {
        color: COLORS.secondary,
        fontWeight: 'bold',
        fontSize: 12
    },
    emergencyCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#FFF0F0',
        borderRadius: 12,
        marginBottom: 24,
        borderLeftWidth: 4,
        borderLeftColor: COLORS.danger
    }
});

export default ParentDashboard;
