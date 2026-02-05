import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, ActivityIndicator } from 'react-native';
import { FlashList } from "@shopify/flash-list";
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import InfoCard from '../components/InfoCard';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { COLORS, SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const ActivityLogScreen = ({ route }) => {
    const { user, loading: authLoading } = useAuth();
    const { activities } = useData();
    const [data, setData] = useState([]);

    useEffect(() => {
        let targetChildId = user?.childId;
        if (route.params?.childId) {
            targetChildId = route.params.childId;
        }

        if (targetChildId) {
            const filtered = activities.filter(a => a.childId === targetChildId);
            setData(filtered);
        } else if (user?.role === 'staff' || user?.role === 'admin') {
            // Show all activities if staff/admin
            setData(activities);
        }
    }, [user, route.params, activities]);

    const renderItem = ({ item }) => (
        <InfoCard
            title={item.title}
            subtext={`${item.date} • ${item.time}`}
            icon={<Ionicons name="calendar" size={20} color={COLORS.primary} />}
        >
            <Text style={styles.desc}>{item.description}</Text>
            <View style={styles.typeBadge}>
                <Text style={styles.typeText}>{item.type}</Text>
            </View>
        </InfoCard>
    );

    if (authLoading) {
        return (
            <ScreenWrapper>
                <Header title="Daily Activity" />
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color={COLORS.primary} />
                    <Text style={{ marginTop: 10, color: COLORS.textLight }}>Loading records...</Text>
                </View>
            </ScreenWrapper>
        );
    }

    return (
        <ScreenWrapper>
            <Header title="Daily Activity" showBack={!!route.params?.childId} />
            <FlashList
                data={data}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
                estimatedItemSize={120}
                ListEmptyComponent={
                    <View style={{ alignItems: 'center', marginTop: 50, opacity: 0.5 }}>
                        <Text style={{ fontSize: 60, marginBottom: 10 }}>📝</Text>
                        <Text style={{ fontSize: 18, fontWeight: 'bold', color: COLORS.text }}>No activities yet</Text>
                        <Text style={{ color: COLORS.textLight }}>Today's activities will appear here</Text>
                    </View>
                }
            />
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    list: {
        padding: SIZES.padding,
    },
    desc: {
        marginTop: 8,
        color: COLORS.text,
    },
    typeBadge: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: COLORS.background,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    typeText: {
        fontSize: 10,
        color: COLORS.textLight,
        fontWeight: 'bold',
    },
    empty: {
        textAlign: 'center',
        marginTop: 50,
        color: COLORS.textLight,
    }
});

export default ActivityLogScreen;
