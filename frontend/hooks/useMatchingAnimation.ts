import { useEffect, useCallback, useRef } from 'react';
import {
  useSharedValue,
  withTiming,
  Easing,
  SharedValue,
} from 'react-native-reanimated';
import { tokens } from '../constants/tokens';

const { TEXT_CYCLE_INTERVAL, FADE_DURATION, LAST_ITEM_HOLD } = tokens.animation;

interface UseMatchingAnimationOptions {
  totalItems: number;
  onComplete?: () => void;
}

export function useMatchingAnimation({ totalItems, onComplete }: UseMatchingAnimationOptions) {
  const animatedIndex: SharedValue<number> = useSharedValue(0);
  const currentIndexRef = useRef(0);
  const completedRef = useRef(false);

  const advance = useCallback(() => {
    if (completedRef.current) {
      return;
    }

    const nextIndex = currentIndexRef.current + 1;

    if (nextIndex >= totalItems) {
      completedRef.current = true;
      if (onComplete) {
        setTimeout(() => onComplete(), LAST_ITEM_HOLD);
      }
      return;
    }

    currentIndexRef.current = nextIndex;
    animatedIndex.value = withTiming(nextIndex, {
      duration: FADE_DURATION,
      easing: Easing.inOut(Easing.ease),
    });
  }, [animatedIndex, totalItems, onComplete]);

  useEffect(() => {
    const interval = setInterval(advance, TEXT_CYCLE_INTERVAL);
    return () => clearInterval(interval);
  }, [advance]);

  return { animatedIndex };
}
