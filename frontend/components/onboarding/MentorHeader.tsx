import React from 'react';
import { StyleSheet, View, Image, Pressable } from 'react-native';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  interpolate,
} from 'react-native-reanimated';
import { SvgProps } from 'react-native-svg';
import { tokens } from '../../constants/tokens';
import { ImageSource } from '../../constants/types';
import CloseIcon from '../../assets/svg/close_icon.svg';
const AVATAR_SIZE = 120;

interface MentorHeaderProps {
  name: string;
  subtitle: string;
  avatarUri: ImageSource;
  headingReveal: SharedValue<number>;
  contentReveal: SharedValue<number>;
  onClose: () => void;
}

export function MentorHeader({
  name,
  subtitle,
  avatarUri,
  headingReveal,
  contentReveal,
  onClose,
}: MentorHeaderProps) {
  const headingStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      headingReveal.value,
      [0, 1],
      [0, 1],
      'clamp',
    );

    return { opacity };
  });

  const avatarStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      contentReveal.value,
      [0, 0.5, 1],
      [0, 0, 1],
      'clamp',
    );

    const scale = interpolate(
      contentReveal.value,
      [0, 0.5, 1],
      [0.9, 0.9, 1],
      'clamp',
    );

    return {
      opacity,
      transform: [{ scale }],
    };
  });

  const renderAvatar = () => {
    if (typeof avatarUri === 'function') {
      const SvgComponent = avatarUri;
      return <SvgComponent width={AVATAR_SIZE} height={AVATAR_SIZE} />;
    }
    if (typeof avatarUri === 'number') {
      return <Image source={avatarUri} style={styles.avatar} />;
    }
    return <View style={[styles.avatar, styles.avatarPlaceholder]} />;
  };

  return (
    <View style={styles.container}>
      <Pressable
        style={({ pressed }) => [styles.closeIconContainer, pressed && { opacity: 0.5 }]}
        onPress={onClose}
      >
        <CloseIcon width={24} height={24} />
      </Pressable>
      <Animated.Text style={[styles.heading, headingStyle]}>
        Meet {name}
      </Animated.Text>
      <Animated.Text style={[styles.subtitle, headingStyle]}>
        {subtitle}
      </Animated.Text>

      <Animated.View style={[styles.avatarContainer, avatarStyle]}>
        <View style={styles.avatarClip}>
          {renderAvatar()}
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  closeIconContainer:{
    position: 'absolute',
    top: 0,
    right: 0,
    padding: tokens.spacing.screenPadding,
  },  
  container: {
    alignItems: 'center',
    paddingTop: tokens.spacing.xxxl,
  },
  heading: {
    ...tokens.typography.h1,
    color: tokens.colors.textPrimary,
    textAlign: 'center',
    marginBottom: tokens.spacing.sm,
    marginTop:tokens.spacing.xxxl
  },
  subtitle: {
    ...tokens.typography.caption,
    color: tokens.colors.textSecondary,
    textAlign: 'center',
  },
  avatarContainer: {
    marginTop: tokens.spacing.xxl,
    marginBottom: tokens.spacing.lg,
  },
  avatarClip: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    overflow: 'hidden',
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
  },
  avatarPlaceholder: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    backgroundColor: tokens.colors.cardBorder,
  },
});
