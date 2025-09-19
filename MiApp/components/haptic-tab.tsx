import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { PlatformPressable } from '@react-navigation/elements';
import * as Haptics from 'expo-haptics';
import { memo, useCallback } from 'react';

export const HapticTab = memo((props: BottomTabBarButtonProps) => {
  const handlePressIn = useCallback((ev: any) => {
    if (process.env.EXPO_OS === 'ios') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    props.onPressIn?.(ev);
  }, [props.onPressIn]);
  return (
    <PlatformPressable
      {...props}
      onPressIn={handlePressIn}
    />
  );
});
