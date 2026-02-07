import { StyleSheet, Text, View } from 'react-native';
import { tokens } from '../../constants/tokens';
import { ContentCardProps } from '../../constants/types';

export function ContentCard({ title, body }: ContentCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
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
  body: {
    ...tokens.typography.body,
    color: tokens.colors.textSecondary,
  },
});
