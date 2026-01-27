import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';

const CustomButton = ({ title, onPress, type = 'primary', loading = false, style }) => {
    const isPrimary = type === 'primary';
    return (
        <TouchableOpacity
            style={[
                styles.container,
                isPrimary ? styles.primary : styles.secondary,
                style
            ]}
            onPress={onPress}
            disabled={loading}
        >
            {loading ? (
                <ActivityIndicator color={isPrimary ? COLORS.surface : COLORS.text} />
            ) : (
                <Text style={[styles.text, isPrimary ? styles.textPrimary : styles.textSecondary]}>
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingVertical: SIZES.padding,
        borderRadius: SIZES.radius,
        alignItems: 'center',
        marginBottom: SIZES.padding,
    },
    primary: {
        backgroundColor: COLORS.primary,
    },
    secondary: {
        backgroundColor: COLORS.secondary,
    },
    text: {
        fontSize: SIZES.h3,
        fontWeight: '600',
    },
    textPrimary: {
        color: COLORS.surface,
    },
    textSecondary: {
        color: COLORS.text,
    },
});

export default CustomButton;
