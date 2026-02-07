import { useCallback, useEffect } from 'react';
import { StyleSheet, View, ScrollView, Pressable, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue,
  withDelay,
  interpolate,
  useAnimatedStyle,
  withTiming,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { tokens } from '../../constants/tokens';
import { MENTOR_PROFILE } from '../../constants/matchingData';
import { MentorHeader } from '../../components/onboarding/MentorHeader';
import { MentorProfile } from '../../components/onboarding/MentorProfile';

const { FADE_DURATION, REVEAL_HOLD, SLIDE_DURATION } = tokens.animation;

export default function MentorMatchScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handleFindNewMatch = useCallback(() => {
    router.replace('/(onboarding)/matching');
  }, [router]);

  const headingReveal = useSharedValue(0);
  const contentReveal = useSharedValue(0);

  useEffect(() => {
    // Stage 1: Fade in heading immediately
    headingReveal.value = withTiming(1, {
      duration: FADE_DURATION,
      easing: Easing.inOut(Easing.ease),
    });

    // Stage 2: After hold, spring in content with natural deceleration
    contentReveal.value = withDelay(
      REVEAL_HOLD,
      withSpring(1, {
        damping: tokens.animation.SPRING_DAMPING,
        stiffness: 90,
        mass: 1,
      }),
    );
  }, [headingReveal, contentReveal]);

  const buttonStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      contentReveal.value,
      [0, 0.5, 1],
      [0, 0, 1],
      'clamp',
    );

    return { opacity };
  });
  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
        <ScrollView 
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
      <MentorHeader
        name={MENTOR_PROFILE.name}
        subtitle={MENTOR_PROFILE.subtitle}
        avatarUri={MENTOR_PROFILE.avatarUri}
        headingReveal={headingReveal}
        contentReveal={contentReveal}
        onClose={handleFindNewMatch}
      />

      <MentorProfile profile={MENTOR_PROFILE} revealProgress={contentReveal} onFindNewMatch={handleFindNewMatch} />
      </ScrollView> 
      <Animated.View
        style={[
          styles.buttonContainer,
          buttonStyle,
          { paddingBottom: insets.bottom + tokens.spacing.lg },
        ]}
      >
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: tokens.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: tokens.spacing.screenPadding,
    paddingBottom: 100,
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: tokens.spacing.screenPadding,
    paddingTop: tokens.spacing.lg,
    backgroundColor: tokens.colors.background,
  },
  button: {
    backgroundColor: tokens.colors.buttonBg,
    borderRadius: tokens.spacing.cardRadius,
    paddingVertical: tokens.spacing.lg,
    alignItems: 'center',
  },
  buttonText: {
    ...tokens.typography.sectionTitle,
    color: tokens.colors.buttonText,
  },
  pressed: {
    opacity: 0.7,
  },
});
