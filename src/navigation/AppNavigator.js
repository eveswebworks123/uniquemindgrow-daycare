import React from 'react';
import { View, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';
import { useAuth } from '../context/AuthContext';

// Screens
const LoginScreen = React.lazy(() => import('../screens/LoginScreen'));
const ParentDashboard = React.lazy(() => import('../screens/ParentDashboard'));
const StaffDashboard = React.lazy(() => import('../screens/StaffDashboard'));
const AdminDashboard = React.lazy(() => import('../screens/AdminDashboard'));
const ChildProfileScreen = React.lazy(() => import('../screens/ChildProfileScreen'));
const AttendanceScreen = React.lazy(() => import('../screens/AttendanceScreen'));
const ServicesScreen = React.lazy(() => import('../screens/ServicesScreen'));
const AddChildScreen = React.lazy(() => import('../screens/AddChildScreen'));
const ActivityLogScreen = React.lazy(() => import('../screens/ActivityLogScreen'));
const NotificationsScreen = React.lazy(() => import('../screens/NotificationsScreen'));
const SettingsScreen = React.lazy(() => import('../screens/SettingsScreen'));
const ChildrenListScreen = React.lazy(() => import('../screens/ChildrenListScreen'));
const ChatListScreen = React.lazy(() => import('../screens/ChatListScreen'));
const ChatScreen = React.lazy(() => import('../screens/ChatScreen'));
const ParentManagementScreen = React.lazy(() => import('../screens/ParentManagementScreen'));
const MessagingScreen = React.lazy(() => import('../screens/MessagingScreen'));

const LoadingFallback = () => (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.background }}>
        <Text style={{ marginTop: 10, color: COLORS.textLight }}>Loading...</Text>
    </View>
);

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Auth Stack
const AuthStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
    </Stack.Navigator>
);

// Tab Icons Helper
const getTabBarIcon = (route, focused, color, size) => {
    let iconName;
    if (route.name === 'Dashboard') iconName = focused ? 'home' : 'home-outline';
    else if (route.name === 'Profile' || route.name === 'Children') iconName = focused ? 'person' : 'person-outline';
    else if (route.name === 'Activity' || route.name === 'Log') iconName = focused ? 'calendar' : 'calendar-outline';
    else if (route.name === 'Attendance') iconName = focused ? 'checkbox' : 'checkbox-outline';
    else if (route.name === 'Notifications') iconName = focused ? 'notifications' : 'notifications-outline';
    else if (route.name === 'Settings') iconName = focused ? 'settings' : 'settings-outline';
    else if (route.name === 'Services') iconName = focused ? 'heart' : 'heart-outline';

    return <Ionicons name={iconName} size={size} color={color} />;
};

const screenOptions = ({ route }) => ({
    tabBarIcon: ({ focused, color, size }) => getTabBarIcon(route, focused, color, size),
    tabBarActiveTintColor: COLORS.primary,
    tabBarInactiveTintColor: COLORS.textLight,
    headerShown: false,
});

// --- Tab Navigators ---

const ParentTabs = () => (
    <Tab.Navigator screenOptions={screenOptions}>
        <Tab.Screen name="Dashboard" component={ParentDashboard} />
        <Tab.Screen name="Services" component={ServicesScreen} />
        <Tab.Screen name="Profile" component={ChildProfileScreen} />
        <Tab.Screen name="Activity" component={ActivityLogScreen} />
        <Tab.Screen name="Notifications" component={NotificationsScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
);

const StaffTabs = () => (
    <Tab.Navigator screenOptions={screenOptions}>
        <Tab.Screen name="Dashboard" component={StaffDashboard} />
        <Tab.Screen name="Attendance" component={AttendanceScreen} />
        <Tab.Screen name="Activity" component={ActivityLogScreen} />
        <Tab.Screen name="Notifications" component={NotificationsScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
);

const AdminChildStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="ChildrenList" component={ChildrenListScreen} />
        <Stack.Screen name="ChildProfile" component={ChildProfileScreen} />
        <Stack.Screen name="AddChild" component={AddChildScreen} />
    </Stack.Navigator>
);

const AdminTabs = () => (
    <Tab.Navigator screenOptions={screenOptions}>
        <Tab.Screen name="Dashboard" component={AdminDashboard} />
        <Tab.Screen name="Children" component={AdminChildStack} />
        <Tab.Screen name="Attendance" component={AttendanceScreen} />
        <Tab.Screen name="Notifications" component={NotificationsScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
);

// --- Root Stacks per Role ---
// This allows pushing screens like ChatDetails/ChatList on top of Tabs

const ParentRootStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="ParentHome" component={ParentTabs} />
        <Stack.Screen name="ChatList" component={ChatListScreen} />
        <Stack.Screen name="ChatDetails" component={ChatScreen} />
    </Stack.Navigator>
);

const StaffRootStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="StaffHome" component={StaffTabs} />
        <Stack.Screen name="ChatList" component={ChatListScreen} />
        <Stack.Screen name="ChatDetails" component={ChatScreen} />
    </Stack.Navigator>
);

const AdminRootStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="AdminHome" component={AdminTabs} />
        <Stack.Screen name="ChatList" component={ChatListScreen} />
        <Stack.Screen name="ChatDetails" component={ChatScreen} />
        <Stack.Screen name="Services" component={ServicesScreen} />
        <Stack.Screen name="ParentManagement" component={ParentManagementScreen} />
        <Stack.Screen name="Messaging" component={MessagingScreen} />
    </Stack.Navigator>
);


const AppNavigator = () => {
    const { user } = useAuth();

    const NavigatorContent = React.useMemo(() => {
        if (!user) return <AuthStack />;

        switch (user.role) {
            case 'parent': return <ParentRootStack />;
            case 'staff': return <StaffRootStack />;
            case 'admin': return <AdminRootStack />;
            default: return <AuthStack />;
        }
    }, [user]);

    return (
        <NavigationContainer>
            <React.Suspense fallback={<LoadingFallback />}>
                {NavigatorContent}
            </React.Suspense>
        </NavigationContainer>
    );
};

export default AppNavigator;
