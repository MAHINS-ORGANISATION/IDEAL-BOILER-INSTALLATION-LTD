import CustomDrawerContent from '@/components/custom-drawer-content';
import { useAppColors } from '@/hooks/use-app-colors';
import { Drawer } from 'expo-router/drawer';
import React from 'react';

export default function DrawerLayout() {
  const colors = useAppColors();

  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: 'front',
        drawerStyle: {
          width: '84%',
          maxWidth: 380,
          backgroundColor: colors.background,
        },
        drawerActiveTintColor: colors.tint,
        drawerInactiveTintColor: colors.icon,
        overlayColor: colors.overlay,
      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          title: 'Home',
          drawerLabel: 'Home',
        }}
      />
      <Drawer.Screen name="profile" options={{ title: 'Profile' }} />
      <Drawer.Screen name="settings" options={{ title: 'Settings' }} />
      <Drawer.Screen name="privacy" options={{ title: 'Privacy policy' }} />
      <Drawer.Screen name="app-info" options={{ title: 'App info' }} />
      <Drawer.Screen name="contact" options={{ title: 'Contact' }} />
    </Drawer>
  );
}
