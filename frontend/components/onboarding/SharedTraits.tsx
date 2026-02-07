import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SvgProps } from 'react-native-svg';
import { tokens } from '../../constants/tokens';
import { SharedTraitsProps, TraitIconKey } from '../../constants/types';
import MoonIcon from '../../assets/svg/moon_icon.svg';
import HeartIcon from '../../assets/svg/heart_icon.svg';
import MusicIcon from '../../assets/svg/music.svg';
import FamilyIcon from '../../assets/svg/family-icon.svg';

const ICON_SIZE = 24;

const TRAIT_ICONS: Record<TraitIconKey, React.FC<SvgProps>> = {
  moon: MoonIcon,
  heart: HeartIcon,
  nature: HeartIcon,
  music: MusicIcon,
  family: FamilyIcon,
};

interface TraitRowProps {
  iconKey: TraitIconKey;
  label: string;
}

function TraitRow({ iconKey, label }: TraitRowProps) {
  const IconComponent = TRAIT_ICONS[iconKey];

  return (
    <View style={styles.traitRow}>
      <View style={styles.iconContainer}>
        <IconComponent width={ICON_SIZE} height={ICON_SIZE} />
      </View>
      <Text style={styles.traitLabel}>{label}</Text>
    </View>
  );
}

export function SharedTraits({ traits }: SharedTraitsProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>We both...</Text>
      {traits.map((trait) => (
        <TraitRow
          key={trait.label}
          iconKey={trait.iconKey}
          label={trait.label}
        />
      ))}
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
  traitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.md,
    paddingVertical: tokens.spacing.sm,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  traitLabel: {
    ...tokens.typography.body,
    color: tokens.colors.textPrimary,
    flex: 1,
  },
});
