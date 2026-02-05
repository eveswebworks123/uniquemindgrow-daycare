import React, { useState } from 'react';
import { View, StyleSheet, Text, TextInput, Alert, ScrollView } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import CustomButton from '../components/CustomButton';
import { useData } from '../context/DataContext';
import { COLORS, SIZES } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

const MessagingScreen = ({ navigation, route }) => {
    const { receiverId, name, childId } = route.params || { receiverId: 'broadcast' };
    const { sendMessage } = useData();
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSendMessage = async () => {
        if (!title || !message) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        setLoading(true);
        try {
            await sendMessage({
                title,
                message,
                receiverId,
                childId: childId || null,
                type: receiverId === 'broadcast' ? 'broadcast' : 'targeted'
            });
            Alert.alert('Success', 'Message sent successfully');
            navigation.goBack();
        } catch (err) {
            Alert.alert('Error', 'Failed to send message');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScreenWrapper>
            <Header
                title="New Message"
                leftComponent={
                    <Ionicons
                        name="arrow-back"
                        size={24}
                        color={COLORS.text}
                        onPress={() => navigation.goBack()}
                    />
                }
            />
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.recipientInfo}>
                    <Text style={styles.label}>Recipient:</Text>
                    <Text style={styles.recipientName}>
                        {receiverId === 'broadcast' ? 'ALL PARENTS (Broadcast)' : `Parent: ${name || 'N/A'}`}
                    </Text>
                </View>

                <View style={styles.form}>
                    <Text style={styles.label}>Subject</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Importance Notice, Event Update, etc."
                        value={title}
                        onChangeText={setTitle}
                    />

                    <Text style={styles.label}>Message Content</Text>
                    <TextInput
                        style={[styles.input, styles.textArea]}
                        placeholder="Type your message here..."
                        value={message}
                        onChangeText={setMessage}
                        multiline
                    />

                    <CustomButton
                        title={loading ? "Sending..." : "Send Message"}
                        onPress={handleSendMessage}
                        style={styles.submitBtn}
                        disabled={loading}
                    />
                </View>

                <View style={styles.tipBox}>
                    <Ionicons name="information-circle-outline" size={20} color={COLORS.primary} />
                    <Text style={styles.tipText}>
                        Broadcast messages will be visible to all registered parents. Targeted messages are private to the selected recipient.
                    </Text>
                </View>
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: SIZES.padding,
    },
    recipientInfo: {
        backgroundColor: COLORS.surface,
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
        borderLeftWidth: 5,
        borderLeftColor: COLORS.primary,
        elevation: 2,
    },
    label: {
        fontSize: 14,
        color: COLORS.textLight,
        marginBottom: 6,
        fontWeight: 'bold',
    },
    recipientName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    form: {
        backgroundColor: COLORS.surface,
        padding: 20,
        borderRadius: 15,
        elevation: 2,
    },
    input: {
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 8,
        padding: 12,
        marginBottom: 20,
        fontSize: 16,
        color: COLORS.text,
    },
    textArea: {
        height: 150,
        textAlignVertical: 'top',
    },
    submitBtn: {
        marginTop: 10,
    },
    tipBox: {
        flexDirection: 'row',
        backgroundColor: COLORS.primary + '10',
        padding: 15,
        borderRadius: 10,
        marginTop: 30,
        alignItems: 'center',
    },
    tipText: {
        flex: 1,
        marginLeft: 10,
        fontSize: 12,
        color: COLORS.textLight,
        lineHeight: 18,
    }
});

export default MessagingScreen;
