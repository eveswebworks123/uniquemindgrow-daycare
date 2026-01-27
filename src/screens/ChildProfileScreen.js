import React, { useEffect, useState } from 'react';
import { View, ScrollView, StyleSheet, Text } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import InfoCard from '../components/InfoCard';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { COLORS, SIZES } from '../constants/theme';

const ChildProfileScreen = ({ route }) => {
    const { user } = useAuth();
    const { getChildById } = useData();
    const [child, setChild] = useState(null);

    useEffect(() => {
        // If Admin/Staff passed a child ID via route params
        if (route.params?.childId) {
            setChild(getChildById(route.params.childId));
        } else if (user && user.childId) {
            // If Parent logged in
            setChild(getChildById(user.childId));
        }
    }, [user, route.params]);

    if (!child) return <ScreenWrapper><Text style={{ padding: 20 }}>Loading Profile...</Text></ScreenWrapper>;

    return (
        <ScreenWrapper>
            <Header title="Child Profile" showBack={!!route.params?.childId} />
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.profileHeader}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{child.name.charAt(0)}</Text>
                    </View>
                    <Text style={styles.name}>{child.name}</Text>
                    <Text style={styles.details}>{child.age} • {child.class}</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Medical Information</Text>
                    <InfoCard>
                        <Text style={styles.label}>Medical Notes</Text>
                        <Text style={styles.value}>{child.medicalNotes}</Text>
                    </InfoCard>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Emergency Contact</Text>
                    <InfoCard>
                        <Text style={styles.label}>Contact</Text>
                        <Text style={styles.value}>{child.emergencyContact}</Text>
                    </InfoCard>
                </View>

            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: SIZES.padding,
    },
    profileHeader: {
        alignItems: 'center',
        marginBottom: 24,
        backgroundColor: COLORS.surface,
        padding: 20,
        borderRadius: SIZES.radius,
        elevation: 2,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: COLORS.secondary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    avatarText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    name: {
        fontSize: SIZES.h1,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    details: {
        fontSize: SIZES.body,
        color: COLORS.textLight,
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: SIZES.h3,
        fontWeight: 'bold',
        marginBottom: 10,
        color: COLORS.primary,
    },
    label: {
        fontSize: SIZES.small,
        color: COLORS.textLight,
        marginBottom: 4,
    },
    value: {
        fontSize: SIZES.body,
        color: COLORS.text,
    },
});

export default ChildProfileScreen;
