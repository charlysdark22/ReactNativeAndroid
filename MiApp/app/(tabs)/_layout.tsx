import { Tabs } from 'expo-router';
import React, { useMemo, useCallback, Suspense } from 'react';
import { ActivityIndicator } from 'react-native';
import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  
  const screenOptions = useMemo(() => ({
    tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
    headerShown: false,
    tabBarButton: (props: BottomTabBarButtonProps) => <HapticTab {...props} />,
  }), [colorScheme]);

  const renderTabIcon = useCallback(({ color, name }: { color: string, name: any }) => (
    <IconSymbol size={28} name={name} color={color} />
  ), []);

  return (
    <Suspense fallback={<ActivityIndicator size="large" color={Colors[colorScheme ?? 'light'].tint} />}>
      <Tabs
        screenOptions={screenOptions}>
      <Tabs.Screen
        name="index"
        options={useMemo(() => ({
          title: 'Home',
          tabBarIcon: ({ color }) => renderTabIcon({ color, name: "house.fill" }),
        }), [])}
      />
      <Tabs.Screen
        name="explore"
        options={useMemo(() => ({
          title: 'Explore',
          tabBarIcon: ({ color }) => renderTabIcon({ color, name: "paperplane.fill" }),
        }), [])}
      />
      <Tabs.Screen
        name="contact"
        options={useMemo(() => ({
          title: 'Contacto',
          tabBarIcon: ({ color }) => renderTabIcon({ color, name: "person.fill" }),
        }), [])}
      />
    </Tabs>
    </Suspense>
  );
}
