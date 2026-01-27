import React from 'react';
import { View, ScrollView, StyleSheet, Text, Image } from 'react-native';
import ScreenWrapper from '../components/ScreenWrapper';
import Header from '../components/Header';
import InfoCard from '../components/InfoCard';
import { COLORS, SIZES } from '../constants/theme';

const SERVICES_LIST = [
    {
        id: 1,
        title: 'ASD Management',
        description: 'Specialized support for Autism Spectrum Disorder, focusing on individual needs and growth strategies.'
    },
    {
        id: 2,
        title: 'Fine Motor Skill Development',
        description: 'Activities designed to improve small muscle control, dexterity, and hand-eye coordination.'
    },
    {
        id: 3,
        title: 'Behavioural Interventions',
        description: 'Positive reinforcement and structured plans to encourage helpful behaviors and social adaptation.'
    },
    {
        id: 4,
        title: 'In-Home Therapy for Autism Kids',
        description: 'Convenient therapeutic sessions conducted in the comfort of your home.'
    },
    {
        id: 5,
        title: 'Social Skills Development',
        description: 'Group activities and guidance to help children interact confidently with peers and adults.'
    },
    {
        id: 6,
        title: 'ADHD Support',
        description: 'Strategies to manage attention, impulsivity, and activity levels for better learning outcomes.'
    },
];

const ServicesScreen = () => {
    return (
        <ScreenWrapper>
            <Header title="Our Services" showBack={true} />
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.intro}>
                    <Text style={styles.introTitle}>Unique MindGrow Programs</Text>
                    <Text style={styles.introText}>We offer specialized care designed to nurture every child's potential.</Text>
                </View>

                {SERVICES_LIST.map((service) => (
                    <InfoCard key={service.id} style={styles.card}>
                        <Text style={styles.cardTitle}>{service.title}</Text>
                        <Text style={styles.cardDesc}>{service.description}</Text>
                    </InfoCard>
                ))}

                <View style={styles.footer}>
                    <Text style={styles.ownerText}>Owner: Taranpreet Kaur</Text>
                </View>
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: SIZES.padding,
    },
    intro: {
        marginBottom: 20,
        alignItems: 'center'
    },
    introTitle: {
        fontSize: SIZES.h2,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: 8
    },
    introText: {
        textAlign: 'center',
        color: COLORS.textLight
    },
    card: {
        borderLeftWidth: 4,
        borderLeftColor: COLORS.secondary
    },
    cardTitle: {
        fontSize: SIZES.h3,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 8,
    },
    cardDesc: {
        color: COLORS.textLight,
        lineHeight: 20,
    },
    footer: {
        marginTop: 20,
        alignItems: 'center',
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: COLORS.border
    },
    ownerText: {
        fontWeight: 'bold',
        color: COLORS.textLight
    }
});

export default ServicesScreen;
