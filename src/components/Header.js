import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const Header = ({ title, showBack = false, rightComponent }) => {
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            {showBack ? (
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.text} />
                </TouchableOpacity>
            ) : (
                <Image
                    source={require('../../assets/logo.png')}
                    style={styles.logo}
                    resizeMode="contain"
                />
            )}

            <Text style={[styles.title, showBack && styles.titleCentered]}>{title}</Text>

            <View style={styles.right}>
                {rightComponent}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SIZES.padding,
        paddingVertical: 12,
        backgroundColor: COLORS.surface,
        ...SHADOWS.light,
        zIndex: 100,
    },
    backButton: {
        padding: 8,
        marginRight: 8,
    },
    logo: {
        width: 32,
        height: 32,
        marginRight: 12,
    },
    title: {
        fontSize: SIZES.h2,
        fontWeight: 'bold',
        color: COLORS.primary,
        flex: 1,
    },
    titleCentered: {
        textAlign: 'left', // Keep left aligned for consistency or center if desired
    },
    right: {
        flexDirection: 'row',
    },
});

export default Header;
