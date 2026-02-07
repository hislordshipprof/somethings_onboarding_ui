import { useEffect, useRef, useState, useCallback } from 'react';
import { Audio } from 'expo-av';
import { AudioPlayerState } from '../constants/types';

interface UseAudioPlayerOptions {
  audioUri: number | string;
}

interface UseAudioPlayerReturn {
  state: AudioPlayerState;
  positionMs: number;
  durationMs: number;
  progress: number;
  togglePlayPause: () => Promise<void>;
}

export function useAudioPlayer({ audioUri }: UseAudioPlayerOptions): UseAudioPlayerReturn {
  const soundRef = useRef<Audio.Sound | null>(null);
  const [state, setState] = useState<AudioPlayerState>('idle');
  const [positionMs, setPositionMs] = useState(0);
  const [durationMs, setDurationMs] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const setupAudio = async () => {
      await Audio.setAudioModeAsync({
        staysActiveInBackground: true,
        playsInSilentModeIOS: true,
      });

      if (typeof audioUri === 'string') {
        return;
      }

      const { sound } = await Audio.Sound.createAsync(
        audioUri,
        { shouldPlay: false },
        (status) => {
          if (!isMounted || !status.isLoaded) return;

          setPositionMs(status.positionMillis);
          setDurationMs(status.durationMillis ?? 0);

          if (status.didJustFinish) {
            setState('idle');
            sound.setPositionAsync(0);
          }
        },
      );

      soundRef.current = sound;
    };

    setupAudio();

    return () => {
      isMounted = false;
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, [audioUri]);

  const togglePlayPause = useCallback(async () => {
    const sound = soundRef.current;
    if (!sound) return;

    if (state === 'playing') {
      await sound.pauseAsync();
      setState('paused');
    } else {
      await sound.playAsync();
      setState('playing');
    }
  }, [state]);

  const progress = durationMs > 0 ? positionMs / durationMs : 0;

  return {
    state,
    positionMs,
    durationMs,
    progress,
    togglePlayPause,
  };
}
