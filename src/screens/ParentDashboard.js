import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import InfoCard from '../components/InfoCard';
import { Image } from 'expo-image';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { COLORS, SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const ParentDashboard = React.memo(({ navigation }) => {
    const { user, logout } = useAuth();
    const { childrenData, activities, notices, attendance, messages } = useData();
    const [selectedChild, setSelectedChild] = useState(null);

    useEffect(() => {
        // If the parent has children, default to the first one
        if (childrenData.length > 0) {
            setSelectedChild(childrenData[0]);
        }
    }, [childrenData]);

    // Filter messages for this parent
    const myMessages = messages.filter(m =>
        m.receiverId === user.uid || m.type === 'broadcast'
    );

    if (childrenData.length === 0) {
        return (
            <ScreenWrapper>
                <Header title="My Daycare" rightComponent={<Ionicons name="log-out-outline" size={24} color={COLORS.danger} onPress={logout} />} />
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
                    <Ionicons name="happy-outline" size={80} color={COLORS.textLight} />
                    <Text style={{ fontSize: 18, marginTop: 20, textAlign: 'center', color: COLORS.text }}>Welcome! Please contact Admin to link your children to your account.</Text>
                </View>
            </ScreenWrapper>
        );
    }

    if (!selectedChild) {
        return (
            <ScreenWrapper>
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text>Loading Dashboard...</Text>
                </View>
            </ScreenWrapper>
        );
    }

    // Get today's attendance
    const today = new Date().toISOString().split('T')[0];
    const todayAttendance = attendance[today]?.[selectedChild.id] || 'Not marked';

    // Get recent activity
    const recentActivity = activities
        .filter(a => a.childId === selectedChild.id)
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
                {/* Child Mini Switcher (if multiple) */}
                {childrenData.length > 1 && (
                    <View style={styles.switcher}>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                            {childrenData.map(c => (
                                <TouchableOpacity
                                    key={c.id}
                                    onPress={() => setSelectedChild(c)}
                                    style={[styles.switchTab, selectedChild.id === c.id && styles.activeTab]}
                                >
                                    <Text style={[styles.switchText, selectedChild.id === c.id && styles.activeSwitchText]}>{c.name}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                )}

                {/* Child Summary */}
                <InfoCard style={styles.childCard}>
                    <View style={styles.childHeader}>
                        <View style={styles.avatarPlaceholder}>
                            <Image
                                style={styles.avatarImage}
                                source={selectedChild.photo || 'https://via.placeholder.com/150'}
                                placeholder={require('../../assets/icon.png')}
                                contentFit="cover"
                                transition={500}
                            />
                        </View>
                        <View style={{ alignItems: 'center' }}>
                            <Text style={styles.childName}>{selectedChild.name}</Text>
                            <Text style={styles.childDetail}>{selectedChild.class} • {selectedChild.age}</Text>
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

                {/* Messages Inbox */}
                <Text style={styles.sectionTitle}>Messages from Admin</Text>
                {myMessages.length > 0 ? myMessages.slice(0, 3).map(msg => (
                    <InfoCard
                        key={msg.id}
                        title={msg.title}
                        subtext={msg.timestamp?.toDate ? msg.timestamp.toDate().toLocaleDateString() : 'Recent'}
                        icon={<Ionicons name="mail" size={20} color={msg.type === 'broadcast' ? COLORS.primary : COLORS.secondary} />}
                        style={{ borderLeftWidth: 4, borderLeftColor: msg.type === 'broadcast' ? COLORS.primary : COLORS.secondary }}
                    >
                        <Text style={styles.activityDesc}>{msg.message}</Text>
                    </InfoCard>
                )) : (
                    <Text style={styles.emptyText}>No messages yet.</Text>
                )}

                {/* Notices (Legacy or separate system) */}
                {notices.length > 0 && <Text style={styles.sectionTitle}>Old Notices</Text>}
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

                {/* Enrolled Services */}
                <Text style={styles.sectionTitle}>Enrolled Services</Text>
                <View style={styles.servicesContainer}>
                    <View style={styles.serviceChip}>
                        <Text style={styles.serviceText}>{selectedChild.specialNeeds || 'General Care'}</Text>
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
                        <Text>{selectedChild.emergencyContact || 'Not set'}</Text>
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
    switcher: {
        marginBottom: 16,
    },
    switchTab: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: COLORS.surface,
        marginRight: 10,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    activeTab: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    switchText: {
        color: COLORS.textLight,
        fontWeight: 'bold',
    },
    activeSwitchText: {
        color: COLORS.surface,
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
        backgroundColor: COLORS.background,
        overflow: 'hidden',
        marginBottom: 16,
        borderWidth: 4,
        borderColor: 'rgba(255,255,255,0.3)'
    },
    avatarImage: {
        width: '100%',
        height: '100%',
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
