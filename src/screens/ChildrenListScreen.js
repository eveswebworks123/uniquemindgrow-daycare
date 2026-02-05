import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { FlashList } from "@shopify/flash-list";
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import { useData } from '../context/DataContext';
import { COLORS, SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';

const ChildrenListScreen = ({ navigation }) => {
    const { childrenData } = useData();

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('ChildProfile', { childId: item.id })}
        >
            <View style={styles.avatar}>
                <Image
                    style={styles.avatarImage}
                    source={item.photo || 'https://via.placeholder.com/150'}
                    placeholder={require('../../assets/icon.png')}
                    contentFit="cover"
                    transition={500}
                />
            </View>
            <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.detail}>{item.class}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
        </TouchableOpacity>
    );

    return (
        <ScreenWrapper>
            <Header title="All Children" />
            <FlashList
                data={childrenData}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
                estimatedItemSize={70}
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
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        padding: 12,
        borderRadius: SIZES.radius,
        marginBottom: 8,
        elevation: 2,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.primary,
        overflow: 'hidden',
        marginRight: 12,
    },
    avatarImage: {
        width: '100%',
        height: '100%',
    },
    info: {
        flex: 1,
    },
    name: {
        fontSize: SIZES.body,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    detail: {
        fontSize: SIZES.small,
        color: COLORS.textLight,
    }
});

export default ChildrenListScreen;
