import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { useData } from '../context/DataContext';
import { SIZES } from '../constants/theme';

const AddChildScreen = ({ navigation }) => {
    const { addChild } = useData();
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [cls, setCls] = useState('');
    const [medical, setMedical] = useState('');
    const [contact, setContact] = useState('');
    const [parentId, setParentId] = useState(''); // In real app, select from dropdown of users

    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!name || !cls) {
            Alert.alert('Missing Info', 'Please enter the Child\'s Name and Class.');
            return;
        }

        setLoading(true);
        try {
            await addChild({
                fullName: name, // Standardizing on fullName
                name: name,     // Keeping legacy for safety
                age,
                class: cls,
                medicalNotes: medical,
                emergencyContact: contact,
                parentId: parentId || null,
                createdAt: new Date().toISOString(), // Fallback if serverTimestamp fails
                photo: 'https://via.placeholder.com/150'
            });
            Alert.alert('Success', 'Child Profile Created!', [
                { text: 'OK', onPress: () => navigation.goBack() }
            ]);
        } catch (e) {
            console.error(e);
            Alert.alert('Error', 'Failed to save child. Please try again.\n' + e.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScreenWrapper>
            <Header title="Add New Child" showBack={true} />
            <ScrollView contentContainerStyle={styles.container}>
                <CustomInput label="Full Name" value={name} onChangeText={setName} />
                <CustomInput label="Age" value={age} onChangeText={setAge} />
                <CustomInput label="Class/Group" value={cls} onChangeText={setCls} />
                <CustomInput label="Parent User ID (Optional)" value={parentId} onChangeText={setParentId} placeholder="Paste UID of parent" />
                <CustomInput label="Medical Notes" value={medical} onChangeText={setMedical} />
                <CustomInput label="Emergency Contact" value={contact} onChangeText={setContact} />

                <CustomButton title="Save Child" onPress={handleSubmit} loading={loading} />
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: SIZES.padding,
    },
});

export default AddChildScreen;
