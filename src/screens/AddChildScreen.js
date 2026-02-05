import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { useData } from '../context/DataContext';
import { SIZES } from '../constants/theme';

const AddChildScreen = ({ navigation, route }) => {
    const { addChild, updateChild } = useData();
    const existingChild = route.params?.child;

    const [name, setName] = useState(existingChild?.name || '');
    const [age, setAge] = useState(existingChild?.age || '');
    const [cls, setCls] = useState(existingChild?.class || '');
    const [medical, setMedical] = useState(existingChild?.medicalNotes || '');
    const [contact, setContact] = useState(existingChild?.emergencyContact || '');
    const [parentId, setParentId] = useState(existingChild?.parentId || ''); // In real app, select from dropdown of users

    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!name || !cls) {
            Alert.alert('Missing Info', 'Please enter Name and Class.');
            return;
        }

        setLoading(true);
        try {
            const childData = {
                fullName: name, // Standardizing on fullName
                name: name,     // Keeping legacy for safety
                age,
                class: cls,
                medicalNotes: medical,
                emergencyContact: contact,
                parentId: parentId || null,
                photo: existingChild?.photo || 'https://via.placeholder.com/150'
            };

            if (existingChild) {
                await updateChild(existingChild.id, childData);
                Alert.alert('Success', 'Profile Updated!', [{ text: 'OK', onPress: () => navigation.goBack() }]);
            } else {
                await addChild({
                    ...childData,
                    createdAt: new Date().toISOString(), // Fallback if serverTimestamp fails
                });
                Alert.alert('Success', 'Profile Created!', [{ text: 'OK', onPress: () => navigation.goBack() }]);
            }
        } catch (e) {
            console.error(e);
            Alert.alert('Error', 'Failed to save.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScreenWrapper>
            <Header title={existingChild ? "Edit Profile" : "Add New Child"} showBack={true} />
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
