import { StyleSheet, Text, View, Image } from 'react-native';
import { tokens } from '../../constants/tokens';
import { ListeningToProps } from '../../constants/types';
import SpotifyAlbum from '../../assets/images/spotify-album.png';
const ALBUM_ART_SIZE = 56;

export function ListeningTo({ data }: ListeningToProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>What I&#39;m listening to...</Text>
      <View style={styles.playerRow}>
        <Image
          source={SpotifyAlbum}
          style={{objectFit:'contain'}}
        />
     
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
 
  },
  trackInfo: {
    flex: 1,
  },
  spotifyBadge: {
    ...tokens.typography.caption,
    color: '#1DB954',
    fontWeight: '600',
    marginBottom: tokens.spacing.xs,
  },
  trackTitle: {
    ...tokens.typography.sectionTitle,
    color: tokens.colors.cardBg,
  },
  trackArtist: {
    ...tokens.typography.caption,
    color: tokens.colors.textSecondary,
  },
});
