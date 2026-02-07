import { useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tokens } from '../../constants/tokens';
import { MATCHING_TEXTS } from '../../constants/matchingData';
import { ProgressBar } from '../../components/onboarding/ProgressBar';
import { MatchingAnimation } from '../../components/onboarding/MatchingAnimation';
import { useMatchingAnimation } from '../../hooks/useMatchingAnimation';

export default function MatchingScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handleComplete = useCallback(() => {
    router.replace('/(onboarding)/mentor-match');
  }, [router]);

  const { animatedIndex } = useMatchingAnimation({
    totalItems: MATCHING_TEXTS.length,
    onComplete: handleComplete,
  });

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ProgressBar
        animatedIndex={animatedIndex}
        totalItems={MATCHING_TEXTS.length}
      />

      <View style={styles.titleArea}>
        <Text style={styles.title}>
          Just a moment while we find your match...
        </Text>
      </View>

      <View style={styles.animationArea}>
        <MatchingAnimation
          texts={MATCHING_TEXTS}
          animatedIndex={animatedIndex}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: tokens.colors.background,
  },
  titleArea: {
    paddingHorizontal: tokens.spacing.screenPadding,
    paddingTop: tokens.spacing.lg,
  },
  title: {
    ...tokens.typography.h1,
    color: tokens.colors.textPrimary,
  },
  animationArea: {
    flex: 1,
    marginTop: tokens.spacing.xxxl,
  },
});
