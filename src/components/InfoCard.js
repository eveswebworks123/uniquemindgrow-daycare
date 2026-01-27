import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const InfoCard = ({ title, value, subtext, icon, children, style }) => {
    return (
        <View style={[styles.container, style]}>
            {title && (
                <View style={styles.header}>
                    <Text style={styles.title}>{title}</Text>
                    {icon}
                </View>
            )}
            {value && <Text style={styles.value}>{value}</Text>}
            {subtext && <Text style={styles.subtext}>{subtext}</Text>}
            {children}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.surface,
        padding: SIZES.padding,
        borderRadius: SIZES.radius,
        marginBottom: SIZES.padding,
        ...SHADOWS.light,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    title: {
        fontSize: SIZES.body,
        fontWeight: '600',
        color: COLORS.textLight,
    },
    value: {
        fontSize: SIZES.h2,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 4,
    },
    subtext: {
        fontSize: SIZES.small,
        color: COLORS.textLight,
    },
});

export default InfoCard;
