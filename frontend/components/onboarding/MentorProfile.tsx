import { StyleSheet, View } from 'react-native';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  interpolate,
} from 'react-native-reanimated';
import { tokens } from '../../constants/tokens';
import { MentorProfile as MentorProfileData } from '../../constants/types';
import { AudioPlayer } from './AudioPlayer';
import { SharedTraits } from './SharedTraits';
import { ContentCard } from './ContentCard';
import { TalkAboutTags } from './TalkAboutTags';
import { ListeningTo } from './ListeningTo';
import { WeekendPhoto } from './WeekendPhoto';
import { FindNewMatch } from './FindNewMatch';
import { StaggeredSection } from './StaggeredSection';
import Screen2Bg from '../../assets/svg/screen2bg.svg';
import Screen2Bg2 from '../../assets/svg/screen2bg2.svg';
import Screen2Bg3 from '../../assets/svg/screen2bg3.svg';

const BG_SIZE = 335;
const TOTAL_SECTIONS = 8;

interface MentorProfileProps {
  profile: MentorProfileData;
  revealProgress: SharedValue<number>;
  onFindNewMatch: () => void;
}

export function MentorProfile({ profile, revealProgress, onFindNewMatch }: MentorProfileProps) {
  const contentStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      revealProgress.value,
      [0, 1],
      [300, 0],
      'clamp',
    );
    const opacity = interpolate(
      revealProgress.value,
      [0, 0.3, 1],
      [0, 0, 1],
      'clamp',
    );

    return {
      opacity,
      transform: [{ translateY }],
    };
  });

  return (
    <Animated.View style={contentStyle}>
      <StaggeredSection revealProgress={revealProgress} index={0} totalSections={TOTAL_SECTIONS}>
        <AudioPlayer
          audioUri={profile.audioUri}
          durationLabel={profile.audioDurationLabel}
        />
      </StaggeredSection>
      <View style={styles.sectionGap} />

      {/* Region 1: SharedTraits + WorkingOn with teal bg swoosh on LEFT */}
      <View style={styles.decoratedSection}>
        <View style={styles.bgLeftContainer}>
          <Screen2Bg width={BG_SIZE} height={BG_SIZE} />
        </View>
        <StaggeredSection revealProgress={revealProgress} index={1} totalSections={TOTAL_SECTIONS}>
          <SharedTraits traits={profile.sharedTraits} />
        </StaggeredSection>
        <View style={styles.sectionGap} />
        <StaggeredSection revealProgress={revealProgress} index={2} totalSections={TOTAL_SECTIONS}>
          <ContentCard title="What I'm working on..." body={profile.workingOn} />
        </StaggeredSection>
      </View>

      <View style={styles.sectionGap} />

      {/* Region 2: TalkAboutTags with yellow bg on RIGHT */}
      <View style={styles.decoratedSection}>
        <View style={styles.bgRightContainer}>
          <Screen2Bg2 width={BG_SIZE} height={BG_SIZE} />
        </View>
        <StaggeredSection revealProgress={revealProgress} index={3} totalSections={TOTAL_SECTIONS}>
          <TalkAboutTags tags={profile.talkAboutTags} />
        </StaggeredSection>
      </View>

      <View style={styles.sectionGap} />
      <StaggeredSection revealProgress={revealProgress} index={4} totalSections={TOTAL_SECTIONS}>
        <ListeningTo data={profile.listeningTo} />
      </StaggeredSection>
      <View style={styles.sectionGap} />

      {/* Region 3: UpTo + WeekendPhoto with bg on LEFT */}
      <View style={styles.decoratedSection}>
        <View style={styles.bgLeftContainer}>
          <Screen2Bg3 width={BG_SIZE} height={BG_SIZE} />
        </View>
        <StaggeredSection revealProgress={revealProgress} index={5} totalSections={TOTAL_SECTIONS}>
          <ContentCard title="What I'm up to..." body={profile.upTo} />
        </StaggeredSection>
        <View style={styles.sectionGap} />
        <StaggeredSection revealProgress={revealProgress} index={6} totalSections={TOTAL_SECTIONS}>
          <WeekendPhoto
            text={profile.weekends.text}
            imageUri={profile.weekends.imageUri}
          />
        </StaggeredSection>
      </View>

      <View style={styles.sectionGap} />
      <StaggeredSection revealProgress={revealProgress} index={7} totalSections={TOTAL_SECTIONS}>
        <ContentCard title="Advice to my younger self" body={profile.advice} />
      </StaggeredSection>
      <FindNewMatch onPress={onFindNewMatch} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sectionGap: {
    height: tokens.spacing.sectionGap,
  },
  decoratedSection: {
    position: 'relative',
    marginHorizontal: -tokens.spacing.screenPadding,
    paddingHorizontal: tokens.spacing.screenPadding,
  },
  bgLeftContainer: {
    position: 'absolute',
    right: 120,
    top: -66,
    zIndex: -1,
  },
  bgRightContainer: {
    position: 'absolute',
    right: -60,
    top: -80,
    zIndex: -1,
  },
});
