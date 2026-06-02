import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Briefcase, Zap, User, MessageSquare, LucideProps } from 'lucide-react-native';
import { HomeScreen } from '../screens/HomeScreen';
import { ProjectsScreen } from '../screens/ProjectsScreen';
import { SkillsScreen } from '../screens/SkillsScreen';
import { ExperienceScreen } from '../screens/ExperienceScreen';
import { ContactScreen } from '../screens/ContactScreen';
import { Platform } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const Tab = createBottomTabNavigator();

const TabIcon = ({ Icon, color, size }: { Icon: React.FC<LucideProps>, color: string, size: number }) => (
  <Icon color={color} size={size} />
);

import { BlurView } from 'expo-blur';
import { StyleSheet } from 'react-native';

export const TabNavigator = () => {
  const { colors, isDark } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          position: 'absolute',
          borderTopWidth: 0,
          elevation: 0,
          height: Platform.OS === 'ios' ? 94 : 74,
          paddingBottom: Platform.OS === 'ios' ? 34 : 14,
          paddingTop: 10,
          backgroundColor: isDark ? 'rgba(2, 6, 23, 0.85)' : 'rgba(255, 255, 255, 0.85)',
          borderTopColor: 'transparent',
        },
        tabBarBackground: () => (
          <BlurView 
            tint={isDark ? 'dark' : 'light'} 
            intensity={Platform.OS === 'ios' ? 30 : 100} 
            style={StyleSheet.absoluteFill} 
          />
        ),
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
          marginTop: 2,
          letterSpacing: 0.5,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => <TabIcon Icon={Home} color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Projects"
        component={ProjectsScreen}
        options={{
          tabBarIcon: ({ color, size }) => <TabIcon Icon={Briefcase} color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Skills"
        component={SkillsScreen}
        options={{
          tabBarIcon: ({ color, size }) => <TabIcon Icon={Zap} color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Experience"
        component={ExperienceScreen}
        options={{
          tabBarIcon: ({ color, size }) => <TabIcon Icon={User} color={color} size={size} />,
        }}
      />
      <Tab.Screen
        name="Contact"
        component={ContactScreen}
        options={{
          tabBarIcon: ({ color, size }) => <TabIcon Icon={MessageSquare} color={color} size={size} />,
        }}
      />
    </Tab.Navigator>
  );
};
