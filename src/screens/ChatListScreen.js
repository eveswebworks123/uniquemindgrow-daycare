import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';
import { db } from '../config/firebase';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { COLORS, SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const ChatListScreen = ({ navigation }) => {
    const { user } = useAuth();
    const [chats, setChats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;

        // Query chats where current user is a participant
        const q = query(
            collection(db, 'chats'),
            where('participants', 'array-contains', user.uid),
            orderBy('updatedAt', 'desc')
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const chatList = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setChats(chatList);
            setLoading(false);
        }, (err) => {
            console.error("Chat List Error:", err);
            setLoading(false);
        });

        return unsubscribe;
    }, [user]);

    const getOtherParticipantName = (chat) => {
        const otherId = chat.participants.find(id => id !== user.uid);
        return chat.userNames?.[otherId] || 'User';
    };

    const renderItem = ({ item }) => (
        <TouchableOpacity
            style={styles.chatCard}
            onPress={() => navigation.navigate('ChatDetails', { chatId: item.id, title: getOtherParticipantName(item) })}
        >
            <View style={styles.avatar}>
                <Ionicons name="person" size={24} color={COLORS.surface} />
            </View>
            <View style={styles.chatInfo}>
                <Text style={styles.chatName}>{getOtherParticipantName(item)}</Text>
                <Text style={styles.lastMsg} numberOfLines={1}>
                    {item.lastMessage || 'Start a conversation'}
                </Text>
            </View>
            <View>
                <Text style={styles.time}>
                    {item.updatedAt?.toDate ? item.updatedAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                </Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <ScreenWrapper>
            <Header title="Messages" />
            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color={COLORS.primary} />
                </View>
            ) : (
                <FlatList
                    data={chats}
                    keyExtractor={item => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={styles.list}
                    ListEmptyComponent={
                        <View style={styles.empty}>
                            <Ionicons name="chatbubbles-outline" size={60} color={COLORS.textLight} />
                            <Text style={styles.emptyText}>No messages yet</Text>
                            {user.role === 'parent' && (
                                <Text style={styles.subEmpty}>Admins will contact you here.</Text>
                            )}
                        </View>
                    }
                />
            )}

            {/* FAB for Admin to start chat (Simplified: Admin usually starts from User Profile, but here is a button for demo) */}
            {user.role === 'admin' && (
                <TouchableOpacity
                    style={styles.fab}
                    onPress={() => navigation.navigate('Children')} // Go to children/parents list to find someone to chat with
                >
                    <Ionicons name="add" size={30} color="white" />
                </TouchableOpacity>
            )}
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    list: {
        padding: SIZES.padding,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    chatCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        elevation: 2,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: COLORS.secondary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    chatInfo: {
        flex: 1,
    },
    chatName: {
        fontWeight: 'bold',
        fontSize: 16,
        color: COLORS.text,
        marginBottom: 4,
    },
    lastMsg: {
        color: COLORS.textLight,
        fontSize: 14,
    },
    time: {
        fontSize: 12,
        color: COLORS.textLight,
    },
    empty: {
        alignItems: 'center',
        marginTop: 100,
        opacity: 0.6
    },
    emptyText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
        marginTop: 16
    },
    subEmpty: {
        color: COLORS.textLight,
        marginTop: 8
    },
    fab: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5
    }
});

export default ChatListScreen;
