import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Text, TouchableOpacity } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import { useData } from '../context/DataContext';
import { COLORS, SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const AttendanceScreen = () => {
    const { childrenData, markAttendance, attendance } = useData();
    const today = '2023-10-26'; // Mock date

    const handleMark = (childId, status) => {
        markAttendance(today, childId, status);
    };

    const getStatus = (childId) => {
        return attendance[today]?.[childId] || 'pending';
    };

    const renderItem = ({ item }) => {
        const status = getStatus(item.id);
        return (
            <View style={styles.card}>
                <View>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.detail}>{item.class}</Text>
                </View>
                <View style={styles.actions}>
                    <TouchableOpacity
                        onPress={() => handleMark(item.id, 'present')}
                        style={[styles.btn, status === 'present' && styles.btnPresent]}
                    >
                        <Ionicons name="checkmark" size={20} color={status === 'present' ? COLORS.surface : COLORS.textLight} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => handleMark(item.id, 'absent')}
                        style={[styles.btn, status === 'absent' && styles.btnAbsent]}
                    >
                        <Ionicons name="close" size={20} color={status === 'absent' ? COLORS.surface : COLORS.textLight} />
                    </TouchableOpacity>
                </View>
            </View>
        );
    };

    return (
        <ScreenWrapper>
            <Header title={`Attendance: ${today}`} />
            <FlatList
                data={childrenData}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
            />
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    list: {
        padding: SIZES.padding,
    },
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        padding: 16,
        borderRadius: SIZES.radius,
        marginBottom: 8,
        elevation: 2,
    },
    name: {
        fontSize: SIZES.h3,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    detail: {
        color: COLORS.textLight,
    },
    actions: {
        flexDirection: 'row',
        gap: 8,
    },
    btn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.background,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    btnPresent: {
        backgroundColor: COLORS.success,
        borderColor: COLORS.success,
    },
    btnAbsent: {
        backgroundColor: COLORS.danger,
        borderColor: COLORS.danger,
    }
});

export default AttendanceScreen;
