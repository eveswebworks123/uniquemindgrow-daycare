import React from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import { COLORS, SIZES, FONTS } from '../constants/theme';

const CustomInput = ({ label, value, onChangeText, placeholder, secureTextEntry, error }) => {
    return (
        <View style={styles.container}>
            {label && <Text style={styles.label}>{label}</Text>}
            <TextInput
                style={[styles.input, error && styles.inputError]}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={COLORS.placeholder}
                secureTextEntry={secureTextEntry}
            />
            {error && <Text style={styles.error}>{error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: SIZES.padding,
    },
    label: {
        color: COLORS.text,
        marginBottom: 8,
        fontWeight: '500',
    },
    input: {
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: SIZES.radius,
        padding: SIZES.padding,
        fontSize: SIZES.body,
        color: COLORS.text,
    },
    inputError: {
        borderColor: COLORS.danger,
    },
    error: {
        color: COLORS.danger,
        fontSize: SIZES.small,
        marginTop: 4,
    },
});

export default CustomInput;
