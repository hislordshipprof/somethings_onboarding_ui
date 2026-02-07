import { StyleSheet, View } from 'react-native';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  interpolate,
} from 'react-native-reanimated';
import { tokens } from '../../constants/tokens';

const ITEM_HEIGHT = 54;
const ITEM_GAP = 32;
const ITEM_STEP = ITEM_HEIGHT + ITEM_GAP;
const PILL_BORDER_RADIUS = 1000;
const PILL_HORIZONTAL_PADDING = 24;
const PILL_VERTICAL_PADDING = 16;
const PILL_OPACITY = 0.8;

interface MatchingAnimationProps {
  texts: string[];
  animatedIndex: SharedValue<number>;
}

interface AnimatedTextItemProps {
  text: string;
  index: number;
  animatedIndex: SharedValue<number>;
}

function AnimatedTextItem({ text, index, animatedIndex }: AnimatedTextItemProps) {
  const containerStyle = useAnimatedStyle(() => {
    const distance = index - animatedIndex.value;
    const absDistance = Math.abs(distance);

    const opacity = interpolate(
      absDistance,
      [0, 0.5, 1.5, 2.5, 3.5],
      [1, 1, 0.4, 0.2, 0.08],
      'clamp',
    );

    const translateY = distance * ITEM_STEP;

    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  const pillStyle = useAnimatedStyle(() => {
    const distance = Math.abs(index - animatedIndex.value);
    const pillOpacity = interpolate(
      distance,
      [0, 0.5, 1],
      [PILL_OPACITY, PILL_OPACITY, 0],
      'clamp',
    );

    return {
      backgroundColor: `rgba(255, 255, 255, ${pillOpacity})`,
    };
  });

  return (
    <Animated.View style={[styles.itemContainer, containerStyle]}>
      <Animated.View style={[styles.pill, pillStyle]}>
        <Animated.Text style={styles.text}>
          {text}
        </Animated.Text>
      </Animated.View>
    </Animated.View>
  );
}

export function MatchingAnimation({ texts, animatedIndex }: MatchingAnimationProps) {
  return (
    <View style={styles.container}>
      {texts.map((text, index) => (
        <AnimatedTextItem
          key={text}
          text={text}
          index={index}
          animatedIndex={animatedIndex}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  itemContainer: {
    position: 'absolute',
    alignItems: 'center',
  },
  pill: {
    borderRadius: PILL_BORDER_RADIUS,
    paddingHorizontal: PILL_HORIZONTAL_PADDING,
    paddingVertical: PILL_VERTICAL_PADDING,
  },
  text: {
    ...tokens.typography.matchingText,
    color: tokens.colors.textPrimary,
    textAlign: 'center',
  },
});
