import { StyleSheet, Text, View, Pressable } from 'react-native';
import Animated, { useAnimatedStyle, interpolate } from 'react-native-reanimated';
import { tokens } from '../../constants/tokens';
import { AudioPlayerProps } from '../../constants/types';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';

const WAVEFORM_BAR_COUNT = 30;
const WAVEFORM_BAR_WIDTH = 3;
const WAVEFORM_BAR_GAP = 2;
const WAVEFORM_MAX_HEIGHT = 32;
const PLAY_BUTTON_SIZE = 48;

const WAVEFORM_PATTERN = [
  0.3, 0.5, 0.7, 0.4, 0.9, 0.6, 0.8, 0.3, 0.7, 0.5,
  0.9, 0.4, 0.6, 0.8, 0.3, 0.7, 0.5, 0.9, 0.6, 0.4,
  0.8, 0.3, 0.7, 0.5, 0.6, 0.9, 0.4, 0.8, 0.5, 0.3,
];

function formatTime(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

interface WaveformBarProps {
  index: number;
  heightFraction: number;
  filled: boolean;
}

function WaveformBar({ index, heightFraction, filled }: WaveformBarProps) {
  const height = Math.max(4, heightFraction * WAVEFORM_MAX_HEIGHT);

  return (
    <View
      style={[
        styles.waveformBar,
        {
          height,
          backgroundColor: filled
            ? tokens.colors.accent
            : tokens.colors.cardBorder,
        },
      ]}
    />
  );
}

export function AudioPlayer({ audioUri, durationLabel }: AudioPlayerProps) {
  const { state, progress, togglePlayPause } = useAudioPlayer({ audioUri });

  const isPlaying = state === 'playing';
  const filledBarCount = Math.floor(progress * WAVEFORM_BAR_COUNT);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Why I became a mentor...</Text>

      <View style={styles.playerRow}>
        <Pressable
          onPress={togglePlayPause}
          style={({ pressed }) => [styles.playButton, pressed && { opacity: 0.7, transform: [{ scale: 0.95 }] }]}
        >
          <Text style={styles.playIcon}>{isPlaying ? '⏸' : '▶'}</Text>
        </Pressable>

        <View style={styles.waveformContainer}>
          {WAVEFORM_PATTERN.map((height, index) => (
            <WaveformBar
              key={index}
              index={index}
              heightFraction={height}
              filled={index < filledBarCount}
            />
          ))}
        </View>

        <Text style={styles.duration}>{durationLabel}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: tokens.colors.cardBg,
    borderRadius: tokens.spacing.cardRadius,
    borderWidth: 1,
    borderColor: tokens.colors.cardBorder,
    padding: tokens.spacing.cardPadding,
  },
  title: {
    ...tokens.typography.sectionTitle,
    color: tokens.colors.textPrimary,
    marginBottom: tokens.spacing.md,
  },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.md,
  },
  playButton: {
    width: PLAY_BUTTON_SIZE,
    height: PLAY_BUTTON_SIZE,
    borderRadius: PLAY_BUTTON_SIZE / 2,
    backgroundColor: tokens.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playIcon: {
    fontSize: 18,
    color: tokens.colors.buttonText,
  },
  waveformContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: WAVEFORM_BAR_GAP,
    height: WAVEFORM_MAX_HEIGHT,
  },
  waveformBar: {
    width: WAVEFORM_BAR_WIDTH,
    borderRadius: WAVEFORM_BAR_WIDTH / 2,
  },
  duration: {
    ...tokens.typography.caption,
    color: tokens.colors.textSecondary,
    minWidth: 32,
    textAlign: 'right',
  },
});
