import React from 'react';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  interpolate,
} from 'react-native-reanimated';

interface StaggeredSectionProps {
  revealProgress: SharedValue<number>;
  index: number;
  totalSections: number;
  children: React.ReactNode;
}

export function StaggeredSection({
  revealProgress,
  index,
  totalSections,
  children,
}: StaggeredSectionProps) {
  const animatedStyle = useAnimatedStyle(() => {
    const sectionStart = index / totalSections;
    const sectionEnd = Math.min((index + 2) / totalSections, 1);

    const opacity = interpolate(
      revealProgress.value,
      [sectionStart, sectionEnd],
      [0, 1],
      'clamp',
    );

    const translateY = interpolate(
      revealProgress.value,
      [sectionStart, sectionEnd],
      [20, 0],
      'clamp',
    );

    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  return (
    <Animated.View style={animatedStyle}>
      {children}
    </Animated.View>
  );
}
