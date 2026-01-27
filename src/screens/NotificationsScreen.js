import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import InfoCard from '../components/InfoCard';
import { useData } from '../context/DataContext';
import { COLORS, SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const NotificationsScreen = () => {
    const { notices } = useData();

    const renderItem = ({ item }) => (
        <InfoCard
            title={item.title}
            subtext={item.date}
            icon={<Ionicons name="notifications" size={24} color={COLORS.secondary} />}
        >
            <Text style={styles.msg}>{item.message}</Text>
        </InfoCard>
    );

    return (
        <ScreenWrapper>
            <Header title="Notifications" />
            <FlatList
                data={notices}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <View style={{ alignItems: 'center', marginTop: 100, opacity: 0.5 }}>
                        <Text style={{ fontSize: 60, marginBottom: 10 }}>🔔</Text>
                        <Text style={{ fontSize: 18, fontWeight: 'bold', color: COLORS.text }}>No notifications</Text>
                        <Text style={{ color: COLORS.textLight }}>You're all caught up!</Text>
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
    msg: {
        marginTop: 8,
        color: COLORS.text,
        fontSize: SIZES.body,
    },
    empty: {
        textAlign: 'center',
        marginTop: 50,
        color: COLORS.textLight,
    }
});

export default NotificationsScreen;
