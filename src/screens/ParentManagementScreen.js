import React, { useState } from 'react';
import { View, StyleSheet, Text, TextInput, Alert, TouchableOpacity } from 'react-native';
import { FlashList } from "@shopify/flash-list";
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import InfoCard from '../components/InfoCard';
import { useData } from '../context/DataContext';
import { COLORS, SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const ParentManagementScreen = ({ navigation }) => {
    const { parents, deleteUser } = useData();
    const [searchQuery, setSearchQuery] = useState('');

    const filteredParents = parents.filter(p =>
        p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.email?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleDeleteParent = (id, name) => {
        Alert.alert(
            'Delete Parent',
            `Are you sure you want to delete ${name}? This action only removes the database record.`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await deleteUser(id);
                            Alert.alert('Success', 'Parent record removed');
                        } catch (err) {
                            Alert.alert('Error', 'Failed to delete parent');
                        }
                    }
                }
            ]
        );
    };

    const renderParentItem = ({ item }) => (
        <InfoCard style={styles.parentCard}>
            <View style={styles.cardContent}>
                <View style={styles.info}>
                    <Text style={styles.name}>{item.name || 'No Name'}</Text>
                    <Text style={styles.email}>{item.email}</Text>
                </View>
                <View style={styles.actions}>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Messaging', { receiverId: item.id, name: item.name })}
                        style={styles.actionIcon}
                    >
                        <Ionicons name="mail-outline" size={24} color={COLORS.primary} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => handleDeleteParent(item.id, item.name)}
                        style={styles.actionIcon}
                    >
                        <Ionicons name="trash-outline" size={24} color={COLORS.danger} />
                    </TouchableOpacity>
                </View>
            </View>
        </InfoCard>
    );

    return (
        <ScreenWrapper>
            <Header
                title="Manage Parents"
                leftComponent={
                    <Ionicons
                        name="arrow-back"
                        size={24}
                        color={COLORS.text}
                        onPress={() => navigation.goBack()}
                    />
                }
            />
            <View style={styles.container}>
                <View style={styles.searchBar}>
                    <Ionicons name="search" size={20} color={COLORS.textLight} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search parents by name or email..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>

                <FlashList
                    data={filteredParents}
                    renderItem={renderParentItem}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.list}
                    estimatedItemSize={100}
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>No parents found.</Text>
                    }
                />
            </View>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: SIZES.padding,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        paddingHorizontal: 15,
        borderRadius: 10,
        height: 50,
        marginBottom: 20,
        elevation: 2,
    },
    searchInput: {
        flex: 1,
        marginLeft: 10,
    },
    list: {
        paddingBottom: 20,
    },
    parentCard: {
        marginBottom: 12,
        padding: 16,
    },
    cardContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    info: {
        flex: 1,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    email: {
        color: COLORS.textLight,
        marginTop: 2,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionIcon: {
        marginLeft: 15,
        padding: 5,
    },
    emptyText: {
        textAlign: 'center',
        color: COLORS.textLight,
        marginTop: 40,
    }
});

export default ParentManagementScreen;
