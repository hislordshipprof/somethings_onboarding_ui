import { StyleSheet, Text, View, Pressable } from 'react-native';
import { tokens } from '../../constants/tokens';

interface FindNewMatchProps {
  onPress: () => void;
}

export function FindNewMatch({ onPress }: FindNewMatchProps) {
  return (
    <View style={styles.container}>
      <View>
      <Text style={[styles.label, {marginBottom: tokens.spacing.sm,fontWeight: '700',color:"black",fontSize:16}]}>Not the right match?</Text>
      <Text >We can find someone new</Text>
      </View>
    <View>
    <Pressable onPress={onPress} style={({ pressed }) => pressed && { opacity: 0.6 }}>
        <Text style={styles.link}>Find new match</Text>
      </Pressable>
    </View>
     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: tokens.spacing.xxl,
  },
  label: {
    ...tokens.typography.caption,
    color: tokens.colors.textSecondary,
    marginBottom: tokens.spacing.sm,
  },
  link: {
    ...tokens.typography.sectionTitle,
    color: tokens.colors.black,
    textDecorationLine: 'underline',
  },
});
