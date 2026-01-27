import React, { useEffect, useState, useRef } from 'react';
import { View, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';
import { db } from '../config/firebase';
import { collection, query, onSnapshot, orderBy, addDoc, serverTimestamp, doc, updateDoc } from 'firebase/firestore';
import { COLORS, SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const ChatScreen = ({ route, navigation }) => {
    const { chatId, title } = route.params;
    const { user } = useAuth();
    const [messages, setMessages] = useState([]);
    const [inputText, setInputText] = useState('');
    const flatListRef = useRef();

    useEffect(() => {
        const messagesRef = collection(db, 'chats', chatId, 'messages');
        const q = query(messagesRef, orderBy('createdAt', 'asc'));

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const msgs = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setMessages(msgs);
            // Scroll to bottom on new message
            setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
        });

        return unsubscribe;
    }, [chatId]);

    const handleSend = async () => {
        if (!inputText.trim()) return;

        const text = inputText;
        setInputText(''); // Clear immediately

        try {
            // Add message to subcollection
            const messagesRef = collection(db, 'chats', chatId, 'messages');
            await addDoc(messagesRef, {
                text,
                senderId: user.uid,
                createdAt: serverTimestamp()
            });

            // Update chat summary
            const chatRef = doc(db, 'chats', chatId);
            await updateDoc(chatRef, {
                lastMessage: text,
                updatedAt: serverTimestamp()
            });

        } catch (error) {
            console.error("Send Error:", error);
            alert("Failed to send message");
        }
    };

    const renderItem = ({ item }) => {
        const isMe = item.senderId === user.uid;
        return (
            <View style={[styles.bubbleWrapper, isMe ? styles.meWrapper : styles.otherWrapper]}>
                <View style={[styles.bubble, isMe ? styles.meBubble : styles.otherBubble]}>
                    <Text style={[styles.msgText, isMe ? styles.meText : styles.otherText]}>
                        {item.text}
                    </Text>
                    <Text style={[styles.timeText, isMe ? styles.meTime : styles.otherTime]}>
                        {item.createdAt?.toDate ? item.createdAt.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                    </Text>
                </View>
            </View>
        );
    };

    return (
        <ScreenWrapper>
            <Header title={title || "Chat"} showBack={true} />

            <FlatList
                ref={flatListRef}
                data={messages}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.list}
                onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === "ios" ? 10 : 0}
            >
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.input}
                        value={inputText}
                        onChangeText={setInputText}
                        placeholder="Type a message..."
                        multiline
                    />
                    <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
                        <Ionicons name="send" size={20} color="white" />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    list: {
        padding: SIZES.padding,
        paddingBottom: 20
    },
    bubbleWrapper: {
        marginBottom: 10,
        flexDirection: 'row',
    },
    meWrapper: {
        justifyContent: 'flex-end',
    },
    otherWrapper: {
        justifyContent: 'flex-start',
    },
    bubble: {
        maxWidth: '80%',
        padding: 12,
        borderRadius: 16,
    },
    meBubble: {
        backgroundColor: COLORS.primary,
        borderBottomRightRadius: 4,
    },
    otherBubble: {
        backgroundColor: '#E5E5EA',
        borderBottomLeftRadius: 4,
    },
    msgText: {
        fontSize: 16,
    },
    meText: {
        color: 'white',
    },
    otherText: {
        color: 'black',
    },
    timeText: {
        fontSize: 10,
        marginTop: 4,
        alignSelf: 'flex-end'
    },
    meTime: {
        color: 'rgba(255,255,255,0.7)'
    },
    otherTime: {
        color: '#8E8E93'
    },
    inputContainer: {
        flexDirection: 'row',
        padding: 10,
        borderTopWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: COLORS.surface,
        alignItems: 'flex-end'
    },
    input: {
        flex: 1,
        minHeight: 40,
        maxHeight: 100,
        backgroundColor: '#F2F2F7',
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingTop: 10,
        paddingBottom: 10,
        marginRight: 10,
        fontSize: 16,
    },
    sendBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 2 // check alignment
    }
});

export default ChatScreen;
