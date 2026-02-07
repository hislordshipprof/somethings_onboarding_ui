import { StyleSheet, Text, View } from 'react-native';
import { tokens } from '../../constants/tokens';
import { TagChipsProps } from '../../constants/types';

function TagChip({ label }: { label: string }) {
  return (
    <View style={styles.chip}>
      <Text style={styles.chipText}>{label}</Text>
    </View>
  );
}

export function TalkAboutTags({ tags }: TagChipsProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Things we can talk about...</Text>
      <View style={styles.chipContainer}>
        {tags.map((tag) => (
          <TagChip key={tag} label={tag} />
        ))}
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
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: tokens.spacing.sm,
  },
  chip: {
    backgroundColor: tokens.colors.background,
    borderRadius: 1000,
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: tokens.spacing.sm,
    borderWidth: 1,
    borderColor: tokens.colors.cardBorder,
  },
  chipText: {
    ...tokens.typography.tag,
    color: tokens.colors.textPrimary,
  },
});
