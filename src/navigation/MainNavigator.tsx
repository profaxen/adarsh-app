import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import { View, Image, StyleSheet } from 'react-native';
import { TabNavigator } from './TabNavigator';
import { SplashScreen } from '../screens/SplashScreen';
import { ProjectDetailsScreen } from '../screens/ProjectDetailsScreen';
import { AchievementsScreen } from '../screens/AchievementsScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { ResumeViewerScreen } from '../screens/ResumeViewerScreen';
import { AIChatScreen } from '../screens/AIChatScreen';
import { 
  Home, 
  Settings, 
  FileText, 
  Award, 
  LucideProps,
  Bot
} from 'lucide-react-native';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/data';
import { Typography } from '../components/common/Typography';
import { SPACING, RADIUS } from '../constants/theme';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props: any) => {
  const { colors } = useTheme();
  
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ backgroundColor: colors.background }}>
      <View style={[styles.drawerHeader, { borderBottomColor: colors.border }]}>
        <Image source={PROFILE.avatar} style={styles.drawerAvatar} />
        <View style={styles.drawerInfo}>
          <Typography variant="bodyBold" color={colors.text}>{PROFILE.name}</Typography>
          <Typography variant="caption" color={colors.textSecondary}>Full Stack Developer</Typography>
        </View>
      </View>
      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  );
};

const styles = StyleSheet.create({
  drawerHeader: {
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    marginBottom: SPACING.md,
  },
  drawerAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  drawerInfo: {
    marginLeft: SPACING.md,
    flex: 1,
  },
});

const DrawerIcon = ({ Icon, color, size }: { Icon: React.FC<LucideProps>, color: string, size: number }) => (
  <Icon color={color} size={size} />
);

const DrawerNavigator = () => {
  const { colors } = useTheme();

  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: colors.primary,
        drawerInactiveTintColor: colors.textSecondary,
        drawerStyle: {
          backgroundColor: colors.background,
          width: 280,
        },
        drawerLabelStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Drawer.Screen 
        name="Dashboard" 
        component={TabNavigator} 
        options={{
          drawerIcon: ({ color, size }) => <DrawerIcon Icon={Home} color={color} size={size} />
        }}
      />
      <Drawer.Screen 
        name="AI Assistant" 
        component={AIChatScreen} 
        options={{
          drawerIcon: ({ color, size }) => <DrawerIcon Icon={Bot} color={color} size={size} />
        }}
      />
      <Drawer.Screen 
        name="Achievements" 
        component={AchievementsScreen} 
        options={{
          drawerIcon: ({ color, size }) => <DrawerIcon Icon={Award} color={color} size={size} />
        }}
      />
      <Drawer.Screen 
        name="Resume" 
        component={ResumeViewerScreen} 
        options={{
          drawerIcon: ({ color, size }) => <DrawerIcon Icon={FileText} color={color} size={size} />
        }}
      />
      <Drawer.Screen 
        name="Settings" 
        component={SettingsScreen} 
        options={{
          drawerIcon: ({ color, size }) => <DrawerIcon Icon={Settings} color={color} size={size} />
        }}
      />
    </Drawer.Navigator>
  );
};

export const MainNavigator = () => {
  const { colors } = useTheme();

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="MainTabs" component={DrawerNavigator} />
        <Stack.Screen name="ProjectDetails" component={ProjectDetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
