import { StyleSheet, Text, View, Image } from 'react-native';
import { tokens } from '../../constants/tokens';
import { WeekendPhotoProps } from '../../constants/types';

const IMAGE_HEIGHT = 200;

export function WeekendPhoto({ text, imageUri }: WeekendPhotoProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>My weekends look like</Text>
      <Text style={styles.body}>{text}</Text>
      <Image
        source={
          typeof imageUri === 'number'
            ? imageUri
            : { uri: imageUri }
        }
        style={styles.image}
        resizeMode="cover"
      />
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
    marginBottom: tokens.spacing.sm,
  },
  body: {
    ...tokens.typography.body,
    color: tokens.colors.textSecondary,
    marginBottom: tokens.spacing.md,
  },
  image: {
    width: '100%',
    height: IMAGE_HEIGHT,
    borderRadius: tokens.spacing.md,
  },
});
