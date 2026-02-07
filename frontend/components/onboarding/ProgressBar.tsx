import { StyleSheet, View } from 'react-native';
import Animated, { SharedValue, useAnimatedStyle } from 'react-native-reanimated';
import { tokens } from '../../constants/tokens';

const TRACK_WIDTH = 200;
const TRACK_HEIGHT = 4;
const TRACK_RADIUS = 2;

interface ProgressBarProps {
  animatedIndex: SharedValue<number>;
  totalItems: number;
}

export function ProgressBar({ animatedIndex, totalItems }: ProgressBarProps) {
  const fillStyle = useAnimatedStyle(() => {
    const progress = (animatedIndex.value + 1) / totalItems;
    return {
      width: `${Math.min(progress * 100, 100)}%`,
    };
  });

  return (
    <View style={styles.wrapper}>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, fillStyle]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    paddingVertical: tokens.spacing.lg,
  },
  track: {
    height: TRACK_HEIGHT,
    width: TRACK_WIDTH,
    backgroundColor: tokens.colors.cardBorder,
    borderRadius: TRACK_RADIUS,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: tokens.colors.textPrimary,
    borderRadius: TRACK_RADIUS,
  },
});
