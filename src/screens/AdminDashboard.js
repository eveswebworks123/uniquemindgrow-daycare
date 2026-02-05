import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Text, TextInput, Alert } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import InfoCard from '../components/InfoCard';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { COLORS, SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const AdminDashboard = ({ navigation }) => {
    const { logout, user } = useAuth();
    const { childrenData, notices, parents } = useData();
    const [noticeTitle, setNoticeTitle] = useState('');
    const [noticeMsg, setNoticeMsg] = useState('');

    const handlePostNotice = () => {
        if (!noticeTitle || !noticeMsg) {
            Alert.alert('Error', 'Please enter title and message');
            return;
        }
        // Using the new messaging system for broadcast notices
        Alert.alert(
            'Confirm',
            'Post this as a broadcast notice to all parents?',
            [
                { text: 'Cancel' },
                {
                    text: 'Post',
                    onPress: async () => {
                        try {
                            // In a real app, notice might be separate, 
                            // but here we use the specialized messaging system
                            navigation.navigate('Messaging', {
                                receiverId: 'broadcast',
                                initialTitle: noticeTitle,
                                initialMessage: noticeMsg
                            });
                        } catch (err) {
                            Alert.alert('Error', 'Failed to initiate notice');
                        }
                    }
                }
            ]
        );
    };

    return (
        <ScreenWrapper>
            <Header
                title="Admin Console"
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
                    <Text style={styles.welcomeText}>Administrator</Text>
                    <Text style={styles.ownerText}>Owner: Taranpreet Kaur</Text>
                </View>

                <Text style={styles.sectionTitle}>Overview</Text>
                <View style={styles.statsRow}>
                    <InfoCard style={styles.statCard}>
                        <Text style={styles.statValue}>{childrenData.length}</Text>
                        <Text style={styles.statLabel}>Children</Text>
                    </InfoCard>
                    <InfoCard style={styles.statCard}>
                        <Text style={styles.statValue}>{parents.length}</Text>
                        <Text style={styles.statLabel}>Parents</Text>
                    </InfoCard>
                    <InfoCard style={styles.statCard}>
                        <Text style={styles.statValue}>1</Text>
                        <Text style={styles.statLabel}>Admin</Text>
                    </InfoCard>
                </View>

                <Text style={styles.sectionTitle}>Quick Actions</Text>
                <View style={styles.quickGrid}>
                    <CustomButton
                        title="Add Child"
                        type="primary"
                        style={styles.actionBtn}
                        textStyle={{ fontSize: 12 }}
                        onPress={() => navigation.navigate('Children', { screen: 'AddChild' })}
                    />
                    <CustomButton
                        title="Parents"
                        type="secondary"
                        style={styles.actionBtn}
                        textStyle={{ fontSize: 12 }}
                        onPress={() => navigation.navigate('ParentManagement')}
                    />
                    <CustomButton
                        title="Broadcast"
                        type="outline"
                        style={styles.actionBtn}
                        textStyle={{ fontSize: 12 }}
                        onPress={() => navigation.navigate('Messaging', { receiverId: 'broadcast' })}
                    />
                    <CustomButton
                        title="Services"
                        type="outline"
                        style={styles.actionBtn}
                        textStyle={{ fontSize: 12 }}
                        onPress={() => navigation.navigate('Services')}
                    />
                    <CustomButton
                        title="Settings"
                        type="outline"
                        style={styles.actionBtn}
                        textStyle={{ fontSize: 12 }}
                        onPress={() => navigation.navigate('Settings')}
                    />
                </View>

                <Text style={styles.sectionTitle}>Broadcast Notice</Text>
                <View style={styles.formCard}>
                    <TextInput
                        style={styles.input}
                        placeholder="Notice Title"
                        value={noticeTitle}
                        onChangeText={setNoticeTitle}
                    />
                    <TextInput
                        style={[styles.input, styles.textArea]}
                        placeholder="Message content..."
                        value={noticeMsg}
                        onChangeText={setNoticeMsg}
                        multiline
                    />
                    <CustomButton title="Post Notice" onPress={handlePostNotice} />
                </View>

                <Text style={styles.sectionTitle}>Manage</Text>
                <CustomButton
                    title="Add New Child"
                    onPress={() => navigation.navigate('Children', { screen: 'AddChild' })}
                />
                <CustomButton
                    title="View All Children"
                    type="secondary"
                    onPress={() => navigation.navigate('Children')} // Reuses ChildProfile/List flow if implemented properly
                />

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
    sectionTitle: {
        fontSize: SIZES.h3,
        fontWeight: 'bold',
        marginBottom: 16,
        marginTop: 8,
        color: COLORS.text,
    },
    row: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 16,
    },
    statCard: {
        flex: 1,
        alignItems: 'center',
        padding: 16,
    },
    statValue: {
        fontSize: 28,
        fontWeight: 'bold',
        color: COLORS.primary,
    },
    statLabel: {
        color: COLORS.textLight,
    },
    formCard: {
        backgroundColor: COLORS.surface,
        padding: 16,
        borderRadius: SIZES.radius,
        elevation: 2,
        marginBottom: 16,
    },
    input: {
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
    },
    textArea: {
        height: 80,
        textAlignVertical: 'top',
    },
    ownerText: {
        color: COLORS.textLight,
        marginTop: 4,
        fontStyle: 'italic',
        fontWeight: 'bold',
        fontSize: 16
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
        gap: 8
    },
    quickGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 20
    },
    actionBtn: {
        width: '48%', // Approx 2 columns
        marginBottom: 0
    }
});

export default AdminDashboard;
