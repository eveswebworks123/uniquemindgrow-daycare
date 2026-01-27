export const MOCK_USERS = [
    {
        id: '1',
        name: 'John Doe',
        email: 'parent@test.com',
        password: 'password',
        role: 'parent',
        childId: 'c1',
    },
    {
        id: '2',
        name: 'Sarah Smith',
        email: 'staff@test.com',
        password: 'password',
        role: 'staff',
    },
    {
        id: '3',
        name: 'Admin User',
        email: 'admin@test.com',
        password: 'password',
        role: 'admin',
    },
];

export const MOCK_CHILDREN = [
    {
        id: 'c1',
        name: 'Emma Doe',
        age: '3 years',
        class: 'Toddlers',
        photo: 'https://via.placeholder.com/150', // Use a valid placeholder or icon in UI
        parentId: '1',
        medicalNotes: 'No allergies. Light sleeper.',
        emergencyContact: 'Jane Doe (555-0123)',
    },
    // Add more children for admin view
    {
        id: 'c2',
        name: 'Liam Brown',
        age: '4 years',
        class: 'Preschool',
        photo: 'https://via.placeholder.com/150',
        parentId: '99',
        medicalNotes: 'Peanut allergy.',
        emergencyContact: 'Bob Brown (555-0124)',
    },
];

export const MOCK_ATTENDANCE = {
    // Format: 'YYYY-MM-DD': { childId: status }
    // Status: 'present', 'absent', 'late'
    '2023-10-25': {
        'c1': 'present',
        'c2': 'present',
    },
    '2023-10-26': {
        'c1': 'present',
        'c2': 'absent',
    }
};

export const MOCK_ACTIVITIES = [
    {
        id: 'a1',
        date: '2023-10-26',
        childId: 'c1',
        type: 'Meal',
        title: 'Breakfast',
        description: 'Ate all pancakes and fruit.',
        time: '09:00 AM',
    },
    {
        id: 'a2',
        date: '2023-10-26',
        childId: 'c1',
        type: 'Nap',
        title: 'Afternoon Nap',
        description: 'Slept for 1.5 hours.',
        time: '01:00 PM',
    },
    {
        id: 'a3',
        date: '2023-10-26',
        childId: 'c1',
        type: 'Activity',
        title: 'Art Class',
        description: 'Drew a picture of a cat.',
        time: '11:00 AM',
    }
];

export const MOCK_NOTICES = [
    {
        id: 'n1',
        title: 'Holiday Closure',
        message: 'The daycare will be closed on Friday for maintenance.',
        date: '2023-10-24',
    }
];
